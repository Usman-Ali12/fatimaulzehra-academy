import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { cardPhoto } from "@/lib/cardPhotos";
import { getParas } from "@/lib/paras";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Quran with Urdu Translation, Para by Para (PDF)",
  description:
    "Read the Holy Quran with word-by-word Urdu translation, para by para, as free PDFs from Fatima Ul Zehra Quran Academy. Understand what you recite.",
  path: "/quran-translation",
});

export default function QuranTranslation() {
  const paras = getParas("translation");
  const ready = paras.filter((p) => p.pdf).length;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Quran Learning", path: "/quran-learning" }, { name: "Quran Translation", path: "/quran-translation" }]}
        eyebrow="UNDERSTAND THE QURAN"
        title="Quran with Urdu Translation, Para by Para"
        lede="Each page has the Arabic text with an Urdu translation under every word, so you can follow the meaning as you read. Each para opens as a PDF."
        glyph="ٱقْرَأْ"
      />
      <Section>
        {ready === 0 && (
          <p className="mb-10 rounded-xl border border-gold-dark/40 bg-[#f3edd9] p-5 text-forest">
            The translation PDFs are being added. They will appear here shortly.
          </p>
        )}
        <h2 className="sr-only">The 30 paras of the Quran with Urdu translation</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paras.map((p) => (
            <li key={p.n} className="overflow-hidden rounded-xl bg-[#ebe8dc]">
              <div className="p-3.5">
                <div className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-lg bg-emerald-deep">
                  <Image src={cardPhoto(p.n).src} alt="" fill sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-forest/65" aria-hidden="true" />
                  <div className="relative text-center" aria-hidden="true">
                    <p className="font-serif text-6xl leading-none text-gold">{p.n}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-ivory/70">Para</p>
                  </div>
                </div>
              </div>
              <div className="px-5 pb-6 pt-1 text-center">
                <h3 className="text-2xl font-semibold uppercase tracking-wide text-forest" style={{ fontFamily: "var(--font-body)" }}>
                  Para {p.n}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">{p.name}</p>
                {p.pdf ? (
                  <a
                    href={p.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center rounded-md bg-brass px-5 font-semibold text-forest transition-colors hover:bg-[#d3b46f]"
                  >
                    Read With Translation<span className="sr-only"> Para {p.n} (PDF, opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="mt-5 inline-flex min-h-11 items-center rounded-md bg-forest/10 px-5 font-semibold text-ink-soft">
                    Coming soon<span className="sr-only"> for Para {p.n}</span>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CtaSection title="Learn to Read with a Teacher" text="Reading alone is a good start. A live one-to-one teacher listens, corrects your pronunciation and builds your confidence lesson by lesson." />
    </>
  );
}
