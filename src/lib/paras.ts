import fs from "node:fs";
import path from "node:path";

/** The 30 paras (juz) of the Quran, named by their opening words. */
const names = [
  "Alif Lam Meem", "Sayaqool", "Tilkal Rusul", "Lan Tanaloo", "Wal Mohsanat", "La Yuhibbullah",
  "Wa Iza Samiu", "Wa Lau Annana", "Qalal Malao", "Wa A'lamu", "Yatazeroon", "Wa Mamin Dabbatin",
  "Wa Ma Ubrioo", "Rubama", "Subhanallazi", "Qal Alam", "Iqtaraba", "Qad Aflaha",
  "Wa Qalallazina", "A'man Khalaq", "Utlu Ma Oohi", "Wa Man Yaqnut", "Wa Mali", "Faman Azlam",
  "Ilaihi Yuraddu", "Ha Meem", "Qala Fama Khatbukum", "Qad Sami Allah", "Tabarakallazi", "Amma",
];

export type Para = { n: number; name: string; pdf: string | null };

/**
 * A para is "available" when its PDF exists at public/quran/para-01.pdf ... para-30.pdf.
 * Add the file and the card switches on at the next build. No code changes needed.
 */
export function getParas(sub = ""): Para[] {
  const dir = path.join(process.cwd(), "public", "quran", sub);
  return names.map((name, i) => {
    const n = i + 1;
    const file = `para-${String(n).padStart(2, "0")}.pdf`;
    return { n, name, pdf: fs.existsSync(path.join(dir, file)) ? `/quran/${sub ? sub + "/" : ""}${file}` : null };
  });
}
