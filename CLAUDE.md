# deepakdevp.dev

Deepak Dev Panwar's personal site: home, work (projects and case studies), writing (posts),
about and a résumé page that prints to PDF. Production is `https://www.deepakdevp.dev`.

## Commands

```bash
pnpm install
pnpm dev            # development server on http://localhost:3000
pnpm build          # production build; every route is prerendered
pnpm start          # serve the last build
pnpm typecheck      # tsc --noEmit
pnpm lint           # Biome lint
pnpm lint:fix
pnpm format         # Biome format, writes
pnpm format:check
```

Run `pnpm typecheck`, `pnpm lint`, `pnpm format:check` and `pnpm build` before a pull request.
There is no test suite. Node 20.9 or newer, pnpm. No environment variables.

## Stack

- Next.js 16 (App Router), React 19, TypeScript in strict mode
- SCSS modules and CSS custom properties. There is no UI library and no CSS framework.
- MDX through `next-mdx-remote` with `remark-gfm`; code highlighted at build time with Shiki
  through `rehype-pretty-code`
- Biome for linting and formatting (two spaces, double quotes, 100 columns)
- husky runs lint-staged (Biome, then `tsc`) before a commit and commitlint on the message
- Every page is static. Vercel deploys `main` to production.

## Where things are

```
src/
  app/
    page.tsx, home.module.scss     home
    about/                         about
    work/                          project list, [slug] case study, projects/*.mdx
    blog/                          post list, [slug] post, posts/*.mdx
    resume/                        résumé page with its print styles
    og/[...path]/route.tsx         share images, one PNG per page, drawn at build time
    layout.tsx                     fonts, theme boot script, header, footer
    sitemap.ts, robots.ts, not-found.tsx
    icon.svg, apple-icon.png, favicon.ico
  components/                      own components, each with its SCSS module
  resources/
    content.ts                     all site copy: person, home, about, work, blog, résumé
    site.ts                        production origin, navigation, profile links
    fonts.ts                       next/font setup
    theme.ts                       browser bar colour of each theme
  styles/
    globals.scss                   tokens, reset, base type, shared classes, print rules
    prose.scss                     article styles: headings, code, tables, images
  utils/
    utils.ts                       reads the MDX files and their frontmatter
    toc.ts                         heading ids and the "On this page" list
    formatDate.ts                  date formatting
    seo.ts                         metadata, canonical links, JSON-LD
    share.ts                       the list of share images
  assets/fonts/                    font files for the share images, with their licences
public/images/                     pictures used by posts and projects
```

## Content

Copy lives in `src/resources/content.ts`. About and the résumé read the same objects, so a fact
is changed once.

A post is an `.mdx` file in `src/app/blog/posts/`; a project is one in
`src/app/work/projects/`. The file name is the address.

| Field         | Used by  | Notes                                                    |
| ------------- | -------- | -------------------------------------------------------- |
| `title`       | both     | Printed as the page's `h1`                               |
| `publishedAt` | both     | A quoted `"YYYY-MM-DD"`. Anything else stops the build.  |
| `summary`     | both     | Lists, meta description, share preview                   |
| `tag`         | posts    | One label                                                |
| `images`      | projects | Paths under `public/`; the first is the cover            |
| `image`       | both     | Optional picture for share previews; see below           |
| `tags`        | projects | Stack labels                                             |
| `team`        | projects | `name`, `role`, `avatar`, `linkedIn`                     |
| `link`        | projects | Optional public address                                  |
| `featured`    | projects | `true` shows it as a case study, ahead of side projects  |

A new post or project gets its sitemap entry and its share image at the next build. A post
with `image`, or a project with `image` or `images`, is shared with that picture in place of
the drawn card, so it must be a landscape picture, about 1200 by 630.

## Rules

- **Public facts only.** What the site says about Deepak follows his public LinkedIn profile.
  No phone number and no home address, anywhere in the repo. The repo is public.
- **Changes reach `main` through a pull request.** Never push to `main`.
- **Client components must not import `@/resources`.** That would send the whole content file
  to the browser. Pass what they need as props from a server component, as the layout does for
  `Header`. `@/resources/theme` is the one exception: it holds two colours.
- **Write a CSS property once, without a vendor prefix.** The build adds the prefixes the
  browsers in `browserslist` need. When a property is written both ways the build keeps only
  one of them, which once left the navigation without its blur in Chrome and Firefox.
- **Heading ids are made in two places that must agree:** `extractToc` in `utils/toc.ts`
  (for the contents list) and `rehypeHeadings` in `components/mdx.tsx` (for the headings). Both
  use `createSlugger`. Change them together.
- **Dates are formatted from the string, never through `Date`.** A `Date` prints a different
  day depending on the reader's time zone, and the server and the browser then disagree.
- **One `h1` per page.** The page prints the title; a `#` heading in an MDX body is rendered
  as an `h2`.
- **Colours come from the tokens** in `globals.scss`, in both themes. Text keeps a contrast of
  at least 4.5:1 against its background, with the paper grain counted in.
- **Every route stays static.** Do not add a route that renders on request without a reason.
- **Motion is optional.** Scroll reveals are off under `prefers-reduced-motion`, and content
  must be readable if the script never runs.

## Things that are easy to get wrong

- The share images are drawn by Satori, which lays out with flexbox only: every element with
  more than one child needs `display: flex`.
- After deleting a route, run `rm -rf .next` before `pnpm typecheck`; the old route's generated
  types are still there.
- `pnpm start` keeps serving the build it started with. Restart it after `pnpm build`.
- Print styles are `@media print` blocks: the site-wide one near the end of `globals.scss` (light
  theme on white) and others beside what they style (`prose.scss` and the header, footer, article
  and résumé modules).
- The share images use only the fonts in `src/assets/fonts`. A title with characters they lack
  (Japanese, emoji) makes the build download a fallback, and prints empty boxes if that fails.
  Add a font file there before using such a title.

## Commits

Conventional commits, checked by commitlint: `type: subject`, with the types listed in
`commitlint.config.js`. Header 72 characters or fewer, subject in lower case with no full stop,
body lines 100 characters or fewer.
