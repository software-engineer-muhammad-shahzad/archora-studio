import { NextResponse, type NextRequest } from "next/server";
import { backendMode, env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validations";
import { saveInquiry } from "@/services/store";

// Web3Forms (free plan) only accepts browser requests, so the form relays the validated enquiry itself.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const json = (body: unknown, status = 200, headers?: HeadersInit) => NextResponse.json(body, { status, headers });

async function notifyByEmail(i: { fullName: string; email: string; phone: string; projectType: string; budget: string; location: string; timeline: string; message: string; inquiryType: string }) {
  if (!env.resendKey || !env.contactTo) return;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.contactFrom, to: [env.contactTo], reply_to: i.email,
      subject: `New ${i.inquiryType} request — ${i.fullName}`,
      html: `<h2>${esc(i.inquiryType)} request</h2><ul>${Object.entries(i).filter(([k]) => k !== "message" && k !== "inquiryType").map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(String(v))}</li>`).join("")}</ul><p>${esc(i.message).replace(/\n/g, "<br>")}</p>`,
    }),
  }).catch((e) => console.error("[contact] email notification failed", e));
}

export async function POST(req: NextRequest) {
  // 1. Same-origin check (blocks cross-site form posts)
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return json({ error: "Forbidden." }, 403);

  // 2. Rate limit: 5 submissions per 10 minutes per IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = rateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!rl.ok) return json({ error: "Too many requests. Please try again later." }, 429, { "Retry-After": String(rl.retryAfter) });

  // 3. Server-side validation
  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return json({ error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors }, 422);
  const data = parsed.data;

  // 4. Spam traps: honeypot (silently accepted so bots learn nothing) and minimum fill time
  if (data.website) return json({ ok: true });
  if (Date.now() - data.startedAt < 3000) return json({ error: "That was quick — please review your message and try again." }, 400);

  // 5. Never fake success when there is nowhere to store the enquiry
  if (backendMode === "none" && !WEB3FORMS_KEY) {
    return json({ error: "Our enquiry system is not available right now. Please contact us directly by email or WhatsApp." }, 503);
  }

  try {
    const { website: _w, startedAt: _s, inquiryType, ...rest } = data;
    void _w; void _s;
    if (backendMode !== "none") {
      await saveInquiry({ ...rest, projectType: `${inquiryType === "consultation" ? "[Consultation] " : ""}${rest.projectType}` });
    }
    await notifyByEmail({ ...rest, inquiryType });
    return json({ ok: true, stored: backendMode !== "none" });
  } catch (e) {
    console.error("[contact] failed to save inquiry", e);
    return json({ error: "We couldn't send your message. Please try again or contact us directly." }, 500);
  }
}
