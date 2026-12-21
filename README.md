# ushabti.io

Source for [ushabti.io](https://ushabti.io), the site of the Ushabti studio. Built with [Astro](https://astro.build) as a static site and published to GitHub Pages.

## Develop

Needs Node 22.23.4 or later (the minimum Astro 7.5 declares in its `engines` field).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # astro check, then a static build in dist/
npm run preview  # serve dist/
```

## Layout

| Path | Holds |
|---|---|
| `src/data/projects.ts` | Every project's copy, status, links and quick start. Update a status here when a project releases. |
| `src/data/site.ts` | Tagline, description and contact links |
| `src/pages/` | Home, one page per project (`[project].astro`), About, Share an idea, 404 |
| `src/styles/tokens.css` | Brand tokens (Gilded Slate), copied from the brand kit; dark by default, light with `data-theme="light"` |
| `src/assets/` | Logo and glyph SVGs from the brand kit, inlined at build time |
| `public/` | `CNAME`, favicon, avatar and social card |
| `docs/launch.md` | One-time Pages and DNS setup |

Fonts (Space Grotesk, Work Sans, JetBrains Mono) are self-hosted through Fontsource, so the site makes no third-party requests.

## Deploy

`.github/workflows/deploy.yml` builds every pull request and deploys `main` to GitHub Pages. First-time setup is in [docs/launch.md](docs/launch.md).
