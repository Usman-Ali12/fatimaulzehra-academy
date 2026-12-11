/**
 * Everything the client is likely to edit lives here, in courses.ts and faqs.ts,
 * and in content/journal/*.md.
 *
 * CONFIRM marks facts only the academy can supply. Nothing below is invented:
 * contact fields stay empty until the verified details are entered, and any
 * button that depends on them hides itself.
 */

type Site = {
  name: string;
  shortName: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  contactName: string;
  email: string;
  phone: string;
  whatsapp: string;
  social: string[];
  freeTrial: boolean;
  enquiryDelivery: "whatsapp" | "email";
  platforms: string[];
  updated: string;
};

export const site: Site = {
  name: "Fatima Ul Zehra Quran Academy",
  shortName: "Fatima Ul Zehra",
  domain: "fatimaulzehraquranacademy.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatimaulzehraquranacademy.com",
  tagline: "Online Quran education for children, sisters, and adults.",
  description:
    "Learn Quran online with Fatima Ul Zehra Quran Academy. Personalized Quran classes for kids, sisters and adults in the USA, including Tajweed, Nazra and Hifz.",

  // Academy contact details supplied by the client (2026-11-20).
  contactName: "Kiran Shehzadi",
  email: "hafizaduar123@gmail.com",
  // Display format of the phone number (also the WhatsApp number below).
  phone: "+92 346 3144998",
  // WhatsApp number: international format, digits only. Empty = every WhatsApp button hides.
  whatsapp: "923463144998",
  // CONFIRM: real social profile URLs only. Also used for schema.org sameAs.
  social: [],

  // CONFIRM: does the academy really offer a free trial class? If not, set to false and
  // every "free trial" button and sentence switches to "enquire" wording automatically.
  freeTrial: true,

  // Where contact-form enquiries go. "whatsapp": the form opens WhatsApp with the details pre-filled.
  // "email": the form emails the academy (needs RESEND_API_KEY and ENQUIRY_TO_EMAIL), falling back to WhatsApp.
  enquiryDelivery: "whatsapp",

  // CONFIRM: video platforms the academy really uses for live lessons.
  platforms: ["Zoom", "Skype", "Microsoft Teams"],

  // Bump when content changes materially. Drives sitemap lastModified.
  updated: "2026-12-11",
};

export const cta = {
  /** Header and sticky bar. */
  trial: site.freeTrial ? "Book a Free Trial Class" : "Enquire About Classes",
  /** Admission buttons. */
  admission: "Get Admission",
  /** Hero and section buttons. */
  trialLong: site.freeTrial ? "Book Your Free Trial Class" : "Enquire About Quran Classes",
  courses: "Explore Quran Courses",
  whatsapp: "WhatsApp Us",
  enquire: "Enquire About Quran Classes",
  chat: "Chat on WhatsApp",
};

export const WA_MESSAGE =
  "Assalamu Alaikum, I am interested in Quran classes at Fatima Ul Zehra Quran Academy. Please share the course details and enrollment process.";

export function whatsappLink(text: string = WA_MESSAGE) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/quran-courses", label: "Quran Courses" },
  { href: "/female-quran-tutors", label: "Female Quran Tutors" },
  { href: "/fees", label: "Fees" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/admission", label: "Admission" },
  { href: "/contact-us", label: "Contact Us" },
] as const;
