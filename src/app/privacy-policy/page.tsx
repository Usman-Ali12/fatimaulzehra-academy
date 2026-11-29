import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Sections";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Fatima Ul Zehra Quran Academy collects and uses the information you share through this website.",
  path: "/privacy-policy",
});

export default function Privacy() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} title="Privacy Policy" lede={`Last updated ${site.updated}. Draft for the academy's review.`} />
      <Section>
        <div className="prose-q max-w-3xl text-ink-soft">
          <h2>What we collect</h2>
          <p>When you send an enquiry we collect the name, email address, WhatsApp number, student age, preferred course, preferred class time and any message you choose to include. If analytics is enabled, we also receive anonymous usage information about how the site is used.</p>
          <h2>How we use it</h2>
          <p>We use your details only to reply to your enquiry and to arrange classes. We do not sell your information.</p>
          <h2>Children</h2>
          <p>Enquiries about children should be sent by a parent or guardian.</p>
          <h2>Who handles your data</h2>
          <p>Enquiries are delivered to the academy by an email service provider. Analytics, when enabled, is provided by Google Analytics.</p>
          <h2>Your choices</h2>
          <p>You can ask the academy to correct or delete your enquiry details at any time by contacting us through {site.domain}.</p>
        </div>
      </Section>
    </>
  );
}
