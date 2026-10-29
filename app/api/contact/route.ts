import { NextResponse } from "next/server";

/**
 * POST /api/contact  { name, email, message, website }
 *
 * Emails the owner through Resend's REST API (no SDK, no extra dependency).
 * Required environment variables (set them in Vercel → Project → Settings):
 *   RESEND_API_KEY        your Resend API key
 *   CONTACT_TO_EMAIL      where messages should be delivered
 * Optional:
 *   CONTACT_FROM_EMAIL    verified sender, e.g. "Website <hello@yourdomain.com>"
 *   RESEND_API_URL        override the endpoint (used by the tests)
 * Without the two required variables the route answers 503 and the form tells the
 * visitor to call instead, so nothing is ever silently lost.
 */
export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  // Honeypot: real visitors never see this field. Pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 4000);
  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!EMAIL.test(email)) errors.email = "invalid";
  if (!message) errors.message = "required";
  if (Object.keys(errors).length) return json({ ok: false, error: "validation", errors }, 400);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return json({ ok: false, error: "not_configured" }, 503);

  try {
    const res = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Website message from ${name.replace(/[\r\n]+/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`, // plain text only: nothing to inject
      }),
    });
    if (!res.ok) return json({ ok: false, error: "send_failed" }, 502);
  } catch {
    return json({ ok: false, error: "send_failed" }, 502);
  }
  return json({ ok: true });
}
