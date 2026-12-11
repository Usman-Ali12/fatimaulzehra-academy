import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Mark } from "@/components/Mark";
import { Arcade, ArrowRows, GoldRows, Photo, Tear, delay } from "@/components/Home";
import { CourseCarousel } from "@/components/CourseCarousel";
import { HeroAdmissionForm } from "@/components/LeadForms";
import { MeetTeacher } from "@/components/Founder";
import { CtaSection, FaqList, Heading, howSteps } from "@/components/Sections";
import { Testimonials } from "@/components/Sections";
import { Button, Container, Eyebrow } from "@/components/ui";
import { courses } from "@/lib/courses";
import { faqs } from "@/lib/faqs";
import { courseAlt, findImage } from "@/lib/images";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { ResourceIcon } from "@/components/ResourceIcon";
import { resources } from "@/lib/resources";
import { cta, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Online Quran Classes USA for Kids & Adults | Fatima Ul Zehra",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const facts = [
  { label: "Lessons", text: "One-to-one, live, online" },
  { label: "Students", text: "Children, sisters and adults" },
  { label: "Courses", text: "Qaida, Nazra, Tajweed, Hifz" },
  { label: "Where", text: "From home, across the USA" },
  { label: "Schedule", text: "Agreed with the academy" },
  ...(site.platforms.length ? [{ label: "Platforms", text: site.platforms.join(", ") }] : []),
];

const benefits = [
  { title: "Personalized One-to-One Classes", text: "Individual attention and lessons adapted to each student's learning level." },
  { title: "Female Quran Learning Environment", text: "A welcoming option for sisters and families seeking female Quran instruction. Tutor availability and arrangements are confirmed by the academy when you enquire.", href: "/female-quran-tutors" },
  { title: "Flexible Online Learning", text: "Attend lessons from home without the need to travel." },
  { title: "Structured Learning Progress", text: "Build consistency through planned lessons, practice, and progress reviews." },
  { title: "Learning for Every Age", text: "Programs for young children, teenagers, beginners, sisters, and adults." },
  { title: "Supportive Learning Environment", text: "Encouraging instruction that helps students develop confidence in Quran reading." },
];

const audience = [
  { key: "children", title: "Children", text: "Build a strong foundation in Quran reading from an early age.", href: "/quran-classes-for-kids", alt: "Smiling boy in a white cap sitting behind an open Quran", pos: "50% 28%" },
  { key: "sisters", title: "Sisters", text: "Learn Quran with a supportive and comfortable learning arrangement.", href: "/female-quran-tutors", alt: "Woman holding an open Quran while studying on a prayer mat", pos: "50% 50%" },
  { key: "adults", title: "Adults", text: "Start learning from the basics or improve existing recitation.", href: "/quran-classes-for-adults", alt: "Adult reciting the Quran from a phone screen", pos: "50% 60%" },
];

const principles = [
  { title: "Patient teaching", text: "Students move at the pace that lets them learn properly, not the pace of a calendar." },
  { title: "Personal attention", text: "One student, one teacher, so every sound is heard and corrected." },
  { title: "Consistency", text: "Planned lessons, practice between classes and regular progress reviews." },
];

const trust = [
  "One-to-one live lessons",
  "Flexible class scheduling",
  "Your details are used only to reply to your enquiry",
];

