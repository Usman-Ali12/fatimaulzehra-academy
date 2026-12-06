// Adds the academy header and footer bars (like Para 1) around every page of a PDF.
// Usage:  node scripts/frame-pdf.mjs input.pdf public/quran/para-04.pdf
import fs from "node:fs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const [inp, outp] = process.argv.slice(2);
if (!inp || !outp) { console.error("Usage: node scripts/frame-pdf.mjs input.pdf output.pdf"); process.exit(1); }
const SITE = "www.fatimaulzehraquranacademy.com";
const GREEN = rgb(0.027, 0.227, 0.22), GOLD = rgb(0.776, 0.635, 0.345), CREAM = rgb(0.965, 0.945, 0.875);

const src = await PDFDocument.load(fs.readFileSync(inp), { ignoreEncryption: true });
const out = await PDFDocument.create();
const font = await out.embedFont(StandardFonts.HelveticaBold);
const total = src.getPageCount();
const embedded = await out.embedPdf(src, src.getPageIndices());

const rr = (w, h, r) => `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 Z`;

embedded.forEach((ep, i) => {
  const W = ep.width, H = ep.height;
  const m = W * 0.035, bar = W * 0.052, gap = W * 0.015;
  const PW = W + 2 * m, PH = H + 2 * bar + 4 * gap + 2 * m * 0.4;
  const page = out.addPage([PW, PH]);
  page.drawRectangle({ x: 0, y: 0, width: PW, height: PH, color: CREAM });
  page.drawRectangle({ x: 4, y: 4, width: PW - 8, height: PH - 8, borderColor: GOLD, borderWidth: 1.5 });
  const topY = PH - m * 0.4 - gap;       // top of header bar
  const size = bar * 0.42;
  // header
  page.drawSvgPath(rr(PW - 2 * m * 0.6, bar, bar * 0.28), { x: m * 0.6, y: topY, color: GREEN, borderWidth: 0 });
  page.drawText(SITE, { x: (PW - font.widthOfTextAtSize(SITE, size)) / 2, y: topY - bar / 2 - size * 0.35, size, font, color: rgb(1, 1, 1) });
  // page image
  const imgY = topY - bar - gap - H;
  page.drawImage ? null : null;
  page.drawPage(ep, { x: m, y: imgY, width: W, height: H });
  // footer
  const fTop = imgY - gap;
  page.drawSvgPath(rr(PW - 2 * m * 0.6, bar, bar * 0.28), { x: m * 0.6, y: fTop, color: GREEN, borderWidth: 0 });
  const url = "https://" + SITE, num = `${i + 1} / ${total}`;
  page.drawText(url, { x: (PW - font.widthOfTextAtSize(url, size)) / 2, y: fTop - bar / 2 - size * 0.35, size, font, color: rgb(1, 1, 1) });
  page.drawText(num, { x: PW - m * 0.6 - bar * 0.4 - font.widthOfTextAtSize(num, size * 0.7), y: fTop - bar / 2 - size * 0.25, size: size * 0.7, font, color: GOLD });
});
fs.writeFileSync(outp, await out.save());
console.log("framed", outp, total, "pages");
