"use client";

import { site } from "@/lib/site";

export type LeadData = {
  source: "home" | "popup" | "admission";
  name: string;
  phone: string;
  email?: string;
  guardian?: string;
  country?: string;
  age?: string;
  course?: string;
  time?: string;
  message?: string;
  website?: string;
};

export type LeadResult =
  | { ok: true; channel: "email" | "whatsapp"; waHref: string | null }
  | { ok: false; errors: Record<string, string> | null };

const labels: [keyof LeadData, string][] = [
  ["name", "Name"],
  ["guardian", "Parent / guardian"],
  ["phone", "Phone / WhatsApp"],
  ["email", "Email"],
  ["country", "Country"],
  ["age", "Student age"],
  ["course", "Course"],
  ["time", "Preferred time"],
  ["message", "Message"],
];

export function leadWhatsAppHref(d: LeadData, intro?: string) {
  if (!site.whatsapp) return null;
  const head =
    intro ??
    (d.source === "admission"
      ? "Assalamu Alaikum, I would like to take admission at Fatima Ul Zehra Quran Academy."
      : "Assalamu Alaikum, I am interested in Quran classes at Fatima Ul Zehra Quran Academy.");
  const lines = labels.filter(([k]) => d[k]).map(([k, l]) => `${l}: ${d[k]}`);
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent([head, "", ...lines].join("\n"))}`;
}

/** Sends a lead to /api/lead. Always returns a WhatsApp link when a number is configured. */
export async function submitLead(d: LeadData, startedAt: number): Promise<LeadResult> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...d,
        elapsed: Date.now() - startedAt,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (res.status === 400 && body.errors) return { ok: false, errors: body.errors };
    if (!res.ok) return { ok: false, errors: null };
    const channel = body.channel === "email" ? "email" : "whatsapp";
    trackLead(d.source);
    return { ok: true, channel, waHref: leadWhatsAppHref(d) };
  } catch {
    return { ok: false, errors: null };
  }
}

function trackLead(source: string) {
  try {
    const w = window as unknown as { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
    w.fbq?.("track", "Lead", { content_name: source });
    w.gtag?.("event", "generate_lead", { form: source });
  } catch {
    /* tracking must never block a submission */
  }
}
