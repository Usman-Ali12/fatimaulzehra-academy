import type { MetadataRoute } from "next";
import { countries } from "@/lib/countries";
import { courses } from "@/lib/courses";
import { getPosts } from "@/lib/journal";
import { absoluteUrl, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(site.updated);
  const fixed: [string, number][] = [
    ["/", 1],
    ["/quran-courses", 0.9],
    ["/female-quran-tutors", 0.8],
    ["/about-us", 0.7],
    ["/how-it-works", 0.7],
    ["/contact-us", 0.8],
    ["/quran-learning", 0.7],
    ["/namaz", 0.6],
    ["/99-names-of-allah", 0.7],
    ["/quran-translation", 0.7],
    ["/fees", 0.7],
    ["/admission", 0.8],
    ["/journal", 0.6],
    ["/privacy-policy", 0.2],
    ["/terms-and-conditions", 0.2],
  ];
  return [
    ...fixed.map(([path, priority]) => ({ url: absoluteUrl(path), lastModified: updated, priority })),
    ...countries.map((c) => ({ url: absoluteUrl(`/online-quran-classes/${c.slug}`), lastModified: updated, priority: 0.8 })),
    ...courses.map((c) => ({ url: absoluteUrl(c.path), lastModified: updated, priority: 0.8 })),
    ...getPosts().map((p) => ({
      url: absoluteUrl(`/journal/${p.slug}`),
      lastModified: new Date(p.updated ?? p.date),
      priority: 0.5,
    })),
  ];
}
