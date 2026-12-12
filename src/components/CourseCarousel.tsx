"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { cardPhoto } from "@/lib/cardPhotos";

export type CarouselItem = { slug: string; path: string; title: string; glyph: string; level: string; short: string; image: string | null; alt: string };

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
            <Link href={c.path} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-emerald-deep to-forest">
              {c.image ? (
                <>
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-transparent" aria-hidden="true" />
                </>
              ) : (
                <>
                  <Image src={cardPhoto(c.slug).src} alt="" fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-forest/25" aria-hidden="true" />
                  <p dir="rtl" lang="ar" aria-hidden="true" className="absolute inset-x-0 top-8 text-center font-arabic text-[4.2rem] leading-[1.5] text-gold drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">{c.glyph}</p>
                </>
              )}
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold">{c.level}</p>
                <h3 className="mt-1 font-serif text-[1.6rem] font-medium leading-tight text-white">{c.title}</h3>
                <p className="mt-2 line-clamp-3 text-[0.95rem] text-ivory/85">{c.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold text-gold">
                  Explore course
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6" /></svg>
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
