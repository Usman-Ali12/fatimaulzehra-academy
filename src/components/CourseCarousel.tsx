"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Lattice } from "./Lattice";

export type CarouselItem = { slug: string; path: string; title: string; glyph: string; image: string | null; alt: string };

export function CourseCarousel({ items }: { items: CarouselItem[] }) {
  const track = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300;
    el.scrollBy({ left: dir * (step + 20), behavior: "smooth" });
  };
  const arrow = "grid h-11 w-11 place-items-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-forest";
  return (
    <div>
      <ul ref={track} className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scroll-padding-inline:1.25rem] sm:[scroll-padding-inline:2rem] [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden" aria-label="Quran courses">
        {items.map((c) => (
          <li key={c.slug} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31%]">
            <Link href={c.path} className="group block overflow-hidden rounded-xl border border-gold/30 bg-forest">
              <div className="relative aspect-[4/3] overflow-hidden bg-emerald-deep">
                {c.image ? (
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                ) : (
                  <>
                    <Lattice className="opacity-[0.1]" />
                    <p dir="rtl" lang="ar" aria-hidden="true" className="absolute inset-0 grid place-items-center font-arabic text-[4rem] text-gold">{c.glyph}</p>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 bg-brass px-4 py-3 text-forest">
                <span className="font-semibold">{c.title}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-brass" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 11L11 3M5 3h6v6" /></svg>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between">
        <Link href="/quran-courses" className="font-semibold text-gold underline decoration-2 underline-offset-4">View all courses</Link>
        <div className="flex gap-3">
          <button type="button" onClick={() => go(-1)} className={arrow}><span className="sr-only">Previous courses</span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg></button>
          <button type="button" onClick={() => go(1)} className={arrow}><span className="sr-only">Next courses</span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg></button>
        </div>
      </div>
    </div>
  );
}
