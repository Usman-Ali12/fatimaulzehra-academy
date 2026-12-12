import Image from "next/image";
import Link from "next/link";
import { courseAlt, findImage } from "@/lib/images";
import { cardPhoto } from "@/lib/cardPhotos";
import type { ReactNode } from "react";
import { Lattice } from "./Lattice";
import { Mark } from "./Mark";
import { Button, Container, Eyebrow, WhatsAppButton } from "./ui";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { cta, site } from "@/lib/site";
import type { Course } from "@/lib/courses";
import type { Faq } from "@/lib/faqs";

/* ---------- inner-page header ---------- */

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lede,
  glyph,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  lede?: string;
  glyph?: string;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-emerald-deep text-ivory">
      <Lattice className="opacity-[0.07]" />
      <JsonLd data={breadcrumbSchema(all)} />
      <Container className="relative py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ivory/70">
          <ol className="flex flex-wrap items-center gap-2">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-gold">/</span>}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-ivory">{c.name}</span>
                ) : (
                  <Link href={c.path} className="hover:text-gold">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex items-end justify-between gap-8">
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
            <h1 className="text-[clamp(2.3rem,5.5vw,4rem)] font-normal leading-[1.05]">{title}</h1>
            {lede && <p className="mt-6 max-w-2xl text-lg text-ivory/80">{lede}</p>}
          </div>
          {glyph && (
            <p dir="rtl" lang="ar" aria-hidden="true" className="hidden font-arabic text-[6rem] leading-[1.5] text-gold/80 md:block">
              {glyph}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}

export function Section({
  children,
  tone = "ivory",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: "ivory" | "white" | "emerald";
  className?: string;
  id?: string;
}) {
  const bg = tone === "emerald" ? "bg-emerald-deep text-ivory" : tone === "white" ? "bg-[#fdfcf8]" : "bg-ivory";
  return (
    <section id={id} className={`relative py-20 md:py-28 ${bg} ${className}`}>
      <Container className="relative">{children}</Container>
    </section>
  );
}

export function Heading({ eyebrow, children, dark = false, className = "" }: { eyebrow?: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`mb-12 max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.1]">{children}</h2>
    </div>
  );
}

/* ---------- course cards ---------- */

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-deep/15 bg-[#fdfcf8] transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(11,41,30,0.45)]">
      {(() => {
        const src = findImage(`courses/${course.slug}`);
        return src ? (
          <div className="relative aspect-[16/10] overflow-hidden bg-emerald-deep">
            <Image src={src} alt={courseAlt[course.slug] ?? course.title} fill sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw" style={{ objectPosition: course.slug === "quran-classes-for-kids" ? "50% 30%" : course.slug === "online-hifz-classes" ? "50% 62%" : "50% 50%" }} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-transparent" aria-hidden="true" />
            <span className="absolute left-4 top-3 rounded-full bg-forest/75 px-3 py-1 font-serif text-base italic text-ivory">{course.number}</span>
          </div>
        ) : (
          <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-gradient-to-br from-emerald-deep to-forest">
            <Image src={cardPhoto(course.slug).src} alt="" fill sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/45 to-forest/30" aria-hidden="true" />
            <p dir="rtl" lang="ar" aria-hidden="true" className="relative font-arabic text-[4rem] leading-[1.6] text-gold drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">{course.glyph}</p>
            <span className="absolute left-4 top-3 rounded-full bg-forest/60 px-3 py-1 font-serif text-base italic text-ivory">{course.number}</span>
          </div>
        );
      })()}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.6rem] font-normal leading-tight text-emerald-deep">{course.title}</h3>
        <p className="mt-1 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">{course.level}</p>
        <p className="mt-4 flex-1 text-ink-soft">{course.short}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href={course.path} className="font-semibold text-emerald-deep underline decoration-gold decoration-2 underline-offset-4 hover:decoration-emerald-deep">
            Explore Course<span className="sr-only">: {course.title}</span>
          </Link>
          <Button href={`/contact-us?course=${course.slug}#enquiry`} variant="outline" className="!min-h-10 !px-4 !text-sm">
            Enroll Now<span className="sr-only">: {course.title}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function CourseGrid({ list }: { list: Course[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((c) => <CourseCard key={c.slug} course={c} />)}
    </div>
  );
}

/* ---------- benefits / steps / audience ---------- */

export function Benefits({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {items.map((b) => (
        <li key={b.title} className="border-t border-gold/40 pt-6">
          <Mark className="mb-4 h-5 w-5 text-gold" />
          <h3 className="text-[1.45rem] font-normal leading-snug">{b.title}</h3>
          <p className="mt-2 text-ivory/75">{b.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="relative">
          <p className="font-serif text-[4.2rem] italic leading-none text-gold-dark" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 text-[1.45rem] font-normal leading-snug text-emerald-deep">
            <span className="sr-only">Step {i + 1}: </span>{s.title}
          </h3>
          <p className="mt-2 text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export const howSteps = [
  { title: "Choose Your Course", text: "Explore the available Quran programs and select the course that matches your goals." },
  { title: "Contact the Academy", text: "Submit your enquiry and share your preferred learning schedule." },
  { title: site.freeTrial ? "Attend Your Trial Class" : "Meet Your Teacher", text: "Experience the teaching approach and discuss your learning needs." },
  { title: "Begin Your Lessons", text: "Follow your personalized learning plan and build a consistent Quran learning routine." },
];

/* ---------- FAQ ---------- */

export function FaqList({ items, dark = false }: { items: Faq[]; dark?: boolean }) {
  return (
    <div className="faq divide-y divide-emerald-deep/15 border-y border-emerald-deep/15">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left">
            <h3 className={`font-serif text-[1.35rem] font-normal leading-snug ${dark ? "" : "text-emerald-deep"}`}>{f.q}</h3>
            <span className="faq-plus mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold-dark/50 text-xl leading-none text-gold-dark transition-transform" aria-hidden="true">+</span>
          </summary>
          <p className="max-w-3xl pb-7 text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- closing call to action ---------- */

export function CtaSection({
  title = "Your Quran Learning Journey Can Start Today.",
  text = "Whether you are introducing your child to Quran reading or looking to improve your own recitation, Fatima Ul Zehra Quran Academy is here to help you take the next step.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-ivory md:py-32">
      <Lattice className="opacity-[0.07]" />
      <Container className="relative text-center">
        <Mark className="mx-auto mb-8 h-10 w-10 text-gold" />
        <h2 className="mx-auto max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.08]">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ivory/75">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact-us#enquiry" variant="lime">{cta.enquire}</Button>
          <WhatsAppButton variant="outlineLight">{cta.chat}</WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}

/* ---------- testimonials: renders only when real, approved ones are added ---------- */

export type Testimonial = { quote: string; name: string; detail?: string };
export const testimonials: Testimonial[] = []; // CONFIRM: add only real, permitted testimonials.

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <Section tone="white">
      <Heading eyebrow="FAMILY FEEDBACK">What families say</Heading>
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-emerald-deep/15 p-8">
            <blockquote className="font-serif text-xl italic">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-ink-soft">{t.name}{t.detail ? `, ${t.detail}` : ""}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
