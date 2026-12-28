# deepakdevp.dev

Source of [deepakdevp.dev](https://www.deepakdevp.dev), the personal site of Deepak Dev Panwar:
selected work, writing, an about page and a résumé that prints to PDF.

![The home page](docs/preview.jpg)

## Stack

- Next.js 16 (App Router), React 19 and TypeScript
- SCSS modules and CSS custom properties, with no UI library
- Posts and case studies in MDX (`next-mdx-remote`, `remark-gfm`), with code highlighted at
  build time by Shiki
- Biome for linting and formatting; husky, lint-staged and commitlint on every commit
- Every page is static. Vercel deploys `main` to production.

## Run it

You need Node 20.9 or newer and pnpm. No environment variables are required.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

The checks that run before a merge:

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

## Where things are

| What                                   | Where                                             |
| -------------------------------------- | ------------------------------------------------- |
| All site copy                          | `src/resources/content.ts`                        |
| Production origin and navigation       | `src/resources/site.ts`                           |
| Fonts                                  | `src/resources/fonts.ts`                          |
| Colours, spacing and shared classes    | `src/styles/globals.scss`                         |
| Article styles                         | `src/styles/prose.scss`                           |
| Posts                                  | `src/app/blog/posts/*.mdx`                        |
| Projects and case studies              | `src/app/work/projects/*.mdx`                     |
| Images used by posts and projects      | `public/images/`                                  |
| Share images, drawn at build time      | `src/utils/share.ts`, `src/app/og/[...path]/`     |
| Metadata and structured data           | `src/utils/seo.ts`                                |

## Add a post or a project

Add an `.mdx` file to `src/app/blog/posts/` or `src/app/work/projects/`. The file name becomes
the address. It appears in the lists, the sitemap and gets its own share image at the next build.

```mdx
---
title: "The title"
publishedAt: "2026-03-08"
summary: "One or two sentences for the list and the share preview."
tag: "RAG & Retrieval"
---
```

Projects take `images`, `tags`, `team`, `link` and `featured` instead of `tag`; a featured
project is shown as a case study. [CLAUDE.md](./CLAUDE.md) has the details and the rules the
code follows, and [CONTRIBUTING.md](./CONTRIBUTING.md) covers commits and pull requests.

## Credits and licence

The site started from Once UI's
[Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template, which is under
CC BY-NC 4.0 (see [LICENSE](./LICENSE)). Its components and styles have since been replaced with
the site's own.

The typefaces are Instrument Serif, Geist and Geist Mono, all under the SIL Open Font License.
The licence texts sit beside the font files in `src/assets/fonts/`.

The writing, the case studies and the images are Deepak's own.

## Contact

- [LinkedIn](https://www.linkedin.com/in/deepak-dev-panwar-166187135/)
- [GitHub](https://github.com/deepakdevp)
- [deepakdevp@gmail.com](mailto:deepakdevp@gmail.com)
