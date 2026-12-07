import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Mark } from "@/components/Mark";
import { CourseGrid, CtaSection, Heading, PageHeader, Section } from "@/components/Sections";
import { Button, Eyebrow, WhatsAppButton } from "@/components/ui";
import { courses, getCourse } from "@/lib/courses";
import { courseSchema, pageMetadata } from "@/lib/seo";
import { cta } from "@/lib/site";

type Props = { params: Promise<{ course: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).course);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.seoDescription, path: c.path });
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <Mark className="mt-2 h-3.5 w-3.5 shrink-0 text-gold-dark" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CoursePage({ params }: Props) {
  const c = getCourse((await params).course);
  if (!c) notFound();
  const related = c.related.map((s) => getCourse(s)).filter((x) => !!x);

  return (
    <>
      <JsonLd data={courseSchema(c)} />
      <PageHeader
        crumbs={[{ name: "Quran Courses", path: "/quran-courses" }, { name: c.title, path: c.path }]}
        eyebrow={`COURSE ${c.number} · ${c.level.toUpperCase()}`}
        title={c.h1}
        lede={c.lede}
        glyph={c.glyph}
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-normal text-emerald-deep">Who this course is for</h2>
            <div className="text-ink-soft"><List items={c.whoFor} /></div>
            <h2 className="mb-6 mt-14 text-3xl font-normal text-emerald-deep">How lessons run</h2>
            <div className="text-ink-soft"><List items={c.howItRuns} /></div>
          </div>
          <div className="rounded-2xl border border-emerald-deep/15 bg-[#fdfcf8] p-8 md:p-10">
            <Eyebrow>WHAT STUDENTS LEARN</Eyebrow>
            <div className="text-ink-soft"><List items={c.learn} /></div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`/contact-us?course=${c.slug}#enquiry`} variant="emerald">{cta.enquire}</Button>
              <WhatsAppButton variant="outline">{cta.whatsapp}</WhatsAppButton>
            </div>
            <p className="mt-6 text-sm text-ink-soft">Schedule and class length are confirmed by the academy when you enquire. See the <Link href="/fees" className="underline underline-offset-4">fee plans</Link>.</p>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <Heading eyebrow="CONTINUE EXPLORING">Related <em className="text-gold-dark">Quran courses</em></Heading>
        <CourseGrid list={related} />
        <p className="mt-10"><Link href="/quran-courses" className="font-semibold text-emerald-deep underline decoration-gold decoration-2 underline-offset-4">See all Quran courses</Link></p>
      </Section>
      <CtaSection />
    </>
  );
}
