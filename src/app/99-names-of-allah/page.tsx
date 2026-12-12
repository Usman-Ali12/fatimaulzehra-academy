import type { Metadata } from "next";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { namesOfAllah } from "@/lib/namesOfAllah";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "99 Names of Allah with Meaning in English and Urdu",
  description:
    "Read all 99 Names of Allah (Asma ul Husna) in Arabic, with transliteration and meaning in English and Urdu. Download the PDF from Fatima Ul Zehra Quran Academy.",
  path: "/99-names-of-allah",
});

export default function NamesOfAllah() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "99 Names of Allah (Asma ul Husna)",
    numberOfItems: namesOfAllah.length,
    itemListElement: namesOfAllah.map((n) => ({ "@type": "ListItem", position: n.n, name: `${n.tr}: ${n.en}` })),
  };
  return (
    <>
      <JsonLd data={list} />
      <PageHeader
        crumbs={[{ name: "Quran Learning", path: "/quran-learning" }, { name: "99 Names of Allah", path: "/99-names-of-allah" }]}
        eyebrow="ASMA UL HUSNA"
        title="99 Names of Allah, in English and Urdu"
        lede="Read each Beautiful Name in Arabic with its transliteration and meaning. Learn them one by one with your teacher."
        glyph="الأسماء الحسنى"
      />
      <Section>
        <Container>
          <div className="flex flex-wrap gap-3">
            <a href="/quran/99-names-of-allah.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md bg-brass px-5 font-semibold text-forest hover:bg-[#d3b46f]">
              Download PDF (English and Urdu)<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="/quran/99-names-of-allah-english-explained.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md border border-emerald-deep px-5 font-semibold text-emerald-deep hover:bg-emerald-deep hover:text-white">
              PDF with English explanations<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-emerald-deep/15">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">The 99 Names of Allah with transliteration, English meaning and Urdu meaning</caption>
              <thead className="bg-emerald-deep text-gold">
                <tr>
                  <th scope="col" className="w-12 px-3 py-3 text-center">#</th>
                  <th scope="col" className="px-3 py-3 text-center">Name</th>
                  <th scope="col" className="px-3 py-3">Transliteration</th>
                  <th scope="col" className="px-3 py-3">English</th>
                  <th scope="col" className="px-3 py-3 text-right">اردو</th>
                </tr>
              </thead>
              <tbody>
                {namesOfAllah.map((n) => (
                  <tr key={n.n} className="border-t border-emerald-deep/10 odd:bg-white/60 even:bg-[#ebe8dc]/60">
                    <td className="px-3 py-2 text-center font-semibold text-gold-dark">{n.n}</td>
                    <td lang="ar" dir="rtl" className="px-3 py-2 text-center font-arabic text-3xl text-forest">{n.ar}</td>
                    <td className="px-3 py-2 text-sm font-semibold text-forest">{n.tr}</td>
                    <td className="px-3 py-2 text-ink-soft">{n.en}</td>
                    <td lang="ur" dir="rtl" className="px-3 py-2 font-urdu text-lg leading-[2.2] text-forest">{n.ur}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Urdu meanings are short, simple translations for learners. Ask your teacher at {site.shortName} for the full explanation of any Name.
          </p>
        </Container>
      </Section>
      <CtaSection title="Learn the Names of Allah with a Teacher" text="A live one-to-one teacher helps your child pronounce each Name correctly and understand what it means." />
    </>
  );
}
