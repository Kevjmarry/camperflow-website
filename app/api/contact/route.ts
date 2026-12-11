import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body?.name || !body?.email) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const text = [
    `Name: ${body.name}`,
    `Email: ${body.email}`,
    `Fleet size: ${body.fleetSize || 'Not specified'}`,
    `Message: ${body.message || 'None'}`,
  ].join('\n');

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'CamperFlow <onboarding@resend.dev>',
          to: ['info@camperflow.io'],
          subject: `Demo request from ${body.name}`,
          text,
        }),
      });
      if (!res.ok) {
        console.error('[contact] Resend error:', await res.text());
      }
    } catch (err) {
      console.error('[contact] Email send failed:', err);
    }
  } else {
    console.log('[contact] Demo request (RESEND_API_KEY not set):\n' + text);
  }

  return Response.json({ ok: true });
}
