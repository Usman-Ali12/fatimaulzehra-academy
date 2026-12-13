import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { cardPhoto } from "@/lib/cardPhotos";
import { getParas } from "@/lib/paras";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Read the Quran Online by Para (Juz) in PDF",
  description:
    "Read the Holy Quran online, para by para (juz 1 to 30), with a PDF for each para. Free reading practice from Fatima Ul Zehra Quran Academy.",
  path: "/quran-learning",
});

const books = [
  { title: "Noorani Qaida", text: "The first book for every beginner: Arabic letters, joining and short vowels, step by step.", href: "/quran/noorani-qaida.pdf" },
  { title: "Madani Qaida", text: "A complete primary Qaida for reciting the Holy Quran from the correct origins (makharij), with lessons and practice.", href: "/quran/madani-qaida.pdf" },
  { title: "Madani Taleem", text: "Madani Nisab for Madani Qaida: a 51-page Urdu book of basic Islamic knowledge, beliefs, duas and manners for children.", href: "/quran/madani-taleem.pdf" },
  { title: "Quran with Urdu Translation", text: "Word-by-word Urdu translation under the Arabic text, para by para, so you understand what you recite.", href: "/quran-translation" },
  { title: "99 Names of Allah", text: "Arabic, transliteration and meaning in English and Urdu, with a PDF to download.", href: "/99-names-of-allah" },
  { title: "6 Kalma", text: "The six Kalimas with Arabic text, for children to read and memorise.", href: "/quran/six-kalimas.pdf" },
  { title: "Masnoon Duas", text: "Everyday duas from the Sunnah, one card at a time.", href: "/quran/masnoon-duas.pdf" },
  { title: "Namaz Guide", text: "Colour-coded rakat guide and 16 pictures that show each posture of the prayer.", href: "/namaz" },
];

export default function QuranLearning() {
  const paras = getParas();
  const ready = paras.filter((p) => p.pdf).length;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Quran Learning", path: "/quran-learning" }]}
        eyebrow="READ THE QURAN"
        title="Quran Learning, Para by Para"
        lede="Open any para to read it online, or practice between your lessons. Each para opens as a PDF."
        glyph="ٱقْرَأْ"
      />
      <Section>
        {ready === 0 && (
          <p className="mb-10 rounded-xl border border-gold-dark/40 bg-[#f3edd9] p-5 text-forest">
            The para PDFs are being added. They will appear here shortly.
          </p>
        )}
        <h2 className="sr-only">The 30 paras of the Quran</h2>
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
                    Click Here To Read!<span className="sr-only"> Para {p.n} (PDF, opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="mt-5 inline-flex min-h-11 items-center rounded-md bg-forest/10 px-5 font-semibold text-ink-soft">
                    PDF coming soon<span className="sr-only"> for Para {p.n}</span>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <h2 className="font-serif text-2xl text-forest md:text-3xl">More books to read and learn</h2>
        <p className="mt-1 text-sm text-ink-soft">Start with the Qaida, then move on to the paras above.</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((b, i) => (
            <li key={b.title} className="overflow-hidden rounded-xl border border-emerald-deep/15 bg-[#fdfcf8]">
              <div className="relative aspect-[16/9] bg-emerald-deep">
                <Image src={cardPhoto(i).src} alt={cardPhoto(i).alt} fill sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/85 to-forest/20" aria-hidden="true" />
                <p className="absolute inset-x-0 bottom-3 px-5 font-serif text-2xl text-white">{b.title}</p>
              </div>
              <div className="p-5">
                <p className="text-ink-soft">{b.text}</p>
                {b.href.endsWith(".pdf") ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-md bg-brass px-5 font-semibold text-forest hover:bg-[#d3b46f]">
                    Open the PDF<span className="sr-only"> for {b.title} (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={b.href} className="mt-4 inline-flex min-h-11 items-center rounded-md bg-brass px-5 font-semibold text-forest hover:bg-[#d3b46f]">
                    Read online<span className="sr-only">: {b.title}</span>
                  </Link>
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
