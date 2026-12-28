# Changelog

## 3.0.0 (2026-12-28)

A full revamp: current content, a new design with the site's own components in place of the
Once UI template, and fixes to how pages are rendered and described to search engines.

### Content

- Experience, skills, certifications and education follow the LinkedIn profile: Rakuten in
  Tokyo since June 2026, both Medikabazaar roles, Drishte and the earlier internships.
- Open source section for the OpenViking contributions.
- A "Now" strip on the home page: work, what I am exploring, open source and what I am learning.
- Project case studies rewritten in plain language; dead links, "coming soon" sections and
  template cover images removed.

### Design

- Editorial layout on a warm paper palette with one vermilion accent, in light and dark themes.
- Instrument Serif for headings, Geist for body text, Geist Mono for dates and labels.
- Floating navigation, a contents list beside long posts, posts grouped by month, project
  covers set in type, a branded 404 page.
- Code blocks highlighted at build time in the theme's colours, with a copy button.
- Scroll reveals that are off under reduced motion and show the content anyway when the script
  fails to start.

### Added

- `/resume`: a résumé page built from the same content as About, with print styles and a
  "Print / save as PDF" button. `/resume.pdf` redirects to it.
- Share images drawn at build time, one per page, in the site's own type.
- The seal as the favicon, the SVG icon and the Apple touch icon.
- Print styles for every page.
- Markdown tables (`remark-gfm`).

### Fixed

- Pages shipped almost no text: a route guard and a preloader hid every page behind a
  client-side spinner. Every page is now prerendered with its content.
- The site described itself under the `vercel.app` address. Canonical links, share tags, the
  sitemap and structured data now use `https://www.deepakdevp.dev`.
- One `h1` per page, a skip link, visible focus rings, 44px tap targets and text contrast of at
  least 4.5:1 in both themes.
- Dates are formatted from the date string, so they no longer depend on the reader's time zone.
- A nested code fence hid a section of the Hugging Face chapter 4 post.
- `pnpm lint` ran a command that Next 16 no longer has; it runs Biome.

### Removed

- `@once-ui-system/core`, `react-icons`, `classnames` and six other unused packages.
- The gallery (`/gallery` redirects to the home page), the outdated résumé PDF, the password
  routes, the newsletter form and the template's demo images.
- The share image route that drew any title on request.
