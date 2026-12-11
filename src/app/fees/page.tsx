import type { Metadata } from "next";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { Button, Container, WhatsAppButton } from "@/components/ui";
import { bestValueColumn, feeColumns, feePerks, feeRows } from "@/lib/fees";
import { pageMetadata } from "@/lib/seo";
import { cta, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Fees for Online Quran Classes",
  description:
    "Monthly fees for one-to-one live Quran classes at Fatima Ul Zehra Quran Academy: monthly fees in your currency for 3, 5 or 6 classes per week, with a free trial class and family discounts.",
  path: "/fees",
});

export default function Fees() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fees", path: "/fees" }]}
        eyebrow="FEES"
        title="Fees for Online Quran Classes"
        lede="Simple monthly plans for one-to-one live classes. No long-term contracts, and a free trial class before you decide."
      />
      <Section>
        <Container>
          <div className="overflow-x-auto rounded-2xl border border-emerald-deep/20 shadow-[0_24px_50px_-34px_rgba(6,48,31,0.6)]">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">Monthly fees by country and number of classes per week</caption>
              <thead>
                <tr className="bg-emerald-deep text-gold">
                  <th scope="col" className="px-5 py-5 text-lg font-bold">Country</th>
                  <th scope="col" className="px-5 py-5 text-lg font-bold">Currency</th>
                  {feeColumns.map((c, i) => (
                    <th key={c} scope="col" className={`px-5 py-5 text-center text-lg font-bold ${i === bestValueColumn ? "bg-forest" : ""}`}>
                      {c}
                      {i === bestValueColumn && (
                        <span className="mx-auto mt-1 block w-fit rounded-md bg-brass px-3 py-0.5 text-[0.7rem] font-extrabold uppercase tracking-wider text-forest">Best value</span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {feeRows.map((r) => (
                  <tr key={r.country} className="border-t border-emerald-deep/10 odd:bg-[#e9efe6]/60">
                    <th scope="row" className="px-5 py-4 font-semibold text-forest">{r.country}</th>
                    <td className="px-5 py-4 font-semibold text-charcoal">{r.currency}</td>
                    {r.fees.map((f, i) => (
                      <td key={i} className="px-3 py-3 text-center">
                        <span className={`inline-block min-w-[7.5rem] rounded-lg px-3 py-2 font-bold ${i === bestValueColumn ? "bg-brass text-forest" : "text-forest"}`}>
                          {f}<span className="text-[0.8rem] font-semibold opacity-75">/mo</span>
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-soft">All fees are monthly. Each class is one-to-one and live. Scroll sideways on small screens.</p>

          <div className="mt-10 rounded-2xl border-2 border-gold/70 bg-[#f7edc9] p-6 sm:p-8">
            <p className="font-serif text-2xl font-semibold text-forest sm:text-3xl">5-day classes are the most popular: best value for consistent learning.</p>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-lg text-forest">Contact us for family discounts. Special rates for siblings and multiple students.</p>
              <WhatsAppButton variant="emerald" className="shrink-0">WhatsApp: {site.phone.replace(/^\+92 /, "0").replace(/\s/g, "")}</WhatsAppButton>
            </div>
          </div>

          <h2 className="mt-16 font-serif text-2xl text-forest md:text-3xl">Discounts and facilities</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {feePerks.map((perk) => (
              <li key={perk.title} className="rounded-xl border border-emerald-deep/15 bg-[#ebe8dc]/60 p-5">
                <p className="font-semibold text-forest">{perk.title}</p>
                <p className="mt-1 text-ink-soft">{perk.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/admission" variant="lime">{cta.admission}</Button>
          </div>
        </Container>
      </Section>
      <CtaSection />
    </>
  );
}
