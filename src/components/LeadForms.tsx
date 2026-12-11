"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { courses } from "@/lib/courses";
import { leadWhatsAppHref, submitLead, type LeadData } from "@/lib/lead";
import { site } from "@/lib/site";

type Errors = Record<string, string>;
type Status = "idle" | "sending" | "done" | "wa" | "error";

const PHONE_RE = /^\+?[0-9 ()\-]{7,20}$/;

function check(d: Partial<LeadData>, need: (keyof LeadData)[]): Errors {
  const e: Errors = {};
  if (need.includes("name") && (d.name ?? "").trim().length < 2) e.name = "Please enter a name.";
  if (need.includes("phone") && !PHONE_RE.test((d.phone ?? "").trim())) e.phone = "Enter a valid number with country code.";
  if (need.includes("age") && !(d.age ?? "").trim()) e.age = "Please enter the student's age.";
  if (need.includes("country") && !(d.country ?? "").trim()) e.country = "Please enter the country.";
  if (need.includes("email") && !/^\S+@\S+\.\S+$/.test((d.email ?? "").trim())) e.email = "Enter a valid email address.";
  if (need.includes("message") && !(d.message ?? "").trim()) e.message = "Please write a short message.";
  return e;
}

function read(form: HTMLFormElement): Record<string, string> {
  return Object.fromEntries(new FormData(form)) as Record<string, string>;
}

