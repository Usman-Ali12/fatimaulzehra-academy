import type { Metadata } from "next";
import { CourseGrid, CtaSection, FaqList, Heading, PageHeader, Section } from "@/components/Sections";
import { courses } from "@/lib/courses";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Online Quran Courses: Qaida, Tajweed, Hifz",
  description:
    "Explore online Quran courses for kids, sisters and adults in the USA: Noorani Qaida, Nazra reading, Tajweed and Hifz, taught one-to-one with a live teacher.",
  path: "/quran-courses",
});

export default function Courses() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Quran Courses", path: "/quran-courses" }]}
        eyebrow="OUR PROGRAMS"
        title="Online Quran Courses for Every Stage"
        lede="Begin with the Arabic letters, read the Quran fluently, learn Tajweed or memorize. Every course is taught one-to-one and adapted to the student."
      />
      <Section>
        <h2 className="sr-only">All Quran courses</h2>
        <CourseGrid list={courses} />
        <p className="mt-12 max-w-2xl text-ink-soft">
          Not sure where to start? Most beginners start with Noorani Qaida, then move to Quran reading, Tajweed and, if they wish, memorization. Tell the academy your level when you enquire and they will suggest a starting point.
        </p>
      </Section>
      <Section tone="white">
        <Heading eyebrow="COMMON QUESTIONS">Before you <em className="text-gold-dark">choose</em></Heading>
        <FaqList items={faqs.slice(0, 7).filter((_, i) => [2, 6, 4].includes(i))} />
      </Section>
      <CtaSection />
    </>
  );
}
