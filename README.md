# chris-egan

Personal site for Christopher Egan — live at [chris-egan.dev](https://www.chris-egan.dev).

Built with Vite, React 19, TypeScript and Tailwind v4. Deployed on Vercel: every push to `main` goes live.

## Develop

```sh
npm ci
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run lint
```

## Where things live

- `src/pages/` — one file per route (`/`, `/projects`, `/projects/:slug`, `/experience`, `/hobbies`, 404)
- `src/data/projects.ts` — all project content (grid + detail pages)
- `src/data/experience.ts` — experience entries (keep in sync with the résumé)
- `src/config/constants.ts` — name, contact links, nav links
- `public/resume.pdf` — the résumé linked from the home page
- `public/hobbies/`, `public/projects/` — images and videos

## AI / crawler files

`/llms.txt` and `/sitemap.xml` are generated at build time by `seo-files.ts` from
`src/data/` and `src/config/constants.ts`, so they update automatically when
projects or experience change. `public/robots.txt` allows all crawlers.

## Adding media

Keep photos under ~1400px on the long edge and export videos as H.264 `.mp4`
(no `.mov`), ideally under ~5 MB, so pages stay fast on phones.
