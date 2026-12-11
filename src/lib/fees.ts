/*
  Monthly fees for one-to-one live classes, by country. Supplied by the academy (fee structure, Dec 2026).
  All fees are monthly. Edit the numbers here; the Fees page updates automatically.
*/
export type FeeRow = {
  country: string;
  currency: string;
  /** Monthly fee for 3, 5 and 6 classes per week. */
  fees: [string, string, string];
};

export const feeColumns = ["3 Classes / Week", "5 Classes / Week", "6 Classes / Week"] as const;
/** Index of the column highlighted as best value. */
export const bestValueColumn = 1;

export const feeRows: FeeRow[] = [
  { country: "Saudi Arabia", currency: "SAR", fees: ["SAR 130", "SAR 190", "SAR 225"] },
  { country: "UAE", currency: "AED", fees: ["AED 130", "AED 185", "AED 220"] },
  { country: "United States", currency: "USD", fees: ["$35", "$50", "$60"] },
  { country: "Canada", currency: "CAD", fees: ["CA$45", "CA$65", "CA$78"] },
  { country: "United Kingdom", currency: "GBP", fees: ["£28", "£40", "£48"] },
  { country: "Germany", currency: "EUR", fees: ["€32", "€46", "€55"] },
  { country: "Pakistan", currency: "PKR", fees: ["Rs. 1,000", "Rs. 1,500", "Rs. 1,800"] },
  { country: "Australia", currency: "AUD", fees: ["A$48", "A$68", "A$82"] },
];

export const feePerks: { title: string; text: string }[] = [
  { title: "Free trial class", text: "Evaluate our teaching style before paying any fee." },
  { title: "Family discounts", text: "Special rates for siblings and multiple students. Contact us on WhatsApp." },
  { title: "Flexible timings", text: "Reschedule missed classes easily." },
  { title: "No long-term contracts", text: "Simple monthly plans, one-to-one live classes." },
];
