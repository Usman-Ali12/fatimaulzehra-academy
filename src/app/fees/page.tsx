import type { Metadata } from "next";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { Container } from "@/components/ui";
import { courses } from "@/lib/courses";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Fees for Online Quran Classes",
  description:
    "How fees work at Fatima Ul Zehra Quran Academy. Ask for current fees for Noorani Qaida, Nazra, Tajweed, Hifz and classes for kids, adults and sisters.",
  path: "/fees",
});

export default function Fees() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fees", path: "/fees" }]}
        eyebrow="FEES"
        title="Fees for Online Quran Classes"
        lede="Fees depend on the course and the weekly schedule. Send an enquiry and the academy will share its current fees before you commit to anything."
      />
      <Section>
        <Container>
          {/* CONFIRM: replace with the academy's real fee table once supplied. No figures are shown until then. */}
          <div className="overflow-x-auto rounded-xl border border-emerald-deep/15">
            <table className="w-full min-w-[32rem] text-left">
              <caption className="sr-only">Courses and how to get their fees</caption>
              <thead className="bg-emerald-deep text-ivory">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Course</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Fee</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.slug} className="border-t border-emerald-deep/10 odd:bg-[#ebe8dc]/60">
                    <th scope="row" className="px-5 py-4 font-medium text-forest">
                      <Link href={c.path} className="hover:underline">{c.title}</Link>
                    </th>
                    <td className="px-5 py-4 text-ink-soft">{c.level}</td>
                    <td className="px-5 py-4 text-forest">
                      <Link href="/contact-us#enquiry" className="font-semibold underline decoration-gold-dark underline-offset-4">
                        Ask for current fees
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>
      <CtaSection />
    </>
  );
}
