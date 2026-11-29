import type { Metadata } from "next";
import { CtaSection, FaqList, Heading, PageHeader, Section, Steps, howSteps } from "@/components/Sections";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How Online Quran Classes Work",
  description:
    "See how online Quran classes work at Fatima Ul Zehra Quran Academy: choose a course, contact the academy, meet your teacher and begin personalized one-to-one lessons.",
  path: "/how-it-works",
});

export default function How() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "How It Works", path: "/how-it-works" }]}
        eyebrow="HOW IT WORKS"
        title="Start Your Quran Learning Journey in Four Simple Steps"
        lede="From your first enquiry to your first lesson, here is what to expect."
      />
      <Section>
        <h2 className="sr-only">The four steps</h2>
        <Steps items={howSteps} />
      </Section>
      <Section tone="white">
        <Heading eyebrow="WHAT YOU NEED">Everything you need <em className="text-gold-dark">to join</em></Heading>
        <FaqList items={faqs.filter((f) => /work|equipment|schedule/.test(f.q))} />
      </Section>
      <CtaSection />
    </>
  );
}
