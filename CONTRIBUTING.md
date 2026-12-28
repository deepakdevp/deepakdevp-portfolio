# Contributing

This is a personal site, so most changes are Deepak's own. A fix for a typo, a broken link or a
bug is welcome: open an issue or a pull request.

## Set up

You need Node 20.9 or newer and pnpm.

```bash
git clone https://github.com/deepakdevp/deepakdevp-portfolio.git
cd deepakdevp-portfolio
pnpm install
pnpm dev
```

The site is at http://localhost:3000. No environment variables are required.

## Checks

```bash
pnpm typecheck      # TypeScript
pnpm lint           # Biome lint
pnpm format:check   # Biome format; `pnpm format` fixes it
pnpm build          # every page must prerender
```

husky runs Biome and the type check on staged files before each commit, and commitlint on the
commit message. There is no test suite; for a visual change, look at the page in the light and
the dark theme at a phone width and a desktop width.

## Commit messages

[Conventional commits](https://www.conventionalcommits.org/), enforced by commitlint:

```
type: subject in lower case, no full stop

Optional body. Say what changed and why.
```

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`,
  `revert`
- Header: 72 characters or fewer
- Body and footer lines: 100 characters or fewer

## Pull requests

1. Branch from `main`.
2. Keep the change to one subject.
3. Make sure the four checks above pass.
4. Open a pull request against `main` and say what you changed and how you checked it.

Nothing is pushed to `main` directly. Vercel builds a preview for every pull request and deploys
`main` to production.

## Code and content

[CLAUDE.md](./CLAUDE.md) describes where things are, the frontmatter of posts and projects, and
the rules the code follows (static pages, design tokens, dates, heading ids, accessibility).
