"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { courses } from "@/lib/courses";

type Status = "idle" | "sending" | "ok" | "error" | "unavailable";
type Errors = Record<string, string>;

const field =
  "mt-2 block w-full rounded-xl border border-emerald-deep/30 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-soft/60";

function waLink(number: string, d: Record<string, string>) {
  const text = [
    "Assalamu Alaikum, I am interested in Quran classes at Fatima Ul Zehra Quran Academy. Please share the course details and enrollment process.",
    "",
    `Name: ${d.name}`,
    `Student age: ${d.age}`,
    `Course: ${d.course}`,
    `Preferred class time: ${d.time}`,
    `Email: ${d.email}`,
    `WhatsApp: ${d.whatsapp}`,
    d.message ? `Message: ${d.message}` : "",
  ].filter((l, i, a) => l !== "" || i === 1 || a[i - 1] !== "").join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function EnquiryForm({ whatsappNumber, delivery }: { whatsappNumber: string; delivery: "whatsapp" | "email" }) {
  const [waHref, setWaHref] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const startedAt = useRef(0);
  const courseRef = useRef<HTMLSelectElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const slug = new URLSearchParams(window.location.search).get("course");
    const match = courses.find((c) => c.slug === slug);
    if (match && courseRef.current) courseRef.current.value = match.title;
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          elapsed: Date.now() - startedAt.current,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          channel: delivery === "whatsapp" && whatsappNumber ? "whatsapp" : "email",
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.channel === "whatsapp") {
        const href = waLink(whatsappNumber, data);
        setWaHref(href);
        setStatus("unavailable");
        window.location.assign(href);
        return;
      } else if (res.ok) {
        setStatus("ok");
        form.reset();
      } else if (res.status === 400 && body.errors) {
        setErrors(body.errors);
        setStatus("idle");
        const first = form.querySelector<HTMLElement>("[aria-invalid='true']");
        first?.focus();
        return;
      } else if (res.status === 503 || res.status === 502) {
        // Email delivery is not configured or failed: hand the enquiry to WhatsApp instead of losing it.
        if (whatsappNumber) {
          const href = waLink(whatsappNumber, data);
          setWaHref(href);
          setStatus("unavailable");
          window.location.assign(href);
          return;
        }
        setStatus("unavailable");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  const err = (n: string) => errors[n];
  const props = (n: string) => ({
    id: n,
    name: n,
    "aria-invalid": err(n) ? true : undefined,
    "aria-describedby": err(n) ? `${n}-err` : undefined,
  });
  const showErr = (n: string) =>
    err(n) ? <p id={`${n}-err`} className="mt-1.5 text-sm font-medium text-[#9b2c1d]">{err(n)}</p> : null;

  if (status === "ok") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-2xl border border-emerald-deep/25 bg-white p-8">
        <h3 className="text-2xl text-emerald-deep">JazakAllah khair. Your enquiry has been sent.</h3>
        <p className="mt-3 text-ink-soft">The academy will get back to you using the email or WhatsApp number you shared.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Enquiry form">
      {status === "unavailable" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl border border-gold-dark/50 bg-[#f3edd9] p-5">
          {waHref ? (
            <>
              <p className="font-semibold text-forest">Opening WhatsApp with your enquiry...</p>
              <p className="mt-1 text-ink-soft">Press Send in WhatsApp so the academy receives it. If WhatsApp did not open, use the button below.</p>
              <a className="mt-3 inline-block rounded-full bg-brass px-6 py-3 font-semibold text-forest" href={waHref} target="_blank" rel="noopener noreferrer">
                Send on WhatsApp
              </a>
            </>
          ) : (
            <>
              <p className="font-semibold text-forest">Your message was not sent.</p>
              <p className="mt-1 text-ink-soft">Online enquiries are not available right now. Please try again later.</p>
            </>
          )}
        </div>
      )}
      {status === "error" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl border border-[#9b2c1d]/40 bg-[#fbeeea] p-5 text-[#6b1d12]">
          Something went wrong and your message was not sent. Please try again in a moment.
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold text-emerald-deep">Parent or student name</label>
          <input {...props("name")} type="text" autoComplete="name" required className={field} />
          {showErr("name")}
        </div>
        <div>
          <label htmlFor="age" className="font-semibold text-emerald-deep">Student age</label>
          <input {...props("age")} type="text" inputMode="numeric" autoComplete="off" required className={field} />
          {showErr("age")}
        </div>
        <div>
          <label htmlFor="email" className="font-semibold text-emerald-deep">Email address</label>
          <input {...props("email")} type="email" autoComplete="email" required className={field} />
          {showErr("email")}
        </div>
        <div>
          <label htmlFor="whatsapp" className="font-semibold text-emerald-deep">WhatsApp number</label>
          <input {...props("whatsapp")} type="tel" autoComplete="tel" placeholder="Include country code" required className={field} />
          {showErr("whatsapp")}
        </div>
        <div>
          <label htmlFor="course" className="font-semibold text-emerald-deep">Preferred course</label>
          <select {...props("course")} ref={courseRef} defaultValue="" required className={field}>
            <option value="" disabled>Choose a course</option>
            {courses.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {showErr("course")}
        </div>
        <div>
          <label htmlFor="time" className="font-semibold text-emerald-deep">Preferred class time</label>
          <input {...props("time")} type="text" placeholder="e.g. weekday evenings, Eastern Time" required className={field} />
          {showErr("time")}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="font-semibold text-emerald-deep">Additional message <span className="font-normal text-ink-soft">(optional)</span></label>
        <textarea {...props("message")} rows={4} className={field} />
        {showErr("message")}
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-deep px-8 py-3 font-semibold text-ivory transition-colors hover:bg-forest disabled:opacity-60"
      >
        {status === "sending" ? "Please wait..." : delivery === "whatsapp" && whatsappNumber ? "Continue on WhatsApp" : "Send Enquiry"}
      </button>
      <p className="text-sm text-ink-soft">
        We use your details only to reply to this enquiry.{delivery === "whatsapp" && whatsappNumber ? " Your enquiry opens in WhatsApp, ready to send." : ""} See the <Link className="underline" href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </form>
  );
}
