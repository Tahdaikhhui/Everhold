import { parseEnvelope } from './vault.js';
export class BridgeError extends Error {
    constructor(public readonly status: number, message: string) { super(message); }
}
export interface RemoteVault { raw: string; revision: string; }
export type ConsentStatus = 'pending' | 'accepted' | 'declined' | 'revoked' | 'expired';
export interface ConsentRecord {
    id: string; owner: string; recipient: string; taskRef: string; status: ConsentStatus;
    createdAt: string; expiresAt: string; updatedAt: string;
}
export interface ConsentList { accountRef: string; requests: ConsentRecord[]; limit: 100; grantsVaultAccess: false; }
export type HandoverState = 'none' | 'requested' | 'acknowledged' | 'returned' | 'cancelled' | 'expired';
export type HandoverAction = 'request' | 'acknowledge' | 'return' | 'cancel';
export interface HandoverRecord {
    consentId: string; owner: string; recipient: string; taskRef: string; state: HandoverState; expiresAt: string; changedAt: string | null;
}
export interface HandoverList { accountRef: string; handovers: HandoverRecord[]; limit: 100; grantsVaultAccess: false; }
const revisionPattern = /^"[a-f0-9]{32}"$/;
const ownerPattern = /^[a-f0-9]{64}$/;
const idPattern = /^[a-f0-9]{32}$/;
function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function validTime(value: unknown): value is string {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) && Number.isFinite(Date.parse(value));
}
export function parseConsent(value: unknown, account: string): ConsentRecord {
    if (!isRecord(value) || Object.keys(value).length !== 8 ||
        typeof value.id !== 'string' || !idPattern.test(value.id) ||
        typeof value.owner !== 'string' || !ownerPattern.test(value.owner) ||
        typeof value.recipient !== 'string' || !ownerPattern.test(value.recipient) ||
        value.owner === value.recipient || (value.owner !== account && value.recipient !== account) ||
        typeof value.taskRef !== 'string' || !idPattern.test(value.taskRef) ||
        typeof value.status !== 'string' || !['pending', 'accepted', 'declined', 'revoked', 'expired'].includes(value.status) ||
        !validTime(value.createdAt) || !validTime(value.expiresAt) || !validTime(value.updatedAt) ||
        Date.parse(value.expiresAt) <= Date.parse(value.createdAt) ||
        Date.parse(value.updatedAt) < Date.parse(value.createdAt) || Date.parse(value.updatedAt) >= Date.parse(value.expiresAt))
        throw new BridgeError(0, 'Invalid consent response');
    return { id: value.id, owner: value.owner, recipient: value.recipient, taskRef: value.taskRef, status: value.status as ConsentStatus, createdAt: value.createdAt, expiresAt: value.expiresAt, updatedAt: value.updatedAt };
}
export function parseConsentList(value: unknown, account: string): ConsentList {
    if (!isRecord(value) || Object.keys(value).length !== 4 || value.accountRef !== account || value.limit !== 100 || value.grantsVaultAccess !== false || !Array.isArray(value.requests) || value.requests.length > 100)
        throw new BridgeError(0, 'Invalid consent list');
    const requests = value.requests.map(item => parseConsent(item, account));
    if (new Set(requests.map(item => item.id)).size !== requests.length)
        throw new BridgeError(0, 'Duplicate consent records');
    return { accountRef: account, requests, limit: 100, grantsVaultAccess: false };
}
export function parseHandover(value: unknown, account: string): HandoverRecord {
    if (!isRecord(value) || Object.keys(value).length !== 7 ||
        typeof value.consentId !== 'string' || !idPattern.test(value.consentId) ||
        typeof value.owner !== 'string' || !ownerPattern.test(value.owner) ||
        typeof value.recipient !== 'string' || !ownerPattern.test(value.recipient) ||
        value.owner === value.recipient || (value.owner !== account && value.recipient !== account) ||
        typeof value.taskRef !== 'string' || !idPattern.test(value.taskRef) ||
        typeof value.state !== 'string' || !['none', 'requested', 'acknowledged', 'returned', 'cancelled', 'expired'].includes(value.state) ||
        !validTime(value.expiresAt) || (value.changedAt !== null && (!validTime(value.changedAt) || Date.parse(value.changedAt) >= Date.parse(value.expiresAt))) ||
        (value.state === 'none' && value.changedAt !== null) ||
        (value.state !== 'none' && value.state !== 'expired' && value.changedAt === null))
        throw new BridgeError(0, 'Invalid handover response');
    return { consentId: value.consentId, owner: value.owner, recipient: value.recipient, taskRef: value.taskRef, state: value.state as HandoverState, expiresAt: value.expiresAt, changedAt: value.changedAt };
}
export function parseHandoverList(value: unknown, account: string): HandoverList {
    if (!isRecord(value) || Object.keys(value).length !== 4 || value.accountRef !== account || value.limit !== 100 || value.grantsVaultAccess !== false || !Array.isArray(value.handovers) || value.handovers.length > 100)
        throw new BridgeError(0, 'Invalid handover list');
    const handovers = value.handovers.map(item => parseHandover(item, account));
    if (new Set(handovers.map(item => item.consentId)).size !== handovers.length)
        throw new BridgeError(0, 'Duplicate handover records');
    return { accountRef: account, handovers, limit: 100, grantsVaultAccess: false };
}
function revision(value: string | null): string {
    if (!value || !revisionPattern.test(value)) throw new BridgeError(0, 'Invalid remote revision');
    return value;
}
async function boundedText(response: Response, limit: number): Promise<string> {
    if (!response.body) throw new BridgeError(0, 'Missing response body');
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let total = 0, text = '';
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            total += value.byteLength;
            if (total > limit) throw new BridgeError(0, 'Response too large');
            text += decoder.decode(value, { stream: true });
        }
        return text + decoder.decode();
    } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
}
// Construct only from trusted deployment configuration, never a user-entered URL.
// Access tokens are provided by an external identity session; never persisted here.
export class BridgeClient {
    private readonly origin: string;
    constructor(origin: string, private readonly account: string, private readonly accessToken: () => Promise<string>, private readonly fetcher: typeof fetch = globalThis.fetch) {
        if (!ownerPattern.test(account)) throw new BridgeError(0, 'Verified account reference required');
        const url = new URL(origin);
        if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new BridgeError(0, 'HTTPS API origin required');
        this.origin = url.origin;
    }
    private async request(path: string, method: string, headers: Headers, body?: string): Promise<Response> {
        const credential = await this.accessToken();
        if (!credential || credential.length > 8192 || /\s/.test(credential)) throw new BridgeError(401, 'Authentication required');
        headers.set('Authorization', 'Bearer ' + credential);
        headers.set('Accept', 'application/json');
        headers.set('X-Everhold-Expected-Account', this.account);
        const options: RequestInit = { method, headers, credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(20000) };
        if (body !== undefined) options.body = body;
        const response = await this.fetcher(this.origin + path, options);
        if ((response.ok || response.status === 404 || response.status === 412) && response.headers.get('X-Everhold-Account') !== this.account) throw new BridgeError(0, 'Account response mismatch');
        if (response.status === 412) throw new BridgeError(412, 'Remote revision changed; compare before retrying');
        return response;
    }
    async readVault(): Promise<RemoteVault | null> {
        const response = await this.request('/v1/vault', 'GET', new Headers());
        if (response.status === 404) return null;
        if (response.status !== 200) throw new BridgeError(response.status, 'Remote read failed');
        const tag = revision(response.headers.get('ETag'));
        const raw = await boundedText(response, 8 * 1024 * 1024);
        parseEnvelope(raw);
        return { raw, revision: tag };
    }
    async writeVault(raw: string, expected: string | null): Promise<string> {
        const envelope = parseEnvelope(raw);
        const headers = new Headers({ 'Content-Type': 'application/json' });
        if (expected === null) headers.set('If-None-Match', '*');
        else headers.set('If-Match', revision(expected));
        const response = await this.request('/v1/vault', 'PUT', headers, JSON.stringify(envelope));
        if (response.status !== 200) throw new BridgeError(response.status, 'Remote write failed');
        return revision(response.headers.get('ETag'));
    }
    async requestConsent(recipient: string, taskRef: string, days: number): Promise<ConsentRecord> {
        if (!ownerPattern.test(recipient) || !idPattern.test(taskRef) || !Number.isInteger(days) || days < 1 || days > 30) throw new BridgeError(0, 'Invalid consent request');
        const result = await this.consent('/v1/consents', { recipient, taskRef, days });
        if (result.owner !== this.account || result.recipient !== recipient || result.taskRef !== taskRef || result.status !== 'pending') throw new BridgeError(0, 'Consent creation mismatch');
        return result;
    }
    async respondConsent(id: string, action: 'accept' | 'decline' | 'revoke'): Promise<ConsentRecord> {
        if (!idPattern.test(id) || !['accept', 'decline', 'revoke'].includes(action)) throw new BridgeError(0, 'Invalid consent response');
        const result = await this.consent('/v1/consents/action', { id, action });
        const expected = action === 'accept' ? 'accepted' : action === 'decline' ? 'declined' : 'revoked';
        if (result.id !== id || result.status !== expected || (action !== 'revoke' && result.recipient !== this.account)) throw new BridgeError(0, 'Consent action mismatch');
        return result;
    }
    async listConsent(): Promise<ConsentList> {
        const response = await this.request('/v1/consents', 'GET', new Headers());
        if (response.status !== 200) throw new BridgeError(response.status, 'Consent list failed');
        return parseConsentList(JSON.parse(await boundedText(response, 256 * 1024)), this.account);
    }
    async listHandovers(): Promise<HandoverList> {
        const response = await this.request('/v1/handovers', 'GET', new Headers());
        if (response.status !== 200)
            throw new BridgeError(response.status, 'Handover list failed');
        return parseHandoverList(JSON.parse(await boundedText(response, 256 * 1024)), this.account);
    }
    async changeHandover(consentId: string, action: HandoverAction): Promise<HandoverRecord> {
        if (!idPattern.test(consentId) || !['request', 'acknowledge', 'return', 'cancel'].includes(action))
            throw new BridgeError(0, 'Invalid handover action');
        const response = await this.request('/v1/handovers/action', 'POST', new Headers({ 'Content-Type': 'application/json' }), JSON.stringify({ consentId, action }));
        if (response.status !== 200)
            throw new BridgeError(response.status, 'Handover action failed');
        const result = parseHandover(JSON.parse(await boundedText(response, 8192)), this.account);
        const expected = action === 'request' ? 'requested' : action === 'acknowledge' ? 'acknowledged' : action === 'return' ? 'returned' : 'cancelled';
        if (result.consentId !== consentId || result.state !== expected || (action === 'request' && result.owner !== this.account) || ((action === 'acknowledge' || action === 'return') && result.recipient !== this.account))
            throw new BridgeError(0, 'Handover action mismatch');
        return result;
    }
    private async consent(path: string, data: object): Promise<ConsentRecord> {
        const response = await this.request(path, 'POST', new Headers({ 'Content-Type': 'application/json' }), JSON.stringify(data));
        if (response.status !== 200) throw new BridgeError(response.status, 'Consent operation failed');
        return parseConsent(JSON.parse(await boundedText(response, 8192)), this.account);
    }
}
export interface SessionInfo {
    accountRef: string;
    vaultRead: boolean;
    vaultWrite: boolean;
    consentRead: boolean;
    consentWrite: boolean;
    grantsVaultAccess: false;
}
export async function connectBridge(origin: string, accessToken: () => Promise<string>, fetcher: typeof fetch = globalThis.fetch): Promise<{ session: SessionInfo; client: BridgeClient }> {
    const url = new URL(origin);
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash)
        throw new BridgeError(0, 'HTTPS API origin required');
    const credential = await accessToken();
    if (!credential || credential.length > 8192 || /\s/.test(credential))
        throw new BridgeError(401, 'Authentication required');
    const response = await fetcher(url.origin + '/v1/session', { method: 'GET', headers: { Authorization: 'Bearer ' + credential, Accept: 'application/json' }, credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(20000) });
    if (response.status !== 200)
        throw new BridgeError(response.status, 'Session bootstrap failed');
    const value: unknown = JSON.parse(await boundedText(response, 4096));
    if (!isRecord(value) || Object.keys(value).length !== 6 || typeof value.accountRef !== 'string' || !ownerPattern.test(value.accountRef) || response.headers.get('X-Everhold-Account') !== value.accountRef || typeof value.vaultRead !== 'boolean' || typeof value.vaultWrite !== 'boolean' || typeof value.consentRead !== 'boolean' || typeof value.consentWrite !== 'boolean' || value.grantsVaultAccess !== false)
        throw new BridgeError(0, 'Invalid authenticated session');
    const session: SessionInfo = { accountRef: value.accountRef, vaultRead: value.vaultRead, vaultWrite: value.vaultWrite, consentRead: value.consentRead, consentWrite: value.consentWrite, grantsVaultAccess: false };
    return { session, client: new BridgeClient(url.origin, session.accountRef, accessToken, fetcher) };
}
// Review a fixed snapshot. No automatic merge or local-storage mutation.
export class SyncReview {
    private used = false;
    private constructor(private readonly client: BridgeClient, private readonly local: string | null, private readonly remote: RemoteVault | null) { }
    static async prepare(client: BridgeClient, local: string | null): Promise<SyncReview> {
        if (local !== null)
            parseEnvelope(local);
        return new SyncReview(client, local, await client.readVault());
    }
    get comparison(): 'empty' | 'local-only' | 'remote-only' | 'identical' | 'different' {
        if (this.local === null)
            return this.remote === null ? 'empty' : 'remote-only';
        if (this.remote === null)
            return 'local-only';
        return JSON.stringify(parseEnvelope(this.local)) === JSON.stringify(parseEnvelope(this.remote.raw)) ? 'identical' : 'different';
    }
    private consume(): void {
        if (this.used)
            throw new BridgeError(0, 'Prepare a new review before retrying');
        this.used = true;
    }
    async upload(readLocal: () => Promise<string | null>, confirm: () => Promise<boolean>): Promise<string | null> {
        this.consume();
        if (this.local === null || this.comparison === 'identical' || !await confirm())
            return null;
        if (await readLocal() !== this.local)
            throw new BridgeError(0, 'Local vault changed; prepare a new review');
        return this.client.writeVault(this.local, this.remote?.revision ?? null);
    }
    async download(readLocal: () => Promise<string | null>, authenticate: (raw: string) => Promise<boolean>, backup: (raw: string) => Promise<boolean>, confirm: () => Promise<boolean>): Promise<{ raw: string; expectedLocal: string | null } | null> {
        this.consume();
        if (this.remote === null || this.comparison === 'identical' || !await confirm())
            return null;
        if (!await authenticate(this.remote.raw))
            throw new BridgeError(0, 'Remote vault authentication or plan validation failed');
        if (await readLocal() !== this.local)
            throw new BridgeError(0, 'Local vault changed; prepare a new review');
        if (this.local !== null && !await backup(this.local))
            throw new BridgeError(0, 'Local encrypted backup required');
        if (await readLocal() !== this.local)
            throw new BridgeError(0, 'Local vault changed; prepare a new review');
        const current = await this.client.readVault();
        if (!current || current.revision !== this.remote.revision || current.raw !== this.remote.raw)
            throw new BridgeError(412, 'Remote vault changed; prepare a new review');
        return { raw: this.remote.raw, expectedLocal: this.local };
    }
}
