import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow } from "./ui";
import { WhatsAppIcon } from "./WhatsAppFloat";
import { Mark } from "./Mark";
import { findImage } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";

const countries = "UK, USA, Canada, Australia, Qatar, Saudi Arabia, Dubai, Oman";

function Check() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0 text-leaf">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M7.5 12.5l3 3 6-6.5" />
    </svg>
  );
}

/** Home page, middle of the page: short teacher introduction. */
export function MeetTeacher() {
  const wa = whatsappLink();
  return (
    <section id="teacher" className="bg-gradient-to-b from-[#f6f2e4] to-ivory py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl border border-gold/60 bg-[#fffdf6] p-7 shadow-[0_30px_60px_-36px_rgba(6,48,31,0.55)] sm:p-12">
          <p className="inline-block rounded-full bg-leaf px-5 py-2 text-sm font-semibold text-white">Meet Your Quran Teacher</p>
          <h2 className="mt-6 text-[clamp(2.2rem,5vw,3.2rem)] font-semibold leading-tight text-forest">{site.contactName}</h2>
          <p className="mt-1 font-serif text-[clamp(1.3rem,3vw,1.7rem)] font-medium text-leaf">Female Quran Instructor &amp; Founder</p>
          <p className="mt-6 text-lg text-ink-soft">
            At Fatima Ul Zehra Quran Academy, Sister Kiran Shehzadi brings gentle guidance, clear Tajweed articulation and individual instruction. Whether starting with the basics of Noorani Qaida or working toward Quran memorization and Tafseer, every student receives dedicated care and steady progress.
          </p>
          <ul className="mt-7 space-y-4 text-lg text-charcoal">
            <li className="flex gap-3"><Check />Specialized one-to-one attention for sisters and kids</li>
            <li className="flex gap-3"><Check />Comprehensive Makharij and pronunciation mastery</li>
            <li className="flex gap-3"><Check />Multilingual guidance in English and Urdu</li>
            <li className="flex gap-3"><Check />Now enrolling students from {countries}</li>
          </ul>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-3 text-xl font-bold text-forest">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon className="h-6 w-6" /></span>
              WhatsApp: {site.phone.replace(/^\+92 /, "0").replace(/\s/g, "")}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <Link href="/about-us#founder" className="mt-8 block rounded-full bg-gradient-to-r from-leaf to-emerald-deep px-6 py-4 text-center text-base font-bold uppercase tracking-wide text-white shadow-md hover:opacity-95">
            Read Full Profile &amp; Vision
          </Link>
        </div>
      </Container>
    </section>
  );
}

/** About page: full founder profile. Drop public/images/founder.jpg to show her photo. */
export function FounderProfile() {
  const photo = findImage("founder");
  const wa = whatsappLink();
  const initials = site.contactName.split(" ").map((w) => w[0]).join("");
  return (
    <section id="founder" className="bg-ivory py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>THE FOUNDER</Eyebrow>
          <h2 className="text-[clamp(2.2rem,5vw,3.4rem)] font-normal text-forest">About Our Founder</h2>
          <div className="mx-auto mt-4 h-px w-40 bg-gold" aria-hidden="true" />

          <div className="relative mx-auto mt-10 w-full max-w-md rounded-xl border-2 border-gold p-3">
            <div className="rounded-lg border border-gold/60 bg-gradient-to-b from-[#fffdf6] to-[#efe7cf] p-6">
              <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full border-2 border-gold bg-leaf/90">
                {photo ? (
                  <Image src={photo} alt={`${site.contactName}, founder of ${site.name}`} fill sizes="192px" className="object-cover" />
                ) : (
                  <span className="grid h-full w-full place-items-center font-serif text-6xl font-semibold text-gold" aria-hidden="true">{initials}</span>
                )}
              </div>
            </div>
          </div>

          <h3 className="mt-8 text-[clamp(2rem,5vw,3rem)] font-semibold text-forest">{site.contactName}</h3>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-xl border-2 border-gold bg-emerald-deep px-5 py-2.5 font-semibold text-ivory">Founder &amp; Principal</span>
            <span className="rounded-xl border-2 border-gold bg-emerald-deep px-5 py-2.5 font-semibold text-ivory">Female Quran Instructor &amp; Director</span>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-left text-lg text-ink-soft sm:text-center">
            Assalam-o-Alaikum, I am {site.contactName}, Founder &amp; Head of {site.name}. I teach the Holy Quran with love, patience and perfect Tajweed to kids and sisters around the world. My mission is to help every child love the Quran and read it with correct Makharij.
          </p>

          <div className="mx-auto mt-10 max-w-2xl text-left">
            <h3 className="font-serif text-3xl text-forest">Highlights:</h3>
            <div className="mt-2 h-px w-32 bg-gold" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-lg text-charcoal">
              {[
                `Founder & Head of ${site.name}`,
                `100% one-to-one classes by ${site.contactName}`,
                "Expert in Tajweed, Hifz & Noorani Qaida",
                `Teaching students in ${countries}`,
              ].map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <Mark className="mt-2 h-3.5 w-3.5 shrink-0 text-brass" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-full bg-emerald-deep px-7 py-4 text-lg font-bold text-gold">
              <WhatsAppIcon className="h-6 w-6" />
              WhatsApp: {site.phone.replace(/^\+92 /, "0").replace(/\s/g, "")}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
