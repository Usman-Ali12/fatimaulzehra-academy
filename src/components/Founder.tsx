import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { WhatsAppIcon } from "./WhatsAppFloat";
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

function Silhouette() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb092" /><stop offset="1" stopColor="#4f8a69" /></linearGradient>
      </defs>
      <rect width="200" height="200" fill="#f6f2e4" />
      <path d="M100 18c-30 0-50 22-50 52 0 14 4 24 4 34-14 10-34 22-38 96h168c-4-74-24-86-38-96 0-10 4-20 4-34 0-30-20-52-50-52z" fill="url(#hj)" />
      <ellipse cx="100" cy="84" rx="26" ry="32" fill="#a9c9b4" />
    </svg>
  );
}

/** About page: full founder profile. Drop public/images/founder.jpg to show her photo. */
export function FounderProfile() {
  const photo = findImage("founder");
  const wa = whatsappLink();
  const phone = site.phone.replace(/^\+92 /, "0").replace(/\s/g, "");
  return (
    <section id="founder" className="bg-ivory py-12 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-gold/60 bg-gradient-to-b from-[#fbf6e6] to-[#f3ecd6] shadow-[0_30px_60px_-36px_rgba(6,48,31,0.55)]">
          <div className="border-y-2 border-gold bg-emerald-deep px-6 py-5 text-center">
            <p className="font-serif text-[clamp(1.15rem,3.4vw,1.7rem)] font-medium uppercase tracking-wide text-gold">{site.name}</p>
            <p className="mt-1 text-gold/90">&mdash; By {site.contactName} &mdash;</p>
          </div>

          <div className="px-6 pb-10 pt-10 text-center sm:px-12">
            <h2 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-medium text-forest">About Our Founder</h2>
            <div className="mx-auto mt-3 h-px w-56 bg-gold" aria-hidden="true" />

            <div className="relative mx-auto mt-8 w-full max-w-md rounded-md border-2 border-gold p-2">
              <div className="rounded border border-gold/70 p-5">
                <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full border-2 border-gold bg-[#f6f2e4] sm:h-52 sm:w-52">
                  {photo ? (
                    <Image src={photo} alt={`${site.contactName}, founder of ${site.name}`} fill sizes="208px" className="object-cover" />
                  ) : (
                    <Silhouette />
                  )}
                </div>
                <p className="mt-3 text-sm text-gold-dark">{site.contactName}</p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-[clamp(2.2rem,6vw,3.2rem)] font-medium text-forest">{site.contactName}</h3>
            <div className="mt-5 flex flex-wrap items-stretch justify-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border-2 border-gold bg-emerald-deep px-5 py-2.5 font-semibold text-ivory">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#e8b93a" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" /></svg>
                Founder &amp; Principal
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border-2 border-gold bg-emerald-deep px-5 py-2.5 text-left font-semibold leading-tight text-ivory">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#e8b93a" aria-hidden="true"><path d="M4 4h12a3 3 0 013 3v13H7a3 3 0 01-3-3z" /></svg>
                Female Quran<br />Instructor &amp; Director
              </span>
            </div>

            <p className="mx-auto mt-8 max-w-xl text-left text-lg text-charcoal">
              Assalam-o-Alaikum, I am {site.contactName}, Founder &amp; Head of {site.name}. I teach the Holy Quran with love, patience and perfect Tajweed to kids and sisters around the world. My mission is to make every child love the Quran and read with correct Makharij.
            </p>

            <div className="mx-auto mt-8 max-w-xl border-t border-gold/40 pt-8 text-left">
              <h3 className="font-serif text-3xl text-forest">Highlights:</h3>
              <div className="mt-1 h-px w-28 bg-gold" aria-hidden="true" />
              <ul className="mt-5 space-y-3 text-lg text-charcoal">
                {[
                  `Founder & Head of ${site.name}`,
                  `100% one-to-one classes by ${site.contactName}`,
                  "Expert in Tajweed, Hifz & Noorani Qaida",
                  `Teaching students in ${countries}`,
                ].map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-2.5 h-3 w-3 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t-2 border-gold bg-emerald-deep px-6 py-6 text-center text-gold">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-xl font-semibold">
                <WhatsAppIcon className="h-7 w-7" />
                WhatsApp: {phone}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <p className="text-xl font-semibold">{site.phone}</p>
            )}
            <p className="mt-3 text-sm text-gold/80">
              &copy; {site.name} &ndash; Founded &amp; Headed by {site.contactName}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
