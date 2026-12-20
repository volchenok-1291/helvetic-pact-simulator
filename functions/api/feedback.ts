interface PagesFunctionEnv {
  FEEDBACK_WEBHOOK_URL?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: PagesFunctionEnv;
}

const VALID_CATEGORIES = new Set([
  'data_source',
  'ui_bug',
  'policy_question',
  'general',
]);

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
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

  const webhookUrl = context.env.FEEDBACK_WEBHOOK_URL;
  if (!webhookUrl) {
    return jsonResponse({ ok: false, code: 'ENDPOINT_NOT_CONFIGURED' }, 501);
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'helvetic-pact-simulator',
        category,
        subject,
        message,
        pageContext,
        contact,
        receivedAt: new Date().toISOString(),
      }),
    });

    if (!upstream.ok) {
      return jsonResponse({ ok: false, code: 'UPSTREAM_ERROR' }, 502);
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse({ ok: false, code: 'UPSTREAM_UNREACHABLE' }, 502);
  }
}
