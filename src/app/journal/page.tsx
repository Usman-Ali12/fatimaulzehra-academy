import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/Sections";
import { formatDate, getPosts } from "@/lib/journal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Journal: Guides to Learning the Quran",
  description:
    "Practical guides for families learning the Quran online: starting Qaida, learning Tajweed, and keeping a Hifz routine at home.",
  path: "/journal",
});

export default function Journal() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Journal", path: "/journal" }]} title="Journal" lede="Practical guides for families and students learning the Quran." />
      <Section>
        <ul className="divide-y divide-emerald-deep/15 border-y border-emerald-deep/15">
          {getPosts().map((p) => (
            <li key={p.slug} className="py-8">
              <p className="text-sm text-gold-dark">{formatDate(p.date)} &middot; {p.minutes} min read</p>
              <h2 className="mt-2 text-3xl font-normal text-emerald-deep">
                <Link href={`/journal/${p.slug}`} className="hover:underline">{p.title}</Link>
              </h2>
              <p className="mt-2 max-w-2xl text-ink-soft">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
