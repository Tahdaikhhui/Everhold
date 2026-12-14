/**
 * Strictly typed browser encryption module. Compiled into assets/js/vault.js.
 * Candidate for independent review, not approval to store sensitive data.
 */
const FORMAT = 'everhold-local-vault-v1' as const;
const KDF = 'PBKDF2-SHA256' as const;
const CIPHER = 'AES-256-GCM' as const;
const ITERATIONS = 600000 as const;
const LIMIT = 4 * 1024 * 1024;
const utf8 = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });

export interface EncryptedEnvelope {
  readonly format: typeof FORMAT;
  readonly kdf: typeof KDF;
  readonly iterations: typeof ITERATIONS;
  readonly cipher: typeof CIPHER;
  readonly salt: string;
  readonly iv: string;
  readonly data: string;
}
export interface OpenedVault {
  readonly key: CryptoKey;
  readonly salt: string;
  readonly payload: unknown;
}

function b64(value: Uint8Array): string {
  let str = '';
  for (let i = 0; i < value.length; i += 16384) {
    str += String.fromCharCode(...value.subarray(i, i + 16384));
  }
  return btoa(str);
}
function bytes(value: unknown, max: number): Uint8Array {
  if (typeof value !== 'string' || value.length > max * 2 || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) {
    throw new Error('Invalid vault encoding');
  }
  const raw = atob(value);
  if (raw.length > max) throw new Error('Vault too large');
  const result = Uint8Array.from(raw, c => c.charCodeAt(0));
  if (b64(result) !== value) throw new Error('Noncanonical vault encoding');
  return result;
}
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function parseEnvelope(raw: string): EncryptedEnvelope {
  if (typeof raw !== 'string' || raw.length > LIMIT * 2) throw new Error('Invalid vault file');
  const e: unknown = JSON.parse(raw);
  if (!isObject(e) || Object.keys(e).length !== 7 ||
      e.format !== FORMAT || e.kdf !== KDF || e.iterations !== ITERATIONS || e.cipher !== CIPHER ||
      typeof e.salt !== 'string' || typeof e.iv !== 'string' || typeof e.data !== 'string') {
    throw new Error('Unsupported vault format');
  }
  if (bytes(e.salt, 16).length !== 16 || bytes(e.iv, 12).length !== 12 ||
      bytes(e.data, LIMIT).length < 16) throw new Error('Invalid vault fields');
  return { format: FORMAT, kdf: KDF, iterations: ITERATIONS, cipher: CIPHER, salt: e.salt, iv: e.iv, data: e.data };
}
const aad = (salt: string): Uint8Array => utf8.encode(FORMAT + '|' + ITERATIONS + '|' + salt);
export const newSalt = (): string => b64(crypto.getRandomValues(new Uint8Array(16)));
export async function deriveVaultKey(passphrase: string, salt: string): Promise<CryptoKey> {
  if (typeof passphrase !== 'string' || passphrase.length < 14 || passphrase.length > 1024) {
    throw new Error('Use a unique passphrase of 14–1024 characters');
  }
  const saltBytes = bytes(salt, 16);
  if (saltBytes.length !== 16) throw new Error('Invalid vault salt');
  const material = await crypto.subtle.importKey('raw', utf8.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: saltBytes, iterations: ITERATIONS },
    material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
  );
}
export async function sealVault(key: CryptoKey, salt: string, payload: unknown): Promise<string> {
  if (bytes(salt, 16).length !== 16) throw new Error('Invalid vault salt');
  const serialized = JSON.stringify(payload);
  if (serialized === undefined) throw new Error('Invalid vault payload');
  const plain = utf8.encode(serialized);
  if (plain.length > LIMIT - 16) throw new Error('Plan too large');
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(salt), tagLength: 128 }, key, plain);
  const envelope: EncryptedEnvelope = {
    format: FORMAT, kdf: KDF, iterations: ITERATIONS, cipher: CIPHER, salt, iv: b64(iv), data: b64(new Uint8Array(data))
  };
  return JSON.stringify(envelope);
}
export async function openVault(raw: string, passphrase: string): Promise<OpenedVault> {
  const e = parseEnvelope(raw);
  const key = await deriveVaultKey(passphrase, e.salt);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: bytes(e.iv, 12), additionalData: aad(e.salt), tagLength: 128 },
    key, bytes(e.data, LIMIT)
  );
  const payload: unknown = JSON.parse(decoder.decode(plain));
  return { key, salt: e.salt, payload };
}
