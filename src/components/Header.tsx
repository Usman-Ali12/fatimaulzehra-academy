"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "./Mark";
import { Button } from "./ui";
import { cta, nav, site, whatsappLink } from "@/lib/site";
import { courses } from "@/lib/courses";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-deep/10 bg-ivory/95 backdrop-blur">
      <a href="#main" className="skip">Skip to content</a>
      <div className="hidden bg-forest text-[0.82rem] text-ivory/85 md:block">
        <div className="mx-auto flex h-9 w-full max-w-[76rem] items-center justify-between gap-6 px-5 sm:px-8">
          <div className="flex items-center gap-5">
            {site.phone && (
              <a className="hover:text-gold" href={`tel:${site.phone.replace(/\s/g, "")}`}>Call {site.phone}</a>
            )}
            {site.email && <a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a>}
          </div>
          <div className="flex items-center gap-5">
            {whatsappLink() && (
              <a className="hover:text-gold" href={whatsappLink()!} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            )}
            <Link href="/contact-us#enquiry" className="font-semibold text-gold hover:text-ivory">{cta.trial}</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[76rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark className="h-8 w-8 shrink-0 text-emerald-deep" />
          <span className="whitespace-nowrap font-serif text-[1.1rem] font-medium leading-[1.05] text-emerald-deep">
            Fatima Ul Zehra
            <span className="block text-[0.72rem] font-sans font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Quran Academy
            </span>
          </span>
          <span className="sr-only">{site.name} home</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => {
            const link = (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`text-[0.92rem] font-medium transition-colors hover:text-emerald-deep ${
                  pathname === n.href ? "text-emerald-deep underline decoration-gold decoration-2 underline-offset-[10px]" : "text-ink-soft"
                }`}
              >
                {n.label}
              </Link>
            );
            if (n.href !== "/quran-courses") return link;
            return (
              <div key={n.href} className="group relative">
                {link}
                <ul className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <li className="overflow-hidden rounded-xl border border-emerald-deep/10 bg-ivory py-2 shadow-lg">
                    <ul>
                      {courses.map((c) => (
                        <li key={c.slug}>
                          <Link href={c.path} className="block px-5 py-2 text-[0.92rem] text-ink-soft hover:bg-[#ebe8dc] hover:text-emerald-deep">
                            {c.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/contact-us#enquiry" variant="emerald" className="max-md:!hidden !min-h-11 !px-5">
            {cta.trial}
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-emerald-deep/25 text-emerald-deep lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[4.5rem] z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto bg-forest px-5 pb-10 pt-6 text-ivory lg:hidden">
          <nav aria-label="Mobile">
            <ul>
              {nav.map((n) => (
                <li key={n.href} className="border-b border-gold/20">
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === n.href ? "page" : undefined}
                    className="block py-4 font-serif text-[1.7rem] leading-tight"
                  >
                    {n.label}
                  </Link>
                  {n.href === "/quran-courses" && (
                    <ul className="mb-3 space-y-1 pl-4">
                      {courses.map((c) => (
                        <li key={c.slug}>
                          <Link href={c.path} onClick={() => setOpen(false)} className="block py-1.5 text-ivory/75">
                            {c.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <Button href="/contact-us#enquiry" variant="lime" className="mt-8 w-full" onClick={() => setOpen(false)}>
            {cta.trial}
          </Button>
        </div>
      )}
    </header>
  );
}
