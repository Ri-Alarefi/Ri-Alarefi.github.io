# ri-alarefi.github.io

Personal website of **Riad Al-Arefi** — IT systems, network operations and business systems.
Bilingual (English and Arabic, right-to-left), built with React and TypeScript, published with GitHub Pages.

Live: https://ri-alarefi.github.io · Arabic: https://ri-alarefi.github.io/?lang=ar

## Structure

```
src/
  content/       en.ts, ar.ts (all text), profile.ts (links, photo, certificates), types.ts
  components/    one file per section: Hero, About, Expertise, Work, Labs, Skills, Journey,
                 Certifications, Research, Contact, plus Nav, Trace, Topology, Footer
  effects/       GlowCursor and SwarmCursor from React Bits (see THIRD_PARTY_NOTICES.md)
  hooks/         media-query helpers (reduced motion, fine pointer)
  styles/        global.css — the design tokens and all section styles
public/          photo, favicon, social image, robots.txt, sitemap.xml
build.mjs        esbuild build: bundles src/ and copies public/ into dist/
```

To change any text, edit `src/content/en.ts` and `src/content/ar.ts`. Both files must match the
`Content` type in `types.ts`, so a section can't be left untranslated.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173, rebuilds on change
npm run build    # production build in dist/
npm run typecheck
```

## Publish

1. Create a public repository named exactly `Ri-Alarefi.github.io`.
2. Push this folder to the `main` branch.
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Each push to `main` runs `.github/workflows/deploy.yml`, builds the site and publishes it.

## Motion and accessibility

- The cursor effects run only with a mouse or trackpad on screens 900px and wider; they are off on touch devices.
- With *Reduce motion* turned on, the cursor effects are removed, the hero animation is skipped and the network drawing is static.
- Every effect layer ignores the pointer, so clicking, scrolling and selecting text work normally.
