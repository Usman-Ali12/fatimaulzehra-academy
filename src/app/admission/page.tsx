import type { Metadata } from "next";
import { AdmissionForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/Sections";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Student Admission Form",
  description:
    "Apply for admission at Fatima Ul Zehra Quran Academy. Fill in the student admission form and we will contact you on WhatsApp to confirm your free trial class.",
  path: "/admission",
});

export default function Admission() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Admission", path: "/admission" }]}
        eyebrow="ADMISSION"
        title="Student Admission Form"
        lede={`Submit the details below. You will be connected on WhatsApp with ${site.contactName} to confirm your free trial class time.`}
      />
      <section className="bg-ivory py-14 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl rounded-2xl border-2 border-gold/60 bg-[#fffdf6] p-6 shadow-[0_24px_50px_-30px_rgba(6,48,31,0.5)] sm:p-10">
            <p className="mx-auto mb-8 w-fit rounded-full bg-emerald-deep px-5 py-2 text-sm font-semibold text-ivory">
              Free trial class &middot; No payment needed to apply
            </p>
            <AdmissionForm />
          </div>
        </Container>
      </section>
    </>
  );
}
