"use client";

import { useEffect, useState } from "react";
import { Mark } from "./Mark";

const MIN_VISIBLE_MS = 1200; // shortest time the loader stays up, so it never flashes
const FADE_MS = 600;
const ROTATE_MS = 1700;

// Short, well-known phrases. The first is always Bismillah.
const PHRASES = [
  { ar: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", en: "In the name of Allah, the Most Gracious, the Most Merciful" },
  { ar: "وَقُل رَّبِّ زِدْنِي عِلْمًا", en: "My Lord, increase me in knowledge (Quran 20:114)" },
  { ar: "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِي خَلَقَ", en: "Recite in the name of your Lord who created (Quran 96:1)" },
  { ar: "سُبْحَانَ ٱللَّهِ", en: "Glory be to Allah" },
  { ar: "ٱلْحَمْدُ لِلَّهِ", en: "All praise is for Allah" },
  { ar: "ٱللَّهُ أَكْبَرُ", en: "Allah is the Greatest" },
];

/** Branded page loader: the star mark over a blurred, dimmed copy of the page. */
export function Loader() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % PHRASES.length), ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const started = performance.now();
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - started));
      t1 = setTimeout(() => {
        setPhase("fade");
        t2 = setTimeout(() => setPhase("gone"), FADE_MS);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`loader fixed inset-0 z-[100] grid place-items-center bg-forest/90 backdrop-blur-xl transition-opacity ease-out ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div className="mb-24 grid h-24 w-24 place-items-center rounded-2xl bg-emerald-deep/80 ring-1 ring-gold/40">
        <Mark className="loader-star h-14 w-14 text-gold" />
      </div>
      <div key={i} className="loader-phrase absolute inset-x-0 bottom-[18%] px-6 text-center">
        <p dir="rtl" lang="ar" className="font-arabic text-[clamp(1.8rem,5vw,2.8rem)] leading-[1.8] text-gold">{PHRASES[i].ar}</p>
        <p className="mt-6 text-sm text-ivory/85">{PHRASES[i].en}</p>
      </div>
    </div>
  );
}
