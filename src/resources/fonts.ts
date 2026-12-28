import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

// Body copy and small headings.
export const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Dates, labels and code.
export const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// Display headings.
export const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
