export type SecretValue = string | { get(): Promise<string> };

export interface FeedbackEnv {
  RESEND_API_KEY?: SecretValue;
  FEEDBACK_TO_EMAIL?: SecretValue;
  FEEDBACK_FROM_EMAIL?: SecretValue;
  FEEDBACK_WEBHOOK_URL?: SecretValue;
}

interface PagesFunctionContext {
  request: Request;
  env?: FeedbackEnv;
}

const VALID_CATEGORIES = new Set([
  'data_source',
  'ui_bug',
  'policy_question',
  'general',
]);

const UPSTREAM_TIMEOUT_MS = 8000;
const DEFAULT_FROM_EMAIL = 'Helvetic Pact Simulator <onboarding@resend.dev>';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAMED_EMAIL_PATTERN = /^[^<>]+<\s*([^\s@<>]+@[^\s@<>]+\.[^\s@<>]+)\s*>$/;

function stripWrappingQuotes(raw: string): string {
  const trimmed = raw.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

async function readSecret(value: unknown): Promise<string> {
  if (typeof value === 'string') {
    return stripWrappingQuotes(value);
  }
  if (
    value &&
    typeof value === 'object' &&
    typeof (value as { get?: unknown }).get === 'function'
  ) {
    try {
      const resolved = await (value as { get(): Promise<unknown> }).get();
      if (typeof resolved === 'string') {
        return stripWrappingQuotes(resolved);
      }
    } catch {
      return '';
    }
  }
  return '';
}

function isValidEmailAddress(entry: string): boolean {
  if (EMAIL_PATTERN.test(entry)) return true;
  const named = NAMED_EMAIL_PATTERN.exec(entry);
  return Boolean(named && EMAIL_PATTERN.test(named[1]));
}

function parseRecipientEmails(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((part) => stripWrappingQuotes(part))
    .filter((part) => part.length > 0 && isValidEmailAddress(part));
}

function parseWebhookUrl(raw: string): string | null {
  if (!raw) return null;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol === 'https:') {
    return parsed.toString();
  }
  if (
    parsed.protocol === 'http:' &&
    (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
  ) {
    return parsed.toString();
  }
  return null;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatFeedbackText(params: {
  category: string;
  subject: string;
  message: string;
  pageContext: string;
  contact: string;
  receivedAt: string;
}): string {
  const lines = [
    'Helvetic Pact Simulator — Community Feedback',
    `Category: ${params.category}`,
    `Subject: ${params.subject}`,
    `Received: ${params.receivedAt}`,
  ];
  if (params.pageContext) {
    lines.push(`Page Context: ${params.pageContext}`);
  }
  if (params.contact) {
    lines.push(`Contact: ${params.contact}`);
  }
  lines.push('', 'Message:', params.message);
  return lines.join('\n');
}

function formatFeedbackHtml(params: {
  category: string;
  subject: string;
  message: string;
  pageContext: string;
  contact: string;
  receivedAt: string;
}): string {
  const rows = [
    ['Category', params.category],
    ['Subject', params.subject],
    ['Received', params.receivedAt],
    ...(params.pageContext ? [['Page Context', params.pageContext]] : []),
    ...(params.contact ? [['Contact', params.contact]] : []),
  ]
    .map(
      ([label, val]) =>
        `<tr><th align="left" style="padding:4px 8px;color:#575B5F;font-weight:600;">${escapeHtml(label)}</th><td style="padding:4px 8px;color:#111111;">${escapeHtml(val)}</td></tr>`,
    )
    .join('');

  return [
    '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px;color:#111111;">',
    '<h2 style="color:#D52B1E;margin:0 0 12px;">Helvetic Pact Simulator — Community Feedback</h2>',
    `<table style="border-collapse:collapse;margin-bottom:16px;font-size:14px;">${rows}</table>`,
    '<div style="padding:12px 16px;background:#F8FAFC;border-left:3px solid #D52B1E;white-space:pre-wrap;font-size:14px;line-height:1.5;">',
    escapeHtml(params.message),
    '</div>',
    '</div>',
  ].join('');
}

function createTimeoutSignal(ms: number): { signal: AbortSignal; cleanup: () => void } {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return { signal: AbortSignal.timeout(ms), cleanup: () => {} };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new DOMException('TimeoutError', 'TimeoutError')), ms);
  return {
    signal: controller.signal,
    cleanup: () => clearTimeout(timer),
  };
}

