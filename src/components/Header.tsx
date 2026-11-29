"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "./Mark";
import { Button } from "./ui";
import { cta, nav, site } from "@/lib/site";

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
          {nav.map((n) => (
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
          ))}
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
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-forest px-5 pb-10 pt-6 text-ivory lg:hidden">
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
