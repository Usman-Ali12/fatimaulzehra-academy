import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter a name.").max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(200),
  whatsapp: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9 ()\-]{7,20}$/,
      "Please enter a valid phone number with country code.",
    ),
  age: z
    .string()
    .trim()
    .min(1, "Please enter the student's age.")
    .max(3, "Please enter a valid age."),
  course: z.string().trim().min(1, "Please choose a course.").max(100),
  time: z
    .string()
    .trim()
    .min(2, "Please share a preferred class time.")
    .max(200),
  message: z
    .string()
    .trim()
    .max(2000, "Please keep the message under 2000 characters.")
    .optional()
    .default(""),
  website: z.string().max(500).optional().default(""),
  elapsed: z.number().optional().default(0),
  timeZone: z.string().max(60).optional().default(""),
  channel: z.enum(["email", "whatsapp"]).optional().default("email"),
});

// Best-effort, per-instance throttling. Add an edge/WAF limit for stronger protection.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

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
    for (const issue of parsed.error.issues)
      errors[String(issue.path[0])] ??= issue.message;
    return Response.json({ errors }, { status: 400 });
  }
  const d = parsed.data;

  // Spam: a filled honeypot gets a silent fake success so bots move on.
  if (d.website) return Response.json({ ok: true });
  // Submitted faster than a person could: ask them to retry rather than silently dropping a real enquiry (autofill).
  if (d.elapsed < 2500)
    return Response.json({ error: "too_fast" }, { status: 429 });

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip))
    return Response.json({ error: "rate_limited" }, { status: 429 });

  // WhatsApp hand-off: nothing is stored or emailed, the visitor sends the pre-filled message themselves.
  if (d.channel === "whatsapp") return Response.json({ ok: true, channel: "whatsapp" });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) {
    // Never pretend a message was delivered when no backend is connected.
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["WhatsApp", d.whatsapp],
    ["Student age", d.age],
    ["Course", d.course],
    ["Preferred time", d.time],
    ["Visitor time zone", d.timeZone],
    ["Message", d.message || "(none)"],
  ];

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.ENQUIRY_FROM_EMAIL ??
          "Academy Website <onboarding@resend.dev>",
        to: [to],
        reply_to: d.email,
        subject: `New enquiry: ${d.course} (${d.name})`,
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
  } catch {
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  if (!res.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
