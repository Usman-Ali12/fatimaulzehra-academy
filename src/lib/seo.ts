import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";
import type { Course } from "./courses";
import type { Faq } from "./faqs";
import type { Post } from "./journal";
import { countries } from "./countries";

type PageMeta = {
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  /** Use the title exactly as given, without " | Site name". */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

export function pageMetadata(m: PageMeta): Metadata {
  const url = absoluteUrl(m.path);
  return {
    title: m.absoluteTitle ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: { canonical: m.path },
    robots: m.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: m.type ?? "website",
      url,
      siteName: site.name,
      title: m.title,
      description: m.description,
      locale: "en_US",
      ...(m.type === "article"
        ? { publishedTime: m.publishedTime, modifiedTime: m.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
    },
  };
}

/* ---------- schema.org builders ---------- */

const orgId = absoluteUrl("/#organization");

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    "@id": orgId,
    name: site.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo-512.png"), width: 512, height: 512 },
    image: absoluteUrl("/logo-512.png"),
    founder: { "@id": absoluteUrl("/#founder") },
    slogan: "One-to-one online Quran classes with a female teacher",
    availableLanguage: ["English", "Urdu"],
    description: site.description,
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone.replace(/\s/g, "") } : {}),
    areaServed: countries.map((c) => ({ "@type": "Country", name: c.name })),
    knowsAbout: ["Quran recitation", "Tajweed", "Noorani Qaida", "Quran memorization", "Nazra"],
    ...(site.social.length ? { sameAs: [...site.social] } : {}),
  };
}

export function founderSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#founder"),
    name: site.contactName,
    jobTitle: "Founder and Principal, Female Quran Instructor",
    worksFor: { "@id": orgId },
    knowsAbout: ["Tajweed", "Noorani Qaida", "Hifz", "Quran recitation"],
    url: absoluteUrl("/about-us#founder"),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl("/"),
    name: site.name,
    publisher: { "@id": orgId },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function courseSchema(course: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.h1,
    description: course.seoDescription,
    url: absoluteUrl(course.path),
    inLanguage: "en-US",
    provider: { "@id": orgId },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: undefined,
    },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`),
    author: { "@id": orgId },
    publisher: { "@id": orgId },
  };
}