function isTimeoutError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = (err as { name?: string }).name;
  return name === 'TimeoutError' || name === 'AbortError';
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  let raw: unknown;
  try {
    raw = await context.request.json();
  } catch {
    return jsonResponse({ ok: false, code: 'INVALID_JSON' }, 400);
  }

  if (!raw || typeof raw !== 'object') {
    return jsonResponse({ ok: false, code: 'INVALID_PAYLOAD' }, 400);
  }

  const data = raw as Record<string, unknown>;

  // Honeypot triggered: silently accept without forwarding
  if (typeof data.honeypot === 'string' && data.honeypot.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const category = typeof data.category === 'string' ? data.category : '';
  const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  const pageContext = typeof data.pageContext === 'string' ? data.pageContext.trim().slice(0, 200) : '';
  const contact = typeof data.contact === 'string' ? data.contact.trim().slice(0, 160) : '';

  if (
    !VALID_CATEGORIES.has(category) ||
    subject.length < 3 ||
    subject.length > 120 ||
    message.length < 10 ||
    message.length > 4000
  ) {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400);
  }

  const receivedAt = new Date().toISOString();
  const payload = { category, subject, message, pageContext, contact, receivedAt };
  const formattedText = formatFeedbackText(payload);

  const env = context.env ?? {};
  const [resendApiKey, toEmailRaw, fromEmailRaw, webhookUrlRaw] = await Promise.all([
    readSecret(env.RESEND_API_KEY),
    readSecret(env.FEEDBACK_TO_EMAIL),
    readSecret(env.FEEDBACK_FROM_EMAIL),
    readSecret(env.FEEDBACK_WEBHOOK_URL),
  ]);

  const toEmails = parseRecipientEmails(toEmailRaw);
  const fromEmail = fromEmailRaw || DEFAULT_FROM_EMAIL;
  const webhookUrl = webhookUrlRaw ? parseWebhookUrl(webhookUrlRaw) : null;

  if (resendApiKey && toEmails.length > 0) {
    const { signal, cleanup } = createTimeoutSignal(UPSTREAM_TIMEOUT_MS);
    try {
      const resendBody: Record<string, unknown> = {
        from: fromEmail,
        to: toEmails,
        subject: `[Helvetic Pact Feedback · ${category}] ${subject}`,
        text: formattedText,
        html: formatFeedbackHtml(payload),
      };
      if (contact && EMAIL_PATTERN.test(contact)) {
        resendBody.reply_to = contact;
      }

      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendBody),
        signal,
      });

      if (!upstream.ok) {
        return jsonResponse({ ok: false, code: 'UPSTREAM_ERROR' }, 502);
      }
      return jsonResponse({ ok: true }, 200);
    } catch (err) {
      if (isTimeoutError(err)) {
        return jsonResponse({ ok: false, code: 'UPSTREAM_TIMEOUT' }, 504);
      }
      return jsonResponse({ ok: false, code: 'UPSTREAM_UNREACHABLE' }, 502);
    } finally {
      cleanup();
    }
  }

  if (webhookUrl) {
    const { signal, cleanup } = createTimeoutSignal(UPSTREAM_TIMEOUT_MS);
    try {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'helvetic-pact-simulator',
          ...payload,
          formattedText,
        }),
        signal,
      });

      if (!upstream.ok) {
        return jsonResponse({ ok: false, code: 'UPSTREAM_ERROR' }, 502);
      }
      return jsonResponse({ ok: true }, 200);
    } catch (err) {
      if (isTimeoutError(err)) {
        return jsonResponse({ ok: false, code: 'UPSTREAM_TIMEOUT' }, 504);
      }
      return jsonResponse({ ok: false, code: 'UPSTREAM_UNREACHABLE' }, 502);
    } finally {
      cleanup();
    }
  }

  console.warn('POST /api/feedback: ENDPOINT_NOT_CONFIGURED', {
    hasResendApiKey: Boolean(resendApiKey),
    hasValidToEmail: toEmails.length > 0,
    hasFromEmail: Boolean(fromEmailRaw),
    hasValidWebhookUrl: Boolean(webhookUrl),
  });

  return jsonResponse({ ok: false, code: 'ENDPOINT_NOT_CONFIGURED' }, 501);
}
