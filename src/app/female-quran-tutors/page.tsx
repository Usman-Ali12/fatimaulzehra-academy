import type { Metadata } from "next";
import { Mark } from "@/components/Mark";
import { CtaSection, FaqList, Heading, PageHeader, Section } from "@/components/Sections";
import { courses } from "@/lib/courses";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Female Quran Teacher Online for Sisters",
  description:
    "Looking for a female Quran teacher online? Fatima Ul Zehra Quran Academy is female-led and offers one-to-one Quran lessons for sisters, girls and families in the USA.",
  path: "/female-quran-tutors",
});

export default function Tutors() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Female Quran Tutors", path: "/female-quran-tutors" }]}
        eyebrow="FEMALE QURAN LEARNING"
        title="Female Quran Tutors for Sisters and Families"
        lede="A welcoming option for sisters and families who prefer to learn the Quran in a female-led environment, online and from home."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 text-lg text-ink-soft">
            <h2 className="text-3xl font-normal text-emerald-deep">A comfortable way to learn</h2>
            <p>Many sisters and families prefer female instruction, especially for girls and for women beginning Quran study later in life. The academy is female-led and offers a supportive, comfortable learning arrangement.</p>
            <p>Lessons are one-to-one and online, so students learn privately at home without traveling.</p>
            <p>Tutor availability depends on the course and your schedule. Mention your preference when you enquire and the academy will confirm the arrangements with you directly.</p>
          </div>
          <div>
            <h2 className="mb-6 text-3xl font-normal text-emerald-deep">Courses available</h2>
            <ul className="space-y-3">
              {courses.map((c) => (
                <li key={c.slug} className="flex gap-3">
                  <Mark className="mt-2 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                  <Link href={c.path} className="font-semibold text-emerald-deep underline decoration-gold decoration-2 underline-offset-4">{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <Heading eyebrow="COMMON QUESTIONS">About <em className="text-gold-dark">female tutors</em></Heading>
        <FaqList items={faqs.filter((f) => /female|one-to-one lessons|adults learn/.test(f.q))} />
      </Section>
      <CtaSection />
    </>
  );
}
