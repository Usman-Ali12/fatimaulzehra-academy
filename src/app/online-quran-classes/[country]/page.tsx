import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CtaSection, FaqList, Heading, PageHeader, Section } from "@/components/Sections";
import { Container } from "@/components/ui";
import { countries, countryBySlug, feesFor, localLabel, priceNumber, toPkt } from "@/lib/countries";
import { courses } from "@/lib/courses";
import { feeColumns } from "@/lib/fees";
import type { Faq } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = countryBySlug((await params).country);
  if (!c) return {};
  const f = feesFor(c);
  return pageMetadata({
    title: `Online Quran Classes ${c.short}: One-to-One with a Female Teacher`,
    description: f
      ? `Live one-to-one Quran classes for students in ${c.name}. Noorani Qaida, Nazra, Tajweed and Hifz from ${f.fees[0]}/month, with a free trial class.`
      : `Live one-to-one Quran classes for students in ${c.name}. Noorani Qaida, Nazra, Tajweed and Hifz with a female teacher and a free trial class.`,
    path: `/online-quran-classes/${c.slug}`,
  });
}

export default async function CountryPage({ params }: Props) {
  const c = countryBySlug((await params).country);
  if (!c) notFound();
  const f = feesFor(c);
  const path = `/online-quran-classes/${c.slug}`;
  const hours = c.hours;

  const faqs: Faq[] = [
    {
      q: `What time are online Quran classes for students in ${c.name}?`,
      a: `We agree a fixed weekly time in your own local time. Classes are 30 minutes, live and one-to-one. ${c.dst ? "Pakistan does not change its clocks, so when your clocks change the class time in Pakistan shifts by an hour and we confirm it with you so nobody is confused." : "Neither side changes its clocks, so the time you agree stays the same all year."}`,
    },
    {
      q: `How much do online Quran classes cost in ${c.name}?`,
      a: f
        ? `Fees are monthly: ${f.fees[0]} for 3 classes a week, ${f.fees[1]} for 5 classes a week and ${f.fees[2]} for 6 classes a week (${f.currency}). There are no long-term contracts, and there is a free trial class before you decide.`
        : `Fees are monthly, with no long-term contract and a free trial class first. Message the academy on WhatsApp for the current fee in your currency; the fee table for other countries is on the Fees page.`,
    },
    {
      q: "Is the teacher female, and can my daughter or I learn with her?",
      a: `Yes. The academy is founded and led by ${site.contactName}, a female Quran instructor. Girls, sisters and women can learn in a comfortable, private one-to-one setting.`,
    },
    {
      q: "Can complete beginners join?",
      a: "Yes. Students who cannot read Arabic yet begin with Noorani Qaida, which teaches the letters and sounds step by step. Others join at Nazra, Tajweed or Hifz depending on their level.",
    },
  ];

  const prices = f ? f.fees.map(priceNumber) : [];
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Online Quran classes in ${c.name}`,
    serviceType: "Online Quran tutoring",
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: { "@type": "Country", name: c.name },
    url: absoluteUrl(path),
    ...(f
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: f.currency,
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: prices.length,
          },
        }
      : {}),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: `Online Quran Classes ${c.short}`, path },
          ]),
          faqSchema(faqs),
          service,
        ]}
      />
      <PageHeader
        crumbs={[{ name: `Online Quran Classes ${c.short}`, path }]}
        eyebrow={c.name.toUpperCase()}
        title={`Online Quran Classes in ${c.name}`}
        lede={c.intro}
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 text-lg text-ink-soft">
              <h2 className="text-3xl font-normal text-emerald-deep">Learning from {c.name}</h2>
              <p>{c.angle}</p>
              <p>
                Every lesson is live, one-to-one and 30 minutes long, taught by {site.contactName} and the academy team in English and Urdu. Students read aloud and the teacher corrects pronunciation, Makharij and Tajweed on the spot, then sets practice for the week.
              </p>
            </div>
            <div>
              {f ? (
                <>
                  <h2 className="mb-4 text-3xl font-normal text-emerald-deep">Monthly fees ({f.currency})</h2>
                  <div className="overflow-hidden rounded-xl border border-emerald-deep/20">
                    <table className="w-full text-left">
                      <caption className="sr-only">Monthly fees in {f.currency} for students in {c.name}</caption>
                      <tbody>
                        {feeColumns.map((col, i) => (
                          <tr key={col} className="border-b border-emerald-deep/10 last:border-0 odd:bg-[#e9efe6]/60">
                            <th scope="row" className="px-5 py-4 font-semibold text-forest">{col}</th>
                            <td className="px-5 py-4 text-right text-lg font-bold text-forest">{f.fees[i]}<span className="text-sm font-semibold opacity-70">/mo</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-sm text-ink-soft">Free trial class first. No long-term contract. <Link href="/fees" className="underline">See fees for every country</Link>.</p>
                </>
              ) : (
                <>
                  <h2 className="mb-4 text-3xl font-normal text-emerald-deep">Fees</h2>
                  <p className="text-lg text-ink-soft">Fees are monthly with a free trial class first and no long-term contract. Message us on WhatsApp for the fee in your currency, or see the <Link href="/fees" className="underline">fees for other countries</Link>.</p>
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <Heading eyebrow="CLASS TIMES">What your time looks like in <em className="text-gold-dark">Pakistan</em></Heading>
          <p className="mb-6 max-w-2xl text-lg text-ink-soft">
            The academy teaches from Pakistan (PKT, UTC+5). Here is how typical class slots in {c.name} convert. Tell us what suits you and we will confirm the time.
          </p>
          <div className="overflow-x-auto rounded-xl border border-emerald-deep/20">
            <table className="w-full min-w-[28rem] text-left">
              <caption className="sr-only">Local class times in {c.name} converted to Pakistan time</caption>
              <thead className="bg-emerald-deep text-gold">
                <tr>
                  <th scope="col" className="px-5 py-3">City</th>
                  {hours.map((h) => (
                    <th key={h} scope="col" className="px-5 py-3">{localLabel(h)} local</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.zones.map((z) => (
                  <tr key={z.label} className="border-t border-emerald-deep/10">
                    <th scope="row" className="px-5 py-3 font-semibold text-forest">{z.label}</th>
                    {hours.map((h) => (
                      <td key={h} className="px-5 py-3 text-ink-soft">{toPkt(h, z.utc)} PKT</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.dst && <p className="mt-3 text-sm text-ink-soft">Times shown use standard time. When daylight saving applies, the gap to Pakistan changes by one hour.</p>}
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading eyebrow="COURSES">Courses for students in <em className="text-gold-dark">{c.name}</em></Heading>
          <ul className="grid gap-4 sm:grid-cols-2">
            {courses.map((course) => (
              <li key={course.slug} className="rounded-xl border border-emerald-deep/15 bg-[#fffdf6] p-5">
                <Link href={course.path} className="text-lg font-semibold text-emerald-deep underline decoration-gold decoration-2 underline-offset-4">{course.title}</Link>
                <p className="mt-1 text-ink-soft">{course.short}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="white">
        <Heading eyebrow="COMMON QUESTIONS">Online Quran classes in <em className="text-gold-dark">{c.name}</em></Heading>
        <FaqList items={faqs} />
      </Section>

      <Section>
        <Container>
          <h2 className="font-serif text-2xl text-forest">Online Quran classes in other countries</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {countries.filter((x) => x.slug !== c.slug).map((x) => (
              <li key={x.slug}>
                <Link href={`/online-quran-classes/${x.slug}`} className="inline-block rounded-full border border-emerald-deep/25 px-4 py-2 font-semibold text-emerald-deep hover:bg-emerald-deep hover:text-ivory">
                  {x.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaSection />
    </>
  );
}
