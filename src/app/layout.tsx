import "@/styles/globals.scss";
import "@/styles/prose.scss";

import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/Reveal";
import { baseURL, home, person } from "@/resources";
import { mono, sans, serif } from "@/resources/fonts";

// Site-wide defaults only. Each page sets its own canonical link and share tags, so a
// route without metadata (the 404 page) does not inherit the home page's.
export const metadata: Metadata = {
  metadataBase: new URL(baseURL),
  title: home.title,
  description: home.description,
  openGraph: { siteName: person.name },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ec" },
    { media: "(prefers-color-scheme: dark)", color: "#11100e" },
  ],
};

// Runs before first paint. It applies the saved theme (or the system's) so the page never
// flashes the wrong one, and marks the document as scripted so reveal animations may hide
// content they know they can show again.
const bootScript = `(function(){var d=document.documentElement;try{var s=localStorage.getItem("data-theme");var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.setAttribute("data-theme",t);}catch(e){d.setAttribute("data-theme","light");}if("IntersectionObserver" in window){d.setAttribute("data-js","");}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: fixed inline script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
