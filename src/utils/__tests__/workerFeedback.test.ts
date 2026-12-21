import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestPost, type FeedbackEnv } from '../../../functions/api/feedback';
import workerEntry from '../../../worker/index';

function makeRequest(body: unknown, url = 'https://helvetic-pact.ch/api/feedback'): Request {
  return new Request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const VALID_PAYLOAD = {
  category: 'data_source',
  subject: 'Verify BSV 2026 citation',
  message: 'Please double-check the BSV 2026 contribution rate table reference.',
  pageContext: 'Tab 5 — Sources & Lineage',
  contact: 'citizen@example.test',
  honeypot: '',
};

describe('POST /api/feedback Worker Handler', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('silently accepts honeypot submissions without calling fetch', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const env: FeedbackEnv = {
      RESEND_API_KEY: 're_test_key',
      FEEDBACK_TO_EMAIL: 'recipient@example.test',
    };

    const res = await onRequestPost({
      request: makeRequest({ ...VALID_PAYLOAD, honeypot: 'https://spam.example' }),
      env,
    });

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('returns 400 on invalid JSON or validation failures', async () => {
    const env: FeedbackEnv = {};

    const badJson = await onRequestPost({ request: makeRequest('{broken'), env });
    expect(badJson.status).toBe(400);

    const badCat = await onRequestPost({
      request: makeRequest({ ...VALID_PAYLOAD, category: 'unknown' }),
      env,
    });
    expect(badCat.status).toBe(400);

    const shortSubject = await onRequestPost({
      request: makeRequest({ ...VALID_PAYLOAD, subject: 'Hi' }),
      env,
    });
    expect(shortSubject.status).toBe(400);

    const shortMsg = await onRequestPost({
      request: makeRequest({ ...VALID_PAYLOAD, message: 'Too short' }),
      env,
    });
    expect(shortMsg.status).toBe(400);
  });

  it('returns 501 ENDPOINT_NOT_CONFIGURED when no Resend or webhook secrets are set', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const res = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env: {},
    });

    expect(res.status).toBe(501);
    expect(await res.json()).toEqual({ ok: false, code: 'ENDPOINT_NOT_CONFIGURED' });
    expect(warnSpy).toHaveBeenCalledTimes(1);
  });

  it('delivers formatted email via Resend API when RESEND_API_KEY and FEEDBACK_TO_EMAIL are set', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }),
    );

    const env: FeedbackEnv = {
      RESEND_API_KEY: 're_test_123',
      FEEDBACK_TO_EMAIL: 'recipient@example.test',
      FEEDBACK_FROM_EMAIL: 'Helvetic Pact <feedback@example.test>',
    };

    const res = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env,
    });

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(init?.method).toBe('POST');
    expect(init?.signal).toBeDefined();
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer re_test_123');

    const sent = JSON.parse(String(init?.body));
    expect(sent.to).toEqual(['recipient@example.test']);
    expect(sent.from).toBe('Helvetic Pact <feedback@example.test>');
    expect(sent.reply_to).toBe('citizen@example.test');
    expect(sent.subject).toContain('data_source');
    expect(sent.text).toContain('Verify BSV 2026 citation');
    expect(sent.html).toContain('Verify BSV 2026 citation');
  });

  it('strips wrapping quotes and whitespace/newlines from secrets and supports comma-separated recipients', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_quoted' }), { status: 200 }),
    );

    const env: FeedbackEnv = {
      RESEND_API_KEY: '  "re_quoted_123"\r\n',
      FEEDBACK_TO_EMAIL: " 'first@example.test' , \"second@example.test\"\n",
      FEEDBACK_FROM_EMAIL: '"Helvetic Pact <feedback@example.test>"',
    };

    const res = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env,
    });

    expect(res.status).toBe(200);
    const [, init] = fetchSpy.mock.calls[0];
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer re_quoted_123');
    const sent = JSON.parse(String(init?.body));
    expect(sent.to).toEqual(['first@example.test', 'second@example.test']);
    expect(sent.from).toBe('Helvetic Pact <feedback@example.test>');
  });

  it('resolves Cloudflare Secrets Store bindings via .get()', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_store' }), { status: 200 }),
    );

    const env: FeedbackEnv = {
      RESEND_API_KEY: { get: async () => ' re_store_456 ' },
      FEEDBACK_TO_EMAIL: { get: async () => 'store@example.test' },
    };

    const res = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env,
    });

    expect(res.status).toBe(200);
    const [, init] = fetchSpy.mock.calls[0];
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer re_store_456');
    const sent = JSON.parse(String(init?.body));
    expect(sent.to).toEqual(['store@example.test']);
  });

  it('handles partial Resend config and rejects invalid non-HTTPS webhook URLs', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const partialOnlyKey = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env: { RESEND_API_KEY: 're_only_key' },
    });
    expect(partialOnlyKey.status).toBe(501);

    const badWebhook = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env: { FEEDBACK_WEBHOOK_URL: 'ftp://insecure.example/hook' },
    });
    expect(badWebhook.status).toBe(501);
    expect(fetchSpy).not.toHaveBeenCalled();

    fetchSpy.mockResolvedValueOnce(new Response('OK', { status: 200 }));
    const partialFallback = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env: {
        RESEND_API_KEY: 're_only_key',
        FEEDBACK_WEBHOOK_URL: 'https://hooks.example.test/feedback',
      },
    });
    expect(partialFallback.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('returns 502 on Resend non-2xx and 504 on timeout', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('Bad Gateway', { status: 500 }),
    );

    const env: FeedbackEnv = {
      RESEND_API_KEY: 're_test_123',
      FEEDBACK_TO_EMAIL: 'recipient@example.test',
    };

    const errRes = await onRequestPost({ request: makeRequest(VALID_PAYLOAD), env });
    expect(errRes.status).toBe(502);
    expect(await errRes.json()).toEqual({ ok: false, code: 'UPSTREAM_ERROR' });

    const timeoutErr = new DOMException('Timed out', 'TimeoutError');
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(timeoutErr);

    const timeoutRes = await onRequestPost({ request: makeRequest(VALID_PAYLOAD), env });
    expect(timeoutRes.status).toBe(504);
    expect(await timeoutRes.json()).toEqual({ ok: false, code: 'UPSTREAM_TIMEOUT' });
  });

  it('falls back to FEEDBACK_WEBHOOK_URL when Resend credentials are absent', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('OK', { status: 200 }),
    );

    const env: FeedbackEnv = {
      FEEDBACK_WEBHOOK_URL: 'https://hooks.example.test/feedback',
    };

    const res = await onRequestPost({ request: makeRequest(VALID_PAYLOAD), env });
    expect(res.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.calls[0][0]).toBe('https://hooks.example.test/feedback');

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('Error', { status: 503 }),
    );
    const errRes = await onRequestPost({ request: makeRequest(VALID_PAYLOAD), env });
    expect(errRes.status).toBe(502);
  });

  it('routes both /api/feedback and /api/feedback/ in worker/index.ts and delegates other requests to ASSETS', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_worker' }), { status: 200 }),
    );
    const assetsFetch = vi.fn().mockResolvedValue(new Response('ASSET_OK', { status: 200 }));

    const env = {
      ASSETS: { fetch: assetsFetch },
      RESEND_API_KEY: 're_worker_123',
      FEEDBACK_TO_EMAIL: 'recipient@example.test',
    };

    const res1 = await workerEntry.fetch(
      makeRequest(VALID_PAYLOAD, 'https://helvetic-pact.ch/api/feedback'),
      env,
    );
    expect(res1.status).toBe(200);

    const res2 = await workerEntry.fetch(
      makeRequest(VALID_PAYLOAD, 'https://helvetic-pact.ch/api/feedback/'),
      env,
    );
    expect(res2.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(assetsFetch).not.toHaveBeenCalled();

    const assetRes = await workerEntry.fetch(
      new Request('https://helvetic-pact.ch/simulator', { method: 'GET' }),
      env,
    );
    expect(assetRes.status).toBe(200);
    expect(assetsFetch).toHaveBeenCalledTimes(1);
  });
});
