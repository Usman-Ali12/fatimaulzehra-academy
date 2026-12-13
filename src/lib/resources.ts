import type { IconName } from "@/components/ResourceIcon";

/**
 * "Learn more" circles on the homepage.
 * CONFIRM with the academy which of these it actually teaches or answers.
 * Remove any entry it does not offer.
 */
export type Resource = { label: string; icon: IconName; topic: string; alt: string; href?: string; pdf?: string; page?: string };

export const resources: Resource[] = [
  { label: "Read Quran", href: "/quran-learning", icon: "quran", alt: "Quran resting on a carved wooden stand", topic: "Quran reading" },
  { label: "Noorani Qaida", pdf: "noorani-qaida.pdf", page: "/noorani-qaida", icon: "qaida", alt: "Noorani Qaida book with Arabic letters", topic: "Noorani Qaida" },
  { label: "Madani Qaida", pdf: "madani-qaida.pdf", icon: "madani", alt: "Old handwritten Quran manuscript open on a table", topic: "Madani Qaida" },
  { label: "Madani Taleem", pdf: "madani-taleem.pdf", icon: "taleem", alt: "Cover of Madani Nisab for Madani Qaida, a book of basic Islamic knowledge in Urdu", topic: "Madani Taleem" },
  { label: "Quran Translation", href: "/quran-translation", icon: "translation", alt: "Open Quran manuscript, shown for the Quran with Urdu translation", topic: "Quran translation" },
  { label: "99 Names of Allah", href: "/99-names-of-allah", icon: "names", alt: "Quran resting on a carved wooden stand inside a mosque", topic: "the 99 Names of Allah" },
  { label: "6 Kalma", pdf: "six-kalimas.pdf", icon: "kalma", alt: "Crescent and star above the number 6 for the 6 Kalma", topic: "the 6 Kalma" },
  { label: "Masnoon Duas", pdf: "masnoon-duas.pdf", icon: "duas", alt: "Open hands raised in dua", topic: "Masnoon Duas" },
  { label: "Namaz", href: "/namaz", icon: "namaz", alt: "Man kneeling in prayer on a mosque carpet", topic: "Namaz" },
  { label: "Tafseer", icon: "tafseer", alt: "Magnifying glass over a page of the Quran", topic: "Tafseer" },
  { label: "Islamic Questions", icon: "questions", alt: "Open Quran with handwritten study notes", topic: "Islamic questions" },
];
