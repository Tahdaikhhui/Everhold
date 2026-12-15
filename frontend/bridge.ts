import { parseEnvelope } from './vault.js';
export class BridgeError extends Error {
    constructor(public readonly status: number, message: string) { super(message); }
}
export interface RemoteVault { raw: string; revision: string; }
const revisionPattern = /^"[a-f0-9]{32}"$/;
const ownerPattern = /^[a-f0-9]{64}$/;
const idPattern = /^[a-f0-9]{32}$/;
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
    constructor(origin: string, private readonly accessToken: () => Promise<string>, private readonly fetcher: typeof fetch = globalThis.fetch) {
        const url = new URL(origin);
        if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new BridgeError(0, 'HTTPS API origin required');
        this.origin = url.origin;
    }
    private async request(path: string, method: string, headers: Headers, body?: string): Promise<Response> {
        const credential = await this.accessToken();
        if (!credential || credential.length > 8192 || /\s/.test(credential)) throw new BridgeError(401, 'Authentication required');
        headers.set('Authorization', 'Bearer ' + credential);
        headers.set('Accept', 'application/json');
        const options: RequestInit = { method, headers, credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(20000) };
        if (body !== undefined) options.body = body;
        const response = await this.fetcher(this.origin + path, options);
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
    async requestConsent(recipient: string, taskRef: string, days: number): Promise<unknown> {
        if (!ownerPattern.test(recipient) || !idPattern.test(taskRef) || !Number.isInteger(days) || days < 1 || days > 30) throw new BridgeError(0, 'Invalid consent request');
        return this.consent('/v1/consents', { recipient, taskRef, days });
    }
    async respondConsent(id: string, action: 'accept' | 'decline' | 'revoke'): Promise<unknown> {
        if (!idPattern.test(id) || !['accept', 'decline', 'revoke'].includes(action)) throw new BridgeError(0, 'Invalid consent response');
        return this.consent('/v1/consents/action', { id, action });
    }
    async listConsent(): Promise<unknown> {
        const response = await this.request('/v1/consents', 'GET', new Headers());
        if (response.status !== 200) throw new BridgeError(response.status, 'Consent list failed');
        return JSON.parse(await boundedText(response, 256 * 1024));
    }
    private async consent(path: string, data: object): Promise<unknown> {
        const response = await this.request(path, 'POST', new Headers({ 'Content-Type': 'application/json' }), JSON.stringify(data));
        if (response.status !== 200) throw new BridgeError(response.status, 'Consent operation failed');
        return JSON.parse(await boundedText(response, 8192));
    }
}
