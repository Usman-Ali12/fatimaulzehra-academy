// Stamps the academy name and website in the footer of every page of every PDF in public/quran.
// Usage:  node scripts/brand-pdfs.mjs
// Safe to re-run: files already listed in scripts/branded.json are skipped, so nothing is stamped twice.
// Copies of the untouched originals go to pdf-originals/ (git-ignored).
import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const dir = path.join(process.cwd(), "public", "quran");
const orig = path.join(process.cwd(), "pdf-originals");
const TEXT = "Fatima Ul Zehra Quran Academy  |  www.fatimaulzehraquranacademy.com";
fs.mkdirSync(orig, { recursive: true });
const markFile = path.join(process.cwd(), "scripts", "branded.json");
const done = fs.existsSync(markFile) ? JSON.parse(fs.readFileSync(markFile, "utf8")) : [];

for (const f of fs.readdirSync(dir).filter((x) => x.toLowerCase().endsWith(".pdf"))) {
  if (done.includes(f)) { console.log("skipped (already stamped)", f); continue; }
  const keep = path.join(orig, f);
  if (!fs.existsSync(keep)) fs.copyFileSync(path.join(dir, f), keep);
  const doc = await PDFDocument.load(fs.readFileSync(keep), { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (const page of doc.getPages()) {
    const { width } = page.getSize();
    const size = Math.min(10, (width * 0.92 - 16) / font.widthOfTextAtSize(TEXT, 1));
    const w = font.widthOfTextAtSize(TEXT, size);
    page.drawRectangle({ x: (width - w) / 2 - 8, y: 4, width: w + 16, height: size + 10, color: rgb(1, 1, 1), opacity: 0.88, borderColor: rgb(0.78, 0.64, 0.35), borderWidth: 0.6 });
    page.drawText(TEXT, { x: (width - w) / 2, y: 9, size, font, color: rgb(0.04, 0.23, 0.22), opacity: 0.85 });
  }
  fs.writeFileSync(path.join(dir, f), await doc.save());
  done.push(f);
  fs.writeFileSync(markFile, JSON.stringify(done, null, 2));
  console.log("stamped", f, doc.getPageCount(), "pages");
}
