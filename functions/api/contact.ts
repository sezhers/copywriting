// Cloudflare Pages Function — handles POST /api/contact
// Verifies a Cloudflare Turnstile token, then sends the message via the Resend API.
//
// Required environment variables / secrets (set in the Cloudflare Pages project):
//   TURNSTILE_SECRET_KEY   secret key from the Turnstile dashboard
//   RESEND_API_KEY         API key from https://resend.com
//   CONTACT_TO_EMAIL       destination address, e.g. olga@copywriting.ee
//   CONTACT_FROM_EMAIL     a "from" address on a domain verified with Resend

interface Env {
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
}

const MAX_FIELD_LENGTH = 5000;

function badRequest(message: string) {
  return new Response(JSON.stringify({ success: false, error: message }), {
    status: 400,
    headers: { 'content-type': 'application/json' },
  });
}

async function verifyTurnstile(token: string, secretKey: string, ip: string | null) {
  const body = new FormData();
  body.set('secret', secretKey);
  body.set('response', token);
  if (ip) body.set('remoteip', ip);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  const data = (await res.json()) as { success: boolean };
  return data.success === true;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return badRequest('Invalid request body.');
  }

  const name = String(payload.name ?? '').trim();
  const email = String(payload.email ?? '').trim();
  const subject = String(payload.subject ?? '').trim();
  const message = String(payload.message ?? '').trim();
  const turnstileToken = String(payload.turnstileToken ?? '');

  if (!name || !email || !message) {
    return badRequest('Please fill in your name, email and message.');
  }
  if (
    name.length > MAX_FIELD_LENGTH ||
    email.length > MAX_FIELD_LENGTH ||
    subject.length > MAX_FIELD_LENGTH ||
    message.length > MAX_FIELD_LENGTH
  ) {
    return badRequest('One of the fields is too long.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return badRequest('Please provide a valid email address.');
  }
  if (!turnstileToken) {
    return badRequest('Missing bot verification. Please try again.');
  }

  const ip = request.headers.get('CF-Connecting-IP');
  const verified = await verifyTurnstile(turnstileToken, env.TURNSTILE_SECRET_KEY, ip);
  if (!verified) {
    return badRequest('Bot verification failed. Please try again.');
  }

  const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

  const emailResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: env.CONTACT_TO_EMAIL,
      reply_to: email,
      subject: subject ? `[copywriting.ee] ${subject}` : '[copywriting.ee] New contact form message',
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    }),
  });

  if (!emailResponse.ok) {
    return new Response(JSON.stringify({ success: false, error: 'Failed to send message.' }), {
      status: 502,
      headers: { 'content-type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
};
