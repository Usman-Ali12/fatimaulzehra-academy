import type { Metadata } from "next";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { Container } from "@/components/ui";
import { feePerks, feeTables } from "@/lib/fees";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Fees for Online Quran Classes",
  description:
    "Monthly fees for one-to-one live Quran classes at Fatima Ul Zehra Quran Academy: Noorani Qaida, Nazra and Hifz plans in USD and GBP, with a free trial class and sibling discount.",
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
          <div className="space-y-16">
            {feeTables.map((table) => (
              <div key={table.id} id={table.id}>
                <h2 className="font-serif text-2xl text-forest md:text-3xl">{table.label}</h2>
                <p className="mt-1 text-sm text-ink-soft">
                  Monthly fee in {table.id === "usd" ? "US dollars (USD)" : "pounds sterling (GBP)"}. All classes are one-to-one and live.
                </p>
                <div className="mt-6 space-y-10">
                  {table.groups.map((group) => (
                    <div key={group.title}>
                      <h3 className="mb-3 text-lg font-semibold text-forest">{group.title}</h3>
                      <div className="overflow-x-auto rounded-xl border border-emerald-deep/15">
                        <table className="w-full min-w-[34rem] text-left">
                          <caption className="sr-only">
                            {group.title} monthly fees ({table.id.toUpperCase()})
                          </caption>
                          <thead className="bg-emerald-deep text-ivory">
                            <tr>
                              <th scope="col" className="px-5 py-4 font-semibold">Package plan</th>
                              <th scope="col" className="px-5 py-4 font-semibold">Classes per week</th>
                              <th scope="col" className="px-5 py-4 font-semibold">Class duration</th>
                              <th scope="col" className="px-5 py-4 font-semibold">Monthly fee</th>
                            </tr>
                          </thead>
                          <tbody>
                            {group.plans.map((plan) => (
                              <tr key={plan.name} className="border-t border-emerald-deep/10 odd:bg-[#ebe8dc]/60">
                                <th scope="row" className="px-5 py-4 font-medium text-forest">
                                  {plan.name}
                                  {plan.popular && (
                                    <span className="ml-2 inline-block rounded-full bg-brass px-2.5 py-0.5 align-middle text-[0.7rem] font-semibold uppercase tracking-wider text-forest">
                                      Most popular
                                    </span>
                                  )}
                                </th>
                                <td className="px-5 py-4 text-ink-soft">
                                  {plan.perWeek} ({plan.classes} classes)
                                </td>
                                <td className="px-5 py-4 text-ink-soft">{plan.duration}</td>
                                <td className="px-5 py-4 font-semibold text-forest">
                                  {table.symbol}
                                  {plan.price} <span className="font-normal text-ink-soft">/ month</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="font-serif text-2xl text-forest md:text-3xl">Discounts and facilities</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {feePerks.map((perk) => (
                <li key={perk.title} className="rounded-xl border border-emerald-deep/15 bg-[#ebe8dc]/60 p-5">
                  <p className="font-semibold text-forest">{perk.title}</p>
                  <p className="mt-1 text-ink-soft">{perk.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Not sure which plan suits you? <Link href="/contact-us#enquiry" className="font-semibold text-forest underline decoration-gold-dark underline-offset-4">Book a free trial class</Link>.
            </p>
          </div>
        </Container>
      </Section>
      <CtaSection />
    </>
  );
}
