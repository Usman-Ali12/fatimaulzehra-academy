import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/site";

type Variant = "lime" | "emerald" | "outline" | "outlineLight";

const base =
  "inline-flex min-h-12 items-center whitespace-nowrap justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold leading-none transition-colors duration-200";
const variants: Record<Variant, string> = {
  lime: "bg-brass text-forest hover:bg-[#d3b46f]",
  emerald: "bg-emerald-deep text-ivory hover:bg-forest",
  outline: "border border-emerald-deep/40 text-emerald-deep hover:bg-emerald-deep hover:text-ivory",
  outlineLight: "border border-gold/60 text-ivory hover:bg-ivory/10",
};

export function Button({
  href,
  variant = "emerald",
  children,
  className = "",
  onClick,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

/** Renders nothing until the academy's verified WhatsApp number is entered in site.ts. */
export function WhatsAppButton({
  variant = "outline",
  children,
  className = "",
  text,
}: {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  text?: string;
}) {
  const href = whatsappLink(text);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-5 text-[0.78rem] font-semibold uppercase tracking-[0.22em] ${dark ? "text-gold" : "text-gold-dark"}`}>
      {children}
    </p>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[76rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}
