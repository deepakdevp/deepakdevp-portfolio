import "@/styles/globals.scss";
import "@/styles/prose.scss";

import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/Reveal";
import { baseURL, home, navigation, person } from "@/resources";
import { mono, sans, serif } from "@/resources/fonts";
import { themeColors } from "@/resources/theme";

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
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

// Runs before first paint. It applies the saved theme (or the system's) so the page never
// flashes the wrong one. A browser that refuses storage still gets the system's theme.
//
// It also marks the document as scripted, which lets reveal animations hide content below
// the fold. Only `RevealObserver` can show that content again, so if it has not started
// within three seconds (the bundle failed to load, or React failed), the mark is taken
// back and everything is visible.
const bootScript = `(function(){var d=document.documentElement,s=null;try{s=localStorage.getItem("data-theme");}catch(e){}var t=s==="light"||s==="dark"?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.setAttribute("data-theme",t);if("IntersectionObserver" in window){d.setAttribute("data-js","");setTimeout(function(){if(!d.hasAttribute("data-reveal-ready")){d.removeAttribute("data-js");}},3000);}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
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
        <Header name={person.name} items={navigation} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
