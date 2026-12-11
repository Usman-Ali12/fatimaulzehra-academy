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
      <PageHeader crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} title="Privacy Policy" lede={`How ${site.shortName} Quran Academy collects, uses and protects the information you share. Last updated ${site.updated}.`} />
      <Section>
        <div className="prose-q max-w-3xl text-ink-soft">
          <h2>Who we are</h2>
          <p>{site.name} ({site.domain}) offers one-to-one online Quran classes. The academy is founded and headed by {site.contactName}. You can reach us at {site.email} or on WhatsApp at {site.phone}.</p>
          <h2>What we collect</h2>
          <p>When you use the admission form, the welcome pop-up, the home-page form or the contact form, we collect the details you type in: name, parent or guardian name, phone or WhatsApp number, email address, country, student age, preferred course and class time, and any message you choose to add. Like most websites, our servers and analytics tools also receive technical information such as your browser, device type and approximate location (from your IP address).</p>
          <h2>How we use it</h2>
          <p>We use your details only to reply to your enquiry, confirm your free trial class and arrange lessons. We do not sell your information and we do not share it with other academies or advertisers for their own use.</p>
          <h2>WhatsApp</h2>
          <p>Some forms open WhatsApp with your details pre-filled so you can send them to the academy. Once you press Send, WhatsApp&rsquo;s own privacy policy applies to that message.</p>
          <h2>Cookies, analytics and advertising</h2>
          <p>We may use Google Analytics to understand how the website is used, and the Meta (Facebook) Pixel to measure and improve our advertising. These tools may set cookies and receive information about your visit and about form submissions (for example, that a form was completed, not what you typed). You can block cookies in your browser settings or use your advertising preferences in Facebook and Google to opt out of personalized ads.</p>
          <h2>Children</h2>
          <p>Admission requests for children should be completed by a parent or guardian. We only use a child&rsquo;s details to arrange their classes.</p>
          <h2>How long we keep it and how we protect it</h2>
          <p>We keep enquiry details only as long as needed to respond and run classes. The website uses HTTPS, and form submissions are limited and checked to reduce spam and misuse.</p>
          <h2>Who handles your data</h2>
          <p>Form details are delivered to the academy by an email service provider, or sent by you through WhatsApp. Analytics and advertising measurement are provided by Google and Meta.</p>
          <h2>Your choices</h2>
          <p>You can ask the academy to access, correct or delete your details at any time by writing to {site.email} or messaging us on WhatsApp.</p>
          <h2>Changes to this policy</h2>
          <p>We may update this policy and will change the date below when we do. Last updated {site.updated}.</p>
        </div>
      </Section>
    </>
  );
}
