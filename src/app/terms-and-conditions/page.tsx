import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Sections";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms for using the Fatima Ul Zehra Quran Academy website and enquiring about classes.",
  path: "/terms-and-conditions",
});

export default function Terms() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Terms and Conditions", path: "/terms-and-conditions" }]} title="Terms and Conditions" lede={`The terms for using this website and enquiring about classes. Last updated ${site.updated}.`} />
      <Section>
        <div className="prose-q max-w-3xl text-ink-soft">
          <h2>Using this website</h2>
          <p>This website provides information about the online Quran classes offered by {site.name}. Content is for general information and may change.</p>
          <h2>Enquiries</h2>
          <p>Sending an enquiry does not create an enrollment. Schedules, availability, class arrangements and any fees are confirmed directly by the academy.</p>
          <h2>Classes</h2>
          <p>Terms for classes, such as scheduling, rescheduling and payment, are agreed with the academy when a student enrolls.</p>
          <h2>Copyright and content protection</h2>
          <p>All content on this website, including the text, design, logo, course material, Quran learning pages and downloadable PDFs, belongs to {site.name} or is used with permission. You may not copy, reproduce, scrape, republish, sell or build another website or product from it without our written permission. Unauthorized copying may result in a takedown request and legal action.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent through {site.domain}.</p>
        </div>
      </Section>
    </>
  );
}