/** Shared submit flow: validate, send, then hand to WhatsApp when email delivery is not set up. */
function useLeadForm(source: LeadData["source"], need: (keyof LeadData)[]) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [waHref, setWaHref] = useState<string | null>(null);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function send(form: HTMLFormElement, viaWhatsApp = false) {
    const data = { ...read(form), source } as unknown as LeadData;
    const e = check(data, need);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name='${Object.keys(e)[0]}']`)?.focus();
      return;
    }
    const href = leadWhatsAppHref(data);
    setWaHref(href);
    if (viaWhatsApp && href) {
      void submitLead(data, startedAt.current - 3000);
      setStatus("wa");
      window.location.assign(href);
      return;
    }
    setStatus("sending");
    const r = await submitLead(data, startedAt.current);
    if (!r.ok) {
      if (r.errors) {
        setErrors(r.errors);
        setStatus("idle");
      } else setStatus("error");
      return;
    }
    if (r.channel === "email") {
      setStatus("done");
      form.reset();
    } else if (r.waHref) {
      setStatus("wa");
      window.location.assign(r.waHref);
    } else setStatus("done");
  }
  return { status, errors, waHref, send, setStatus };
}

const Honeypot = () => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
    <label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
  </div>
);

function Notice({ status, waHref, tone }: { status: Status; waHref: string | null; tone: "dark" | "light" }) {
  if (status === "idle" || status === "sending") return null;
  const box = tone === "dark" ? "bg-ivory/10 text-ivory" : "bg-[#f3edd9] text-forest";
  return (
    <div role={status === "error" ? "alert" : "status"} className={`rounded-xl p-4 text-sm ${box}`}>
      {status === "done" && <p className="font-semibold">JazakAllah khair. Your details were sent. We will contact you soon.</p>}
      {status === "wa" && (
        <>
          <p className="font-semibold">Opening WhatsApp with your details…</p>
          <p className="mt-1 opacity-85">Press Send in WhatsApp so the academy receives them.</p>
          {waHref && (
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block rounded-full bg-brass px-5 py-2 font-semibold text-forest">
              Open WhatsApp
            </a>
          )}
        </>
      )}
      {status === "error" && <p className="font-semibold">Something went wrong and nothing was sent. Please try again, or message us on WhatsApp.</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home-page admission card                                            */
/* ------------------------------------------------------------------ */

export function HeroAdmissionForm() {
  const { status, errors, waHref, send } = useLeadForm("home", ["name", "phone", "message"]);
  const input =
    "block w-full rounded-lg border border-white/15 bg-white/15 px-4 py-3 text-base text-white placeholder:text-white/65 focus:bg-white/25";
  const err = (n: string) => (errors[n] ? <p className="mt-1 text-sm font-medium text-[#ffb4a8]">{errors[n]}</p> : null);
  return (
    <form
      noValidate
      aria-label="Admission enquiry"
      onSubmit={(e) => {
        e.preventDefault();
        void send(e.currentTarget);
      }}
      className="relative w-full max-w-xl rounded-2xl border border-gold/35 bg-forest/70 p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-8"
    >
      <h2 className="text-center font-sans text-2xl font-bold uppercase tracking-wide text-gold">Admission</h2>
      <div className="mx-auto mt-2 h-px w-32 bg-gold/60" aria-hidden="true" />
      <div className="mt-6 space-y-4">
        <div className="sm:grid sm:grid-cols-[7rem_1fr] sm:items-start sm:gap-3">
          <label htmlFor="h-name" className="block pt-3 font-semibold text-white">Your Name *</label>
          <div>
            <input id="h-name" name="name" type="text" autoComplete="name" placeholder="Enter your name" className={input} aria-invalid={!!errors.name} />
            {err("name")}
          </div>
        </div>
        <div className="sm:grid sm:grid-cols-[7rem_1fr] sm:items-start sm:gap-3">
          <label htmlFor="h-phone" className="block pt-3 font-semibold text-white">Phone *</label>
          <div>
            <input id="h-phone" name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone" className={input} aria-invalid={!!errors.phone} />
            {err("phone")}
          </div>
        </div>
        <div className="sm:grid sm:grid-cols-[7rem_1fr] sm:items-start sm:gap-3">
          <label htmlFor="h-message" className="block pt-3 font-semibold text-white">Message *</label>
          <div>
            <textarea id="h-message" name="message" rows={2} placeholder="Write your message..." className={input} aria-invalid={!!errors.message} />
            {err("message")}
          </div>
        </div>
      </div>
      <Honeypot />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-lg bg-brass py-4 text-lg font-extrabold uppercase tracking-wide text-forest transition-colors hover:bg-[#f3cb55] disabled:opacity-60"
      >
        {status === "sending" ? "Please wait…" : "Submit Now"}
      </button>
      <div className="mt-4">
        <Notice status={status} waHref={waHref} tone="dark" />
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Welcome pop-up                                                      */
/* ------------------------------------------------------------------ */

const SEEN_KEY = "fz-welcome-seen";

export function LeadPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { status, errors, waHref, send } = useLeadForm("popup", ["name", "phone"]);
  const nameRef = useRef<HTMLInputElement>(null);
  const skip = pathname === "/admission" || pathname === "/contact-us";

  useEffect(() => {
    if (skip) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* private mode: show it */
    }
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 2600); // after the page loader has faded
    return () => clearTimeout(t);
  }, [skip]);

  useEffect(() => {
    if (!open) return;
    nameRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }
  if (!open) return null;

  const field = "mt-2 block w-full rounded-lg border border-emerald-deep/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-soft/55";
  const err = (n: string) => (errors[n] ? <p className="mt-1 text-sm font-medium text-[#9b2c1d]">{errors[n]}</p> : null);

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/55 p-4 backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div role="dialog" aria-modal="true" aria-labelledby="welcome-title" className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="relative rounded-t-2xl border-b-4 border-brass bg-emerald-deep px-6 py-6 text-ivory">
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-ivory/90 hover:bg-white/10">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" /></svg>
          </button>
          <h2 id="welcome-title" className="pr-8 font-serif text-[1.7rem] leading-tight">Start Your Free Quran Classes!</h2>
          <p className="mt-2 text-[0.98rem] text-ivory/85">Join our academy and book a free trial class with experienced one-to-one Quran teachers.</p>
        </div>
        <form
          noValidate
          aria-label="Free trial enquiry"
          onSubmit={(e) => {
            e.preventDefault();
            void send(e.currentTarget);
          }}
          className="space-y-4 p-6"
        >
          <div>
            <label htmlFor="p-name" className="font-semibold text-emerald-deep">Full Name *</label>
            <input ref={nameRef} id="p-name" name="name" type="text" autoComplete="name" placeholder="Your full name" className={field} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="p-email" className="font-semibold text-emerald-deep">Email Address</label>
            <input id="p-email" name="email" type="email" autoComplete="email" placeholder="name@example.com" className={field} />
            {err("email")}
          </div>
          <div>
            <label htmlFor="p-phone" className="font-semibold text-emerald-deep">WhatsApp Number *</label>
            <input id="p-phone" name="phone" type="tel" autoComplete="tel" placeholder="+44 / +1 / +92…" className={field} />
            {err("phone")}
          </div>
          <div>
            <label htmlFor="p-message" className="font-semibold text-emerald-deep">Message</label>
            <input id="p-message" name="message" type="text" placeholder="Preferred course or class timing…" className={field} />
          </div>
          <Honeypot />
          <Notice status={status} waHref={waHref} tone="light" />
          {site.whatsapp && (
            <button
              type="button"
              onClick={(e) => void send(e.currentTarget.form!, true)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1a8f55] px-4 py-3 font-semibold text-white hover:bg-[#157a48]"
            >
              Submit via WhatsApp
            </button>
          )}
          <button type="submit" disabled={status === "sending"} className="min-h-12 w-full rounded-lg bg-emerald-deep px-4 py-3 font-semibold text-ivory hover:bg-forest disabled:opacity-60">
            {status === "sending" ? "Please wait…" : "Submit Online"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Student admission form (page)                                       */
/* ------------------------------------------------------------------ */

export function AdmissionForm() {
  const { status, errors, waHref, send } = useLeadForm("admission", ["name", "phone", "email", "country", "age"]);
  const field = "mt-2 block w-full rounded-xl border-2 border-[#d9d2bf] bg-white px-4 py-3.5 text-base text-charcoal placeholder:text-ink-soft/55 focus:border-brass";
  const label = "block font-bold text-forest";
  const err = (n: string) => (errors[n] ? <p className="mt-1.5 text-sm font-medium text-[#9b2c1d]">{errors[n]}</p> : null);
  return (
    <form
      noValidate
      aria-label="Student admission form"
      onSubmit={(e) => {
        e.preventDefault();
        void send(e.currentTarget);
      }}
      className="space-y-6"
    >
      <div>
        <label htmlFor="a-name" className={label}>Student Full Name *</label>
        <input id="a-name" name="name" type="text" autoComplete="name" placeholder="Enter student's full name" className={field} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="a-guardian" className={label}>Parent / Guardian Name</label>
        <input id="a-guardian" name="guardian" type="text" placeholder="Required for children or minors" className={field} />
      </div>
      <div>
        <label htmlFor="a-phone" className={label}>WhatsApp Number (with Country Code) *</label>
        <input id="a-phone" name="phone" type="tel" autoComplete="tel" placeholder="e.g. +1 234 567 8900" className={field} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="a-email" className={label}>Email Address *</label>
        <input id="a-email" name="email" type="email" autoComplete="email" placeholder="e.g. name@example.com" className={field} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="a-country" className={label}>Country *</label>
        <input id="a-country" name="country" type="text" autoComplete="country-name" placeholder="e.g. Pakistan, USA, UK, UAE, Canada" className={field} />
        {err("country")}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="a-age" className={label}>Student Age *</label>
          <input id="a-age" name="age" type="text" inputMode="numeric" maxLength={3} placeholder="e.g. 8" className={field} />
          {err("age")}
        </div>
        <div>
          <label htmlFor="a-course" className={label}>Course</label>
          <select id="a-course" name="course" defaultValue="" className={field}>
            <option value="">Choose a course</option>
            {courses.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="a-time" className={label}>Preferred Class Time</label>
        <input id="a-time" name="time" type="text" placeholder="e.g. weekday evenings, your local time" className={field} />
      </div>
      <div>
        <label htmlFor="a-message" className={label}>Additional Message</label>
        <textarea id="a-message" name="message" rows={3} className={field} />
      </div>
      <Honeypot />
      <Notice status={status} waHref={waHref} tone="light" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-14 w-full rounded-xl bg-emerald-deep px-8 py-4 text-lg font-bold text-ivory transition-colors hover:bg-forest disabled:opacity-60"
      >
        {status === "sending" ? "Please wait…" : "Submit Admission Form"}
      </button>
      <p className="text-center text-sm text-ink-soft">
        We use your details only to reply to your admission request. See the <Link className="underline" href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </form>
  );
}
