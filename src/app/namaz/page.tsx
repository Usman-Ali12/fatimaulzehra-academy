import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Learn Namaz for Men and Women: Rakat Guide with Pictures",
  description:
    "A colour-coded guide to the five daily prayers (Namaz): Fard, Sunnah, Witr and Nafl rakats for Fajr, Zuhr, Asr, Maghrib and Isha, with step-by-step pictures for men and women, from Fatima Ul Zehra Quran Academy.",
  path: "/namaz",
});

type Kind = "fard" | "sunnah" | "witr" | "nafl";

const kinds: Record<Kind, { label: string; meaning: string; chip: string; dot: string }> = {
  fard: { label: "Fard", meaning: "Obligatory", chip: "bg-[#1f6f4a] text-white", dot: "bg-[#1f6f4a]" },
  sunnah: { label: "Sunnah", meaning: "Practice of the Prophet ﷺ", chip: "bg-[#b8892d] text-white", dot: "bg-[#b8892d]" },
  witr: { label: "Witr", meaning: "Necessary (Wajib), after Isha", chip: "bg-[#2a5d9f] text-white", dot: "bg-[#2a5d9f]" },
  nafl: { label: "Nafl", meaning: "Optional extra prayer", chip: "bg-[#7a4a9a] text-white", dot: "bg-[#7a4a9a]" },
};

type Rakat = { kind: Kind; count: number };
const prayers: { name: string; arabic: string; time: string; rakats: Rakat[] }[] = [
  { name: "Fajr", arabic: "الفجر", time: "Dawn, before sunrise", rakats: [{ kind: "sunnah", count: 2 }, { kind: "fard", count: 2 }] },
  { name: "Zuhr", arabic: "الظهر", time: "After midday", rakats: [{ kind: "sunnah", count: 4 }, { kind: "fard", count: 4 }, { kind: "sunnah", count: 2 }, { kind: "nafl", count: 2 }] },
  { name: "Asr", arabic: "العصر", time: "Afternoon", rakats: [{ kind: "sunnah", count: 4 }, { kind: "fard", count: 4 }] },
  { name: "Maghrib", arabic: "المغرب", time: "Just after sunset", rakats: [{ kind: "fard", count: 3 }, { kind: "sunnah", count: 2 }, { kind: "nafl", count: 2 }] },
  { name: "Isha", arabic: "العشاء", time: "Night", rakats: [{ kind: "sunnah", count: 4 }, { kind: "fard", count: 4 }, { kind: "sunnah", count: 2 }, { kind: "nafl", count: 2 }, { kind: "witr", count: 3 }, { kind: "nafl", count: 2 }] },
];

const steps = [
  { title: "Niyyah and Takbir", text: "Make the intention, then say Allahu Akbar with hands raised to the ears.", color: "#1f6f4a" },
  { title: "Qiyam", text: "Stand and recite Thana, Surah Al-Fatiha and a surah or verses.", color: "#2a5d9f" },
  { title: "Ruku", text: "Bow with a straight back and say Subhana Rabbiyal Azeem three times.", color: "#b8892d" },
  { title: "Qawmah", text: "Stand upright and say Sami Allahu liman hamidah, Rabbana lakal hamd.", color: "#7a4a9a" },
  { title: "Sujood", text: "Two prostrations, with a short sitting between them. Say Subhana Rabbiyal Ala three times in each.", color: "#b8412d" },
  { title: "Qadah and Salam", text: "Sit for Tashahhud, Durood and Dua, then turn the head right and left saying the Salam.", color: "#0b4a2f" },
];

const pictures = [
  "Takbeerat, Posture 1: raise the hands to the ears and say Allahu Akbar",
  "Qiyam, Posture 2: fold the hands and recite Subhanakallahumma (Thana)",
  "Qiyam: Audhu billahi and Bismillah before Surah Al-Fatiha",
  "Surah Al-Fatiha with transliteration and English meaning",
  "Surah Al-Ikhlas, or any other surah, with meaning",
  "Ruku, Posture 3: bow down and say Subhana Rabbiyal Azeem",
  "Qiyam, Posture 4: rise from Ruku saying Sami Allahu liman hamidah",
  "Sajdah, Posture 5: prostrate and say Subhana Rabbiyal A'la",
  "Tashahhud, Posture 6: sit between the two prostrations",
  "Sajdah, Posture 7: the second prostration",
  "Quood, Posture 8: sit and recite At-Tahiyyat",
  "Quood: At-Tahiyyat with English meaning",
  "Quood: Durood Ibrahim",
  "Quood: the second form of Durood and Dua",
  "Quood: Rabbij'alni and the Dua after Durood",
  "Posture 9: Salam to the right and to the left",
];

