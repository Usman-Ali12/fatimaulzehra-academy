import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { Analytics } from "@/components/Analytics";
import { Loader } from "@/components/Loader";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { LeadPopup } from "@/components/LeadForms";
import { MetaPixel } from "@/components/MetaPixel";
import { CopyGuard } from "@/components/CopyGuard";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const heading = localFont({
  src: [
    { path: "./fonts/newsreader-latin-wght-normal.woff2", style: "normal", weight: "200 800" },
    { path: "./fonts/newsreader-latin-wght-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-heading",
  display: "swap",
});

const body = localFont({
  src: "./fonts/albert-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const arabic = localFont({
  src: "./fonts/amiri-quran-arabic-400-normal.woff2",
  weight: "400",
  variable: "--font-arabic-face",
  display: "swap",
});

const urdu = localFont({
  src: "./fonts/noto-nastaliq-urdu-arabic-400-normal.woff2",
  weight: "400",
  variable: "--font-urdu-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  title: {
    default: "Online Quran Classes USA for Kids & Adults | Fatima Ul Zehra",
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b4a2f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable} ${arabic.variable} ${urdu.variable}`}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Loader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <WhatsAppFloat />
        <LeadPopup />
        <CopyGuard />
        <Analytics />
        <MetaPixel />
      </body>
    </html>
  );
}
