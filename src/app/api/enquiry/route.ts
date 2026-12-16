// Receives contact and project-brief submissions and emails them via Resend.
// Env vars (set in Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY    required to send email
//   CONTACT_TO_EMAIL  optional, defaults to site.email
//   CONTACT_FROM      optional, defaults to Resend's test sender
import { site } from "@/lib/site";

const LABELS: Record<string, string> = {
  name: "Name", email: "Email", phone: "Phone / WhatsApp", service: "Service", message: "Message",
  goal: "Goal", audience: "Audience", pages: "Pages", budget: "Budget", timeline: "Timeline", notes: "Notes",
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown) => (Array.isArray(v) ? v.map(String).join(", ") : typeof v === "string" ? v : "").trim().slice(0, 5000);

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  if (clean(data.website)) return Response.json({ ok: true }); // honeypot: bots fill hidden field

  const name = clean(data.name);
  const email = clean(data.email);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Please add your name and a valid email." }, { status: 400 });
  }

  const isBrief = data.type === "brief";
  const rows = Object.keys(LABELS)
    .map((k) => [LABELS[k], clean(data[k])])
    .filter(([, v]) => v);
  const subject = `${isBrief ? "New project brief" : "New enquiry"} from ${name}`;
  const html = `<h2 style="font-family:sans-serif;color:#C8102E">${esc(subject)}</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top"><b>${esc(k)}</b></td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="font-family:sans-serif;font-size:12px;color:#999">Sent from the ${esc(site.name)} website. Reply to this email to answer ${esc(name)} directly.</p>`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("RESEND_API_KEY is not set; enquiry not emailed", { subject, rows });
    return Response.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || `${site.name} <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: email,
      subject,
      html,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return Response.json({ ok: false, error: `Sorry, your message could not be sent. Please email ${site.email} directly.` }, { status: 502 });
  }
  return Response.json({ ok: true });
}