export default function Home() {
  const items = courses.map((c) => ({
    slug: c.slug, path: c.path, title: c.title, glyph: c.glyph, level: c.level, short: c.short,
    image: findImage(`courses/${c.slug}`), alt: courseAlt[c.slug] ?? c.title,
  }));

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* 1. Hero: green and gold, with the working admission form */}
      <section className="relative overflow-hidden bg-forest text-ivory">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,rgba(232,185,58,0.38),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(15,122,74,0.45),transparent_55%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden opacity-[0.12]" aria-hidden="true">
          <Arcade />
        </div>
        <svg viewBox="0 0 400 260" aria-hidden="true" focusable="false" className="pointer-events-none absolute -right-10 top-16 hidden w-[44rem] max-w-[60%] opacity-25 lg:block">
          <defs>
            <linearGradient id="bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3dc93" /><stop offset="1" stopColor="#b98a2e" /></linearGradient>
          </defs>
          <path d="M20 150c70-34 130-30 180 8 50-38 110-42 180-8v70c-70-30-130-26-180 12-50-38-110-42-180-12z" fill="url(#bk)" opacity=".5" />
          <path d="M20 150c70-34 130-30 180 8 50-38 110-42 180-8" fill="none" stroke="#f3dc93" strokeWidth="3" />
          <path d="M200 158v74" stroke="#f3dc93" strokeWidth="3" />
          <path d="M50 170c50-18 95-14 135 8M50 188c50-18 95-14 135 8M350 170c-50-18-95-14-135 8M350 188c-50-18-95-14-135 8" fill="none" stroke="#f3dc93" strokeWidth="1.6" opacity=".7" />
        </svg>
        <Container className="relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="rise inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 px-5 py-2 text-[0.8rem] font-medium text-gold" style={delay(0)}>
              <Mark className="h-3.5 w-3.5 shrink-0" />
              In the Name of Allah, the Most Gracious, the Most Merciful
            </p>
            <h1 className="rise mt-7 text-[clamp(2.8rem,7vw,5.2rem)] font-extrabold leading-[1.02] text-white [font-family:var(--font-body)]" style={delay(1)}>
              Learn Quran Online <br className="hidden sm:block" />with us
            </h1>
            <p className="rise mt-6 max-w-xl text-xl font-semibold text-ivory/95" style={delay(2)}>
              {site.name} offers one-to-one live online Quran classes for children, sisters and adults around the world.
            </p>
            <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(3)}>
              <Button href="/admission" variant="lime" className="!min-h-14 !px-9 !text-lg">{cta.admission}</Button>
              <Button href="/contact-us#enquiry" variant="outlineLight" className="!min-h-14 !px-9 !text-lg">Contact</Button>
            </div>
          </div>
          <div className="rise flex lg:justify-end" style={delay(4)}>
            <HeroAdmissionForm />
          </div>
        </Container>
        <div className="relative border-t border-gold/25 bg-emerald-deep/90">
          <Container className="flex flex-col items-center justify-between gap-2 py-5 text-lg font-semibold text-gold sm:flex-row">
            <span>{whatsappLink() ? <a href={whatsappLink()!} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp: {site.phone.replace(/^\+92 /, "0").replace(/\s/g, "")}<span className="sr-only"> (opens in a new tab)</span></a> : site.phone}</span>
            <span>Founder: {site.contactName}</span>
          </Container>
        </div>
      </section>

      {/* 2. Quick facts + introduction */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative bg-forest px-5 py-16 text-ivory sm:px-10 lg:py-24 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))] lg:pr-14">
            <div className="relative">
              <h2 className="text-4xl font-normal">At a glance</h2>
              <p className="mt-1 font-serif italic text-gold">Everything in one place</p>
              <dl className="mt-8">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-gold/20 py-3.5">
                    <dt className="font-semibold text-gold">{f.label}</dt>
                    <dd className="text-right">{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="relative px-5 py-16 sm:px-10 lg:py-24 lg:pl-20 lg:pr-[max(2rem,calc((100vw-76rem)/2+2rem))]">
            <div className="relative">
              <Eyebrow>WELCOME TO FATIMA UL ZEHRA QURAN ACADEMY</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.1] text-emerald-deep">
                A Personal Approach to <em className="text-gold-dark">Learning the Quran</em>
              </h2>
              <div className="mt-6 max-w-xl space-y-4 text-ink-soft">
                <p>Every student&rsquo;s Quran learning journey is different. Some are beginning with Arabic letters, while others want to improve their recitation, master Tajweed, or memorize selected Surahs.</p>
                <p>At Fatima Ul Zehra Quran Academy, lessons are designed around individual learning levels, goals, and progress.</p>
                <p>Our aim is to make Quran education accessible, meaningful, and consistent for families living in the United States.</p>
              </div>
              <Button href="/about-us" variant="lime" className="mt-8">Discover Our Academy</Button>
            </div>
          </div>
        </div>
        <Tear className="text-[#fdfcf8]" />
      </section>

      {/* 3. Who can join */}
      <section className="relative bg-[#fdfcf8] pb-24 pt-20 md:pb-32 md:pt-28">
        <Container>
          <Heading eyebrow="WHO CAN JOIN" className="mx-auto text-center">
            Quran Classes for <em className="text-gold-dark">Every Learner</em>
          </Heading>
          <div className="grid gap-6 md:grid-cols-3">
            {audience.map((a) => (
              <Link key={a.key} href={a.href} className="group block overflow-hidden rounded-xl border border-emerald-deep/15 bg-white shadow-[0_18px_40px_-30px_rgba(11,41,30,0.5)]">
                <Photo name={`audience/${a.key}`} alt={a.alt} sizes="(min-width:768px) 30vw, 100vw" position={a.pos} className="aspect-[4/3]" />
                <div className="p-6">
                  <h3 className="text-2xl font-normal text-emerald-deep">{a.title}</h3>
                  <p className="mt-2 text-ink-soft">{a.text}</p>
                  <span className="mt-4 inline-block font-semibold text-emerald-deep underline decoration-brass decoration-2 underline-offset-4">Learn more<span className="sr-only"> about classes for {a.title.toLowerCase()}</span></span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Learn more circles */}
      <section className="bg-ivory py-20 md:py-24">
        <Container>
          <Heading eyebrow="LEARN AND EXPLORE" className="mx-auto text-center">
            More to Learn, <em className="text-gold-dark">Step by Step</em>
          </Heading>
          <ul className="mx-auto flex max-w-[70rem] flex-wrap justify-center gap-x-6 gap-y-10">
            {resources.map((r) => {
              const pdfOk = r.pdf && fs.existsSync(path.join(process.cwd(), "public", "quran", r.pdf));
              const href = r.href ?? (pdfOk ? `/quran/${r.pdf}` : null) ?? r.page ?? whatsappLink(`Assalamu Alaikum, I would like to know about ${r.topic} at Fatima Ul Zehra Quran Academy.`) ?? "/contact-us#enquiry";
              const external = href.startsWith("http") || href.endsWith(".pdf");
              return (
                <li key={r.label} className="w-28 text-center sm:w-32">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group block"
                  >
                    <span className="relative mx-auto block h-24 w-24 overflow-hidden rounded-full border-2 border-emerald-deep bg-emerald-deep transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28">
                      {findImage(`resources/${r.icon}`) ? (
                        <Image src={findImage(`resources/${r.icon}`)!} alt={r.alt} fill sizes="112px" className="object-cover" />
                      ) : (
                        <span className="grid h-full w-full place-items-center">
                          <ResourceIcon name={r.icon} className="h-12 w-12 text-gold sm:h-14 sm:w-14" />
                        </span>
                      )}
                    </span>
                    <span className="mt-3 block font-semibold text-emerald-deep">{r.label}</span>
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 4. How it works */}
      <section className="relative overflow-hidden bg-forest py-20 text-ivory md:py-28">
        <div className="mx-auto grid max-w-[76rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Photo name="lessons" alt="A student and teacher in an online Quran lesson" sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] rounded-t-[999px] border border-gold/50 lg:aspect-[3/4]" />
          <div>
            <Eyebrow dark>HOW IT WORKS</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.1]">
              Start in <em className="text-gold">Four Simple Steps</em>
            </h2>
            <div className="mt-8">
              <GoldRows rows={howSteps.map((s, i) => ({ label: `${i + 1}. ${s.title}`, text: s.text }))} />
            </div>
            <Button href="/contact-us#enquiry" variant="lime" className="mt-9">{site.freeTrial ? "Book Your Trial Class" : cta.enquire}</Button>
          </div>
        </div>
      </section>

      {/* 5. Courses carousel */}
      <section id="courses" className="relative bg-emerald-deep py-20 text-ivory md:py-28">
        <Tear top className="text-forest" />
        <Container className="relative">
          <div className="mb-10 max-w-3xl">
            <Eyebrow dark>OUR PROGRAMS</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.1]">
              Find the Right Quran Course <em className="text-gold">for Your Journey</em>
            </h2>
          </div>
          <CourseCarousel items={items} />
        </Container>
        <Tear className="text-ivory" />
      </section>

      {/* 6. Why choose us */}
      <section className="bg-ivory py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <Eyebrow>THE FATIMA UL ZEHRA EXPERIENCE</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.1] text-emerald-deep">
                Quran Learning <em className="text-gold-dark">Designed Around You</em>
              </h2>
              <p className="mt-6 max-w-md text-ink-soft">Whether you are starting with the Arabic letters or refining your recitation, lessons follow your level, your goals and your schedule.</p>
              <Button href="/contact-us#enquiry" variant="lime" className="mt-8">{cta.enquire}</Button>
            </div>
            <ArrowRows rows={benefits} />
          </div>
        </Container>
      </section>

      {/* 6b. Meet the teacher (middle of the page) */}
      <MeetTeacher />

      {/* 7. Meet the academy */}
      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Photo name="academy" alt="Fatima Ul Zehra Quran Academy" sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] rounded-xl lg:aspect-auto lg:min-h-[34rem]" />
            <div>
              <Eyebrow>MEET THE ACADEMY</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.1] text-emerald-deep">
                A Place Where <em className="text-gold-dark">Quran Learning</em> Comes First
              </h2>
              <p className="mt-5 text-ink-soft">Fatima Ul Zehra Quran Academy is built around a simple belief: every Muslim family should be able to learn the Quran with a teacher who is patient, attentive and present.</p>
              <ul className="mt-8 space-y-3">
                {principles.map((p) => (
                  <li key={p.title} className="flex items-start gap-4 rounded-xl border border-emerald-deep/15 bg-white p-5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brass text-forest"><Mark className="h-4 w-4" /></span>
                    <div>
                      <h3 className="text-xl font-normal text-emerald-deep">{p.title}</h3>
                      <p className="text-[0.98rem] text-ink-soft">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button href="/about-us" variant="outline" className="mt-8">About the Academy</Button>
            </div>
          </div>
        </Container>
      </section>

      <Testimonials />

      {/* 8. FAQ */}
      <section id="faq" className="bg-ivory py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <Heading eyebrow="FREQUENTLY ASKED QUESTIONS" className="!mb-0">
              Questions <em className="text-gold-dark">Families Ask</em>
            </Heading>
            <FaqList items={faqs} />
          </div>
        </Container>
      </section>

      {/* 9. Trust band */}
      <section className="bg-emerald-deep py-12 text-ivory">
        <Container>
          <ul className="grid gap-8 text-center md:grid-cols-3">
            {trust.map((t) => (
              <li key={t} className="flex flex-col items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-ivory text-emerald-deep"><Mark className="h-6 w-6" /></span>
                <span className="max-w-[16rem] font-medium">{t}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 10. Final conversion */}
      <CtaSection />
    </>
  );
}
