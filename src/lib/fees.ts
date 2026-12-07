/*
  Monthly fees for one-to-one live classes. Figures supplied by the academy.
  USD applies to students outside the UK; GBP applies to students in the UK.
*/
export type FeePlan = {
  name: string;
  perWeek: string;
  classes: number;
  duration: string;
  price: number;
  popular?: boolean;
};

export type FeeGroup = { title: string; plans: FeePlan[] };

export type FeeTable = {
  id: "usd" | "gbp";
  label: string;
  symbol: string;
  groups: FeeGroup[];
};

export const feeTables: FeeTable[] = [
  {
    id: "usd",
    label: "USA, Canada and rest of the world",
    symbol: "$",
    groups: [
      {
        title: "Noorani Qaida and Nazra",
        plans: [
          { name: "Starter Plan", perWeek: "2 days / week", classes: 8, duration: "30 minutes", price: 35 },
          { name: "Standard Plan", perWeek: "3 days / week", classes: 12, duration: "30 minutes", price: 45, popular: true },
          { name: "Regular Plan", perWeek: "5 days / week", classes: 20, duration: "30 minutes", price: 60 },
        ],
      },
      {
        title: "Hifz-ul-Quran",
        plans: [
          { name: "Part-Time Hifz (Short Surahs)", perWeek: "3 days / week", classes: 12, duration: "45 minutes", price: 65 },
          { name: "Full-Time Hifz (Standard)", perWeek: "5 days / week", classes: 20, duration: "45 minutes", price: 85 },
          { name: "Intensive Hifz (Fast Track)", perWeek: "5 days / week", classes: 20, duration: "60 minutes", price: 105 },
        ],
      },
    ],
  },
  {
    id: "gbp",
    label: "United Kingdom",
    symbol: "£",
    groups: [
      {
        title: "Noorani Qaida and Nazra",
        plans: [
          { name: "Noorani Qaida (Starter)", perWeek: "2 days / week", classes: 8, duration: "30 minutes", price: 40 },
          { name: "Noorani Qaida / Nazra (Popular)", perWeek: "3 days / week", classes: 12, duration: "30 minutes", price: 50, popular: true },
          { name: "Noorani Qaida / Nazra (Regular)", perWeek: "5 days / week", classes: 20, duration: "30 minutes", price: 65 },
        ],
      },
      {
        title: "Hifz-ul-Quran",
        plans: [
          { name: "Hifz-ul-Quran (Part-Time)", perWeek: "3 days / week", classes: 12, duration: "45 minutes", price: 70 },
          { name: "Hifz-ul-Quran (Full-Time)", perWeek: "5 days / week", classes: 20, duration: "45 to 60 minutes", price: 90 },
        ],
      },
    ],
  },
];

export const feePerks: { title: string; text: string }[] = [
  { title: "Free trial class", text: "Evaluate our teaching style before paying any fee." },
  { title: "20% sibling discount", text: "For the 2nd and 3rd child from the same family." },
  { title: "Flexible timings", text: "Reschedule missed classes easily." },
  { title: "No long-term contracts", text: "Simple monthly plans, one-to-one live classes." },
];
