"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Button } from "./ui";
import { cta, nav, site } from "@/lib/site";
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
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-emerald-deep/95 text-ivory backdrop-blur">
      <a href="#main" className="skip">Skip to content</a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[76rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo compact />
          <span className="sr-only">{site.name} home</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 whitespace-nowrap xl:flex">
          {nav.map((n) => {
            const link = (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`text-[0.82rem] font-semibold uppercase tracking-wide transition-colors hover:text-gold ${
                  pathname === n.href ? "text-gold underline decoration-gold decoration-2 underline-offset-[10px]" : "text-ivory/90"
                }`}
              >
                {n.label}
              </Link>
            );
            if (n.href !== "/quran-courses") return link;
            return (
              <div key={n.href} className="group relative">
                {link}
                <ul className="invisible absolute left-1/2 top-full z-50 w-64 text-left normal-case -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <li className="overflow-hidden rounded-xl border border-gold/30 bg-forest py-2 shadow-lg">
                    <ul>
                      {courses.map((c) => (
                        <li key={c.slug}>
                          <Link href={c.path} className="block px-5 py-2 text-[0.92rem] text-ivory/90 hover:bg-white/10 hover:text-gold">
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
          <Button href="/admission" variant="lime" className="max-md:!hidden !min-h-11 !px-5">
            {cta.admission}
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold xl:hidden"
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
        <div id="mobile-menu" className="fixed inset-x-0 top-[4.5rem] z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto bg-forest px-5 pb-10 pt-6 text-ivory xl:hidden">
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
          <Button href="/admission" variant="lime" className="mt-8 w-full" onClick={() => setOpen(false)}>
            {cta.admission}
          </Button>
        </div>
      )}
    </header>
  );
}
