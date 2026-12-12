import { feeRows } from "./fees";

export type Zone = { label: string; utc: number };

export type Country = {
  slug: string;
  /** Short name used in titles, e.g. "UK". */
  short: string;
  name: string;
  /** Matches a country in fees.ts. Null where the academy has no published fee for that country yet. */
  feeCountry: string | null;
  zones: Zone[];
  /** Local hours (24h) shown in the time-conversion table. */
  hours: number[];
  /** True where clocks change in summer, so the gap to Pakistan time shifts by an hour. */
  dst: boolean;
  intro: string;
  angle: string;
};

/** Pakistan Standard Time is UTC+5 all year. */
export const PKT = 5;

export const countries: Country[] = [
  {
    slug: "uk",
    hours: [16, 18, 20],
    short: "UK",
    name: "United Kingdom",
    feeCountry: "United Kingdom",
    zones: [{ label: "London (GMT)", utc: 0 }],
    dst: true,
    intro:
      "Families across the UK book one-to-one Quran lessons that fit around school, madrasa and work. Lessons are live on video, 30 minutes each, with a female Quran teacher for girls, sisters and children.",
    angle:
      "Most UK students are free after school or in the early evening, which lines up well with our teaching hours. If your child already attends a weekend madrasa, one-to-one lessons are a good way to add focused Tajweed and Qaida practice on a weekday.",
  },
  {
    slug: "usa",
    hours: [7, 8, 9],
    short: "USA",
    name: "United States",
    feeCountry: "United States",
    zones: [
      { label: "New York (Eastern)", utc: -5 },
      { label: "Chicago (Central)", utc: -6 },
      { label: "Los Angeles (Pacific)", utc: -8 },
    ],
    dst: true,
    intro:
      "Students in the United States learn the Quran from home with a one-to-one teacher on live video. The academy teaches children, sisters and adults, from the first Arabic letters to Tajweed and memorization.",
    angle:
      "The US spans several time zones, so we agree a fixed weekly slot in your own local time. Because Pakistan is ahead of the US, early-morning slots before school or work line up most easily, so the table below shows morning times.",
  },
  {
    slug: "canada",
    hours: [7, 8, 9],
    short: "Canada",
    name: "Canada",
    feeCountry: "Canada",
    zones: [
      { label: "Toronto (Eastern)", utc: -5 },
      { label: "Calgary (Mountain)", utc: -7 },
      { label: "Vancouver (Pacific)", utc: -8 },
    ],
    dst: true,
    intro:
      "Canadian families can book live one-to-one Quran classes at a time that works in their own province. Lessons cover Noorani Qaida, Nazra, Tajweed and Hifz, taught in English and Urdu.",
    angle:
      "Because Canada has several time zones, tell us your city when you enquire and we will confirm the class time in your local clock so there is no confusion after the clocks change.",
  },
  {
    slug: "australia",
    hours: [15, 17, 19],
    short: "Australia",
    name: "Australia",
    feeCountry: "Australia",
    zones: [
      { label: "Sydney (AEST)", utc: 10 },
      { label: "Perth (AWST)", utc: 8 },
    ],
    dst: true,
    intro:
      "Australian students can learn the Quran online with a one-to-one teacher, from Noorani Qaida for beginners to Tajweed and Hifz. Lessons are 30 minutes, live, and scheduled around your day.",
    angle:
      "Australia is close to Pakistan on the clock, so afternoon and evening classes after school are easy to arrange without anyone waking up early or staying up late.",
  },
  {
    slug: "uae",
    hours: [16, 18, 20],
    short: "UAE",
    name: "United Arab Emirates",
    feeCountry: "UAE",
    zones: [{ label: "Dubai (GST)", utc: 4 }],
    dst: false,
    intro:
      "Families in Dubai, Abu Dhabi, Sharjah and across the UAE can book live one-to-one Quran lessons for children and sisters, taught in English and Urdu with a focus on correct Makharij and Tajweed.",
    angle:
      "The UAE is only an hour behind Pakistan and does not change its clocks, so a class time you agree stays the same all year.",
  },
  {
    slug: "saudi-arabia",
    hours: [16, 18, 20],
    short: "Saudi Arabia",
    name: "Saudi Arabia",
    feeCountry: "Saudi Arabia",
    zones: [{ label: "Riyadh (AST)", utc: 3 }],
    dst: false,
    intro:
      "Students in Riyadh, Jeddah, Dammam and across Saudi Arabia can learn Quran online with a one-to-one teacher. Lessons suit beginners learning Qaida as well as students improving recitation and Tajweed.",
    angle:
      "Saudi Arabia is two hours behind Pakistan with no clock changes, which makes it simple to agree a fixed weekly time after school or after Asr or Maghrib prayer.",
  },
  {
    slug: "qatar",
    hours: [16, 18, 20],
    short: "Qatar",
    name: "Qatar",
    feeCountry: null,
    zones: [{ label: "Doha (AST)", utc: 3 }],
    dst: false,
    intro:
      "Families in Doha and across Qatar can book live one-to-one Quran classes for children, sisters and adults, from Noorani Qaida to Tajweed and memorization.",
    angle:
      "Qatar shares its time zone with Saudi Arabia, so after-school slots work well. Message us on WhatsApp for the monthly fee in your currency.",
  },
  {
    slug: "oman",
    hours: [16, 18, 20],
    short: "Oman",
    name: "Oman",
    feeCountry: null,
    zones: [{ label: "Muscat (GST)", utc: 4 }],
    dst: false,
    intro:
      "Students in Muscat and across Oman can learn the Quran online in live one-to-one lessons with a female teacher, in English and Urdu.",
    angle:
      "Oman keeps the same clock all year and sits one hour behind Pakistan. Message us on WhatsApp for the monthly fee in your currency.",
  },
  {
    slug: "germany",
    hours: [16, 18, 20],
    short: "Germany",
    name: "Germany",
    feeCountry: "Germany",
    zones: [{ label: "Berlin (CET)", utc: 1 }],
    dst: true,
    intro:
      "Families in Germany and across Europe can book live one-to-one Quran lessons online, with a female teacher for girls and sisters. Courses run from Noorani Qaida to Tajweed and Hifz.",
    angle:
      "European evenings line up with our teaching hours, so after-school classes are easy to book. Fees are listed in euros.",
  },
  {
    slug: "pakistan",
    hours: [16, 18, 20],
    short: "Pakistan",
    name: "Pakistan",
    feeCountry: "Pakistan",
    zones: [{ label: "Karachi, Lahore, Islamabad (PKT)", utc: 5 }],
    dst: false,
    intro:
      "Students in Pakistan can learn Quran at home with a one-to-one online teacher, in Urdu or English. Courses cover Noorani Qaida, Nazra, Tajweed and Hifz for children, girls and adults.",
    angle:
      "There is no time-zone gap, so you can choose any slot that suits your family, whether before school, after Asr or in the evening. Fees are listed in Pakistani rupees.",
  },
];

export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);

export function feesFor(c: Country) {
  return c.feeCountry ? (feeRows.find((r) => r.country === c.feeCountry) ?? null) : null;
}

/** "Rs. 1,500" to 1500 */
export function priceNumber(s: string) {
  return Number(s.replace(/[^0-9.]/g, "").replace(/,/g, ""));
}


export function toPkt(localHour: number, utc: number) {
  const t = localHour - utc + PKT;
  const day = t >= 24 ? "next day" : t < 0 ? "previous day" : "";
  const h = ((t % 24) + 24) % 24;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${h < 12 ? "am" : "pm"}${day ? ` (${day})` : ""}`;
}

export function localLabel(hour: number) {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:00 ${hour < 12 ? "am" : "pm"}`;
}
