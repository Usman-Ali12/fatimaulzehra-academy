import type { Metadata } from "next";
import { CtaSection, Heading, PageHeader, Section } from "@/components/Sections";
import { Benefits } from "@/components/Sections";
import { FounderProfile } from "@/components/Founder";
import { JsonLd } from "@/components/JsonLd";
import { founderSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Fatima Ul Zehra Quran Academy",
  description:
    "Fatima Ul Zehra Quran Academy is a female-led online Quran academy serving Muslim families in the USA with personal, one-to-one Quran lessons for children, sisters and adults.",
  path: "/about-us",
});

export default function About() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About Us", path: "/about-us" }]}
        eyebrow="ABOUT THE ACADEMY"
        title="A Place Where Quran Learning Comes First"
        lede="Fatima Ul Zehra Quran Academy is a female-led online academy offering Quran education to families, sisters and adults across the United States."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Heading eyebrow="OUR APPROACH" className="!mb-0">
            Patient teaching, <em className="text-gold-dark">personal attention</em>
          </Heading>
          <div className="space-y-5 text-lg text-ink-soft">
            <p>Learning the Quran is a journey that looks different for every student. A child learning the letters, a mother who wants to recite correctly and a student working on memorization all need different things from a teacher.</p>
            <p>That is why lessons at Fatima Ul Zehra Quran Academy are one-to-one. The teacher listens first, understands the student&rsquo;s level and goals, and builds lessons around them.</p>
            <p>Our aim is to make Quran education accessible, meaningful and consistent for Muslim families living in the United States, from the comfort of home.</p>
          </div>
        </div>
      </Section>
      <JsonLd data={founderSchema()} />
      <FounderProfile />
      <Section tone="emerald">
        <Heading eyebrow="WHAT YOU CAN EXPECT" dark>What <em className="text-gold">guides our lessons</em></Heading>
        <Benefits
          items={[
            { title: "Patience", text: "Students move at the pace that lets them learn properly, not the pace of a calendar." },
            { title: "Personal attention", text: "One student, one teacher, so every sound is heard and corrected." },
            { title: "Consistency", text: "Planned lessons, practice between classes and regular progress reviews." },
          ]}
        />
      </Section>
      <CtaSection />
    </>
  );
}
