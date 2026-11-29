import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHeader, Section } from "@/components/Sections";
import { WhatsAppButton } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { cta, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Enquire About Online Quran Classes",
  description:
    "Contact Fatima Ul Zehra Quran Academy to enquire about online Quran classes for kids, sisters and adults in the USA. Share your preferred course and class time.",
  path: "/contact-us",
});

export default function Contact() {
  const wa = whatsappLink();
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact Us", path: "/contact-us" }]}
        eyebrow="CONTACT"
        title={site.freeTrial ? "Book a Free Trial Class" : "Enquire About Quran Classes"}
        lede="Tell us about the student and your preferred schedule. The academy will reply with course details and the next steps."
      />
      <Section id="enquiry">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr]">
          <EnquiryForm whatsappNumber={site.whatsapp} delivery={site.enquiryDelivery} />
          <aside className="space-y-6 text-ink-soft">
            <h2 className="text-2xl font-normal text-emerald-deep">Other ways to reach us</h2>
            {site.email && <p><a className="font-semibold text-emerald-deep underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
            {wa ? (
              <WhatsAppButton variant="emerald">{cta.chat}</WhatsAppButton>
            ) : (
              <p>Use the enquiry form and the academy will reply to your email or WhatsApp number.</p>
            )}
            {site.phone && <p><a className="font-semibold text-emerald-deep underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>}
            <p>Website: {site.domain}</p>
          </aside>
        </div>
      </Section>
    </>
  );
}
