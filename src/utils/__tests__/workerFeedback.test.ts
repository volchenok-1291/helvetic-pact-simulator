import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestPost, type FeedbackEnv } from '../../../functions/api/feedback';

function makeRequest(body: unknown): Request {
  return new Request('https://helvetic-pact.ch/api/feedback', {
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
    const res = await onRequestPost({
      request: makeRequest(VALID_PAYLOAD),
      env: {},
    });

    expect(res.status).toBe(501);
    expect(await res.json()).toEqual({ ok: false, code: 'ENDPOINT_NOT_CONFIGURED' });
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
});
