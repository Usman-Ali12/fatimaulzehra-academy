import { z } from "zod";

export const runtime = "nodejs";

/*
  One endpoint for the home-page form, the welcome pop-up and the admission form.
  Every submission is validated, throttled and checked for bots. It is emailed
  to the academy when RESEND_API_KEY and ENQUIRY_TO_EMAIL are set; otherwise the
  visitor is handed to WhatsApp with the details pre-filled, so nothing is lost.
*/
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9 ()\-]{7,20}$/, "Please enter a valid phone number with country code.");

const schema = z.object({
  source: z.enum(["home", "popup", "admission"]),
  name: z.string().trim().min(2, "Please enter a name.").max(100),
  phone,
  email: z.string().trim().max(200).optional().default(""),
  guardian: z.string().trim().max(100).optional().default(""),
  country: z.string().trim().max(80).optional().default(""),
  age: z.string().trim().max(3).optional().default(""),
  course: z.string().trim().max(100).optional().default(""),
  time: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  website: z.string().max(500).optional().default(""),
  elapsed: z.number().optional().default(0),
  timeZone: z.string().max(60).optional().default(""),
});

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return Response.json({ errors }, { status: 400 });
  }
  const d = parsed.data;
  if (d.email && !z.string().email().safeParse(d.email).success)
    return Response.json({ errors: { email: "Please enter a valid email address." } }, { status: 400 });

  if (d.website) return Response.json({ ok: true }); // honeypot
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return Response.json({ ok: true, channel: "whatsapp" });

  const rows: [string, string][] = [
    ["Form", d.source],
    ["Name", d.name],
    ["Phone / WhatsApp", d.phone],
    ["Email", d.email || "(none)"],
    ["Parent / guardian", d.guardian || "(none)"],
    ["Country", d.country || "(none)"],
    ["Student age", d.age || "(none)"],
    ["Course", d.course || "(none)"],
    ["Preferred time", d.time || "(none)"],
    ["Visitor time zone", d.timeZone || "(none)"],
    ["Message", d.message || "(none)"],
  ];
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL ?? "Academy Website <onboarding@resend.dev>",
        to: [to],
        ...(d.email ? { reply_to: d.email } : {}),
        subject: `New ${d.source} enquiry (${d.name})`,
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    if (!res.ok) return Response.json({ ok: true, channel: "whatsapp" });
  } catch {
    return Response.json({ ok: true, channel: "whatsapp" });
  }
  return Response.json({ ok: true, channel: "email" });
}
