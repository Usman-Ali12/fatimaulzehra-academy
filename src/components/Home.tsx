import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Lattice } from "./Lattice";
import { Mark } from "./Mark";
import { findImage } from "@/lib/images";

/** Torn-paper edge. Colour comes from `text-*` (the colour of the section below). */
function tearPath() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const pts: string[] = ["M0 40"];
  for (let x = 0; x <= 1440; x += 24) pts.push(`L${x} ${(14 + rnd() * 22).toFixed(1)}`);
  pts.push("L1440 40 Z");
  return pts.join(" ");
}
const TEAR = tearPath();

export function Tear({ className = "", top = false }: { className?: string; top?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute inset-x-0 z-10 h-6 w-full md:h-9 ${top ? "top-0 rotate-180" : "bottom-[-1px]"} ${className}`}
    >
      <path d={TEAR} fill="currentColor" />
    </svg>
  );
}

/** Row of pointed arches, drawn as an architectural backdrop. */
export function Arcade({ className = "" }: { className?: string }) {
  const arches = Array.from({ length: 6 }, (_, i) => i * 240);
  return (
    <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <g fill="none" stroke="#0b4a2f" strokeWidth="1.5">
        {arches.map((x) => (
          <g key={x}>
            <path d={`M${x + 8} 360V170C${x + 8} 90 ${x + 98} 46 ${x + 120} 0C${x + 142} 46 ${x + 232} 90 ${x + 232} 170V360`} />
            <path d={`M${x + 30} 360V176C${x + 30} 110 ${x + 104} 72 ${x + 120} 30C${x + 136} 72 ${x + 210} 110 ${x + 210} 176V360`} opacity=".55" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Photo from /public/images when present, otherwise a quiet pattern panel. */
export function Photo({
  name, alt, sizes, className = "", position = "50% 50%", children,
}: {
  name: string; alt: string; sizes: string; className?: string; position?: string; children?: ReactNode;
}) {
  const src = findImage(name);
  return (
    <div className={`relative overflow-hidden bg-emerald-deep ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      ) : (
        <>
          <Lattice className="opacity-[0.1]" />
          <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <Mark className="h-20 w-20 text-gold/80" />
          </div>
        </>
      )}
      {children}
    </div>
  );
}

export function GoldRows({ rows }: { rows: { label: string; text: string }[] }) {
  return (
    <dl className="divide-y divide-gold/25 border-y border-gold/25">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6">
          <dt className="font-semibold text-gold">{r.label}</dt>
          <dd className="text-ivory/80">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ArrowRows({ rows }: { rows: { title: string; text: string; href?: string }[] }) {
  return (
    <ul className="divide-y divide-emerald-deep/15 border-y border-emerald-deep/15">
      {rows.map((r) => {
        const body = (
          <div className="flex items-start justify-between gap-6 py-5">
            <div>
              <h3 className="text-[1.35rem] font-normal leading-snug text-emerald-deep">{r.title}</h3>
              <p className="mt-1 max-w-xl text-[0.98rem] text-ink-soft">{r.text}</p>
            </div>
            <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brass/70 text-brass" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 11L11 3M5 3h6v6" /></svg>
            </span>
          </div>
        );
        return <li key={r.title}>{r.href ? <Link href={r.href} className="block hover:bg-emerald-deep/[0.03]">{body}</Link> : body}</li>;
      })}
    </ul>
  );
}

export const delay = (n: number) => ({ "--d": n }) as CSSProperties;
