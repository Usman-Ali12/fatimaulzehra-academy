import Link from "next/link";
import { Logo } from "./Logo";
import { countries } from "@/lib/countries";
import { Container } from "./ui";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/quran-courses", label: "Quran Courses" },
  { href: "/quran-learning", label: "Read the Quran" },
  { href: "/fees", label: "Fees" },
  { href: "/admission", label: "Admission" },
  { href: "/contact-us", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory/85">
      <Container className="relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-gold">Explore</h2>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-gold">Contact</h2>
          <ul className="space-y-2.5">
            {site.contactName && <li className="font-semibold text-ivory">{site.contactName}</li>}
            <li>{site.domain}</li>
            {site.phone && (
              <li><a className="hover:text-gold" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
            )}
            {site.email && (
              <li><a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a></li>
            )}
            {site.social.map((s) => (
              <li key={s}><a className="hover:text-gold" href={s} rel="noopener noreferrer me" target="_blank">{new URL(s).hostname.replace("www.", "")}</a></li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="relative pb-10">
        <h2 className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-gold">Online Quran classes by country</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {countries.map((c) => (
            <li key={c.slug}><Link className="hover:text-gold" href={`/online-quran-classes/${c.slug}`}>Quran classes {c.short}</Link></li>
          ))}
        </ul>
      </Container>
      <div className="relative border-t border-gold/20 py-5 text-center text-sm text-ivory/60">
        &copy; {new Date(site.updated).getUTCFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