const femalePictures = [
  "Fig 1, Namaz for women: stand up, make niyyah and cover the satr",
  "Fig 2, Takbeer-e-Tahreema for women: raise the hands to the shoulders and say Allahu Akbar",
  "Fig 3, Qiyaam for women: hands over the chest, recite Thana",
  "Qiyaam: Ta'awwuz and Tasmiyah, with Urdu and English meaning",
  "Qiyaam: Surah Al-Fatiha with Urdu and English meaning",
  "Qiyaam: Surah Al-Ikhlas, or any other surah",
  "Fig 4, Ruku for women: how to bow and say Subhana Rabbiyal Azeem",
  "Fig 5, Qaumah for women: rise from Ruku saying Tasmee and Tahmeed",
  "Fig 6, Sajdah for women: how to prostrate and say Subhana Rabbiyal A'la",
  "Fig 7, Tashahhud for women: sitting between the two prostrations",
  "Quood for women: sitting for At-Tahiyyat",
  "At-Tashahhud: raising the finger, then Durood Ibrahim",
  "Durood Ibrahim and the dua before Salaam",
  "Fig 8, Salaam for women: turn the face to the right and left",
];

export default function Namaz() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Namaz", path: "/namaz" }]}
        eyebrow="LEARN NAMAZ"
        title="Namaz Guide, Colour-Coded"
        lede="The five daily prayers at a glance. Every rakat has a colour, so children and new learners can see what is obligatory and what is extra."
      />
      <Section>
        <Container>
          <h2 className="font-serif text-2xl text-forest md:text-3xl">Colour key</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(kinds) as Kind[]).map((k) => (
              <li key={k} className="flex items-center gap-3 rounded-xl border border-emerald-deep/15 bg-[#ebe8dc]/60 p-4">
                <span className={`h-5 w-5 shrink-0 rounded-full ${kinds[k].dot}`} aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-forest">{kinds[k].label}</span>
                  <span className="block text-sm text-ink-soft">{kinds[k].meaning}</span>
                </span>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 font-serif text-2xl text-forest md:text-3xl">The five daily prayers</h2>
          <p className="mt-1 text-sm text-ink-soft">Rakats are read in order from left to right. Counts follow the Hanafi school.</p>
          <ul className="mt-6 space-y-4">
            {prayers.map((p) => (
              <li key={p.name} className="rounded-xl border border-emerald-deep/15 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl font-semibold text-forest">
                    {p.name} <span lang="ar" dir="rtl" className="ml-2 font-normal text-gold-dark">{p.arabic}</span>
                  </h3>
                  <p className="text-sm text-ink-soft">{p.time}</p>
                </div>
                <ol className="mt-4 flex flex-wrap gap-2">
                  {p.rakats.map((r, i) => (
                    <li key={i} className={`rounded-lg px-3.5 py-2 text-sm font-semibold ${kinds[r.kind].chip}`}>
                      {r.count} {kinds[r.kind].label}
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 font-serif text-2xl text-forest md:text-3xl">Steps inside one rakat</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-emerald-deep/15 bg-white/50 p-5" style={{ borderTop: `6px solid ${s.color}` }}>
                <p className="font-semibold text-forest">{i + 1}. {s.title}</p>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>

          <h2 id="namaz-pictures" className="mt-16 font-serif text-2xl text-forest md:text-3xl">Namaz for men, step by step, with pictures</h2>
          <p className="mt-1 text-sm"><a href="#female-namaz" className="font-semibold text-emerald-deep underline">Jump to Namaz for women</a></p>
          <p className="mt-1 text-sm text-ink-soft">Follow the postures in order. Each picture shows the position, the Arabic, the transliteration and the meaning.</p>
          <ol className="mt-6 grid gap-5 md:grid-cols-2">
            {pictures.map((alt, i) => (
              <li key={i} className="overflow-hidden rounded-xl border border-emerald-deep/15 bg-white">
                <Image
                  src={`/namaz/step-${String(i + 1).padStart(2, "0")}.png`}
                  alt={alt}
                  width={800}
                  height={540}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full"
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </li>
            ))}
          </ol>

          <h2 id="female-namaz" className="mt-16 font-serif text-2xl text-forest md:text-3xl">Namaz for women, step by step</h2>
          <p className="mt-1 text-sm text-ink-soft">Postures and recitations for sisters. Each picture shows the position, the Arabic, and the meaning in Urdu and English.</p>
          <ol className="mt-6 grid gap-5 md:grid-cols-2">
            {femalePictures.map((alt, i) => (
              <li key={i} className="overflow-hidden rounded-xl border border-emerald-deep/15 bg-white">
                <Image
                  src={`/namaz/female-${String(i + 1).padStart(2, "0")}.png`}
                  alt={alt}
                  width={614}
                  height={480}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full"
                  loading="lazy"
                />
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <CtaSection title="Learn Namaz with a Teacher" text="A live one-to-one teacher can guide your child or you through each step, with correct pronunciation, until the prayer feels natural." />
    </>
  );
}
