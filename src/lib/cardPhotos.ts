/** Photos used on cards that would otherwise be text only. Safe to import from client components. */
const photos = [
  { src: "/images/cards/manuscript.jpg", alt: "Old handwritten Quran manuscript open on a table" },
  { src: "/images/cards/rehal.jpg", alt: "Quran resting on a carved wooden stand inside a mosque" },
];

export function cardPhoto(key: string | number) {
  const n = typeof key === "number" ? key : [...key].reduce((a, c) => a + c.charCodeAt(0), 0);
  return photos[Math.abs(n) % photos.length];
}
