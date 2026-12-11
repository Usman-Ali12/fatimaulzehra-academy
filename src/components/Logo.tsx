import { useId } from "react";

/** Academy emblem: crescent over an open Quran. Gold on any dark background. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc93" />
          <stop offset="1" stopColor="#c89a3a" />
        </linearGradient>
        <mask id={`${id}m`}>
          <rect width="64" height="64" fill="black" />
          <circle cx="30" cy="30" r="25" fill="white" />
          <circle cx="40" cy="27" r="21" fill="black" />
        </mask>
      </defs>
      <rect x="1.5" y="1.5" width="61" height="61" rx="30.5" fill="none" stroke={`url(#${id}g)`} strokeWidth="1.5" opacity=".55" />
      <rect width="64" height="64" fill={`url(#${id}g)`} mask={`url(#${id}m)`} />
      <path d="M32 18l1.6 3.8 4.1.4-3.1 2.7.9 4-3.5-2.1-3.5 2.1.9-4-3.1-2.7 4.1-.4z" fill={`url(#${id}g)`} transform="translate(9 -1) scale(.8)" />
      <path d="M13 41c6-3.2 12-3.2 19 .8 7-4 13-4 19-.8v13c-6-3-12-3-19 1-7-4-13-4-19-1z" fill={`url(#${id}g)`} />
      <path d="M32 42v13" stroke="#06301f" strokeWidth="1.6" />
      <path d="M17 45.5c4-1.5 8-1.3 12 .7M17 49.5c4-1.5 8-1.3 12 .7M47 45.5c-4-1.5-8-1.3-12 .7M47 49.5c-4-1.5-8-1.3-12 .7" stroke="#06301f" strokeWidth="1" fill="none" opacity=".55" />
    </svg>
  );
}

/** Mark plus the academy name. */
export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className={compact ? "h-9 w-9 shrink-0" : "h-12 w-12 shrink-0"} />
      <span className="whitespace-nowrap font-serif font-semibold uppercase leading-[1.05] tracking-wide text-gold">
        <span className={`block ${compact ? "text-[0.98rem]" : "text-[1.2rem]"}`}>Fatima Ul Zahra</span>
        <span className={`block ${compact ? "text-[0.8rem]" : "text-[0.95rem]"} text-ivory/90`}>Quran Academy</span>
      </span>
    </span>
  );
}
