# Fatima Ul Zehra Quran Academy

Next.js (App Router) + TypeScript + Tailwind v4. Run `npm install && npm run dev`.

Edit content in `src/lib/site.ts` (email, WhatsApp, social, `freeTrial`), `courses.ts`, `faqs.ts`, `content/journal/*.md`.
Contact form needs env vars: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` (optional `ENQUIRY_FROM_EMAIL`). Without them it shows an honest "not sent" message.
Optional: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_SITE_URL`.
