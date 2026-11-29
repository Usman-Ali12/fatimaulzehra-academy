import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images");

/**
 * Photos are picked up by file name, no code changes needed.
 * Drop e.g. public/images/courses/quran-classes-for-kids.jpg (or .webp/.png) and it appears.
 * Also: public/images/hero.jpg and public/images/academy.jpg.
 * Use real, licensed photos only (client's own, or properly licensed stock).
 */
export function findImage(name: string): string | null {
  for (const ext of ["jpg", "jpeg", "webp", "png", "avif"]) {
    if (fs.existsSync(path.join(dir, `${name}.${ext}`))) return `/images/${name}.${ext}`;
  }
  return null;
}

export const courseAlt: Record<string, string> = {
  "noorani-qaida": "Young student learning Arabic letters in an online Noorani Qaida lesson",
  "online-quran-reading": "Child reading the Quran with a teacher in an online Nazra lesson",
  "quran-with-tajweed": "Student reciting the Quran with Tajweed guidance from a teacher",
  "online-hifz-classes": "Student reciting the Quran from a phone screen during an online Hifz lesson",
  "quran-classes-for-kids": "Smiling boy in a white cap sitting behind an open Quran on a stand",
  "quran-classes-for-adults": "Woman holding an open Quran while studying on a prayer mat",
};
