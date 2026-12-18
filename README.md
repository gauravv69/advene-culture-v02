# ADVENE CULTURE — v2 (scroll-driven brand film)
React 18 + TypeScript (strict) + Vite + Tailwind 4 + GSAP 3 (ScrollTrigger, SplitText, @gsap/react).
```
npm ci && npm run dev      # develop
npm run typecheck && npm run lint && npm run build && npm run preview
```
One pinned 100svh stage; one master GSAP timeline (1 unit = 1vh of scroll) is scrubbed by ScrollTrigger (scrub 0.8). Twelve scenes live in `src/scenes`, each exporting a markup component and a `build*` timeline function; `src/lib/experienceController.ts` composes them. Timecode, chapter and overlay tone are written straight to the DOM (no React re-renders per frame).
Fonts are bundled locally via @fontsource (OFL licences in `public/fonts`). Colours are CSS tokens in `src/styles/index.css`.
Contact: WhatsApp +91 99232 00206 and Instagram @adveneculture (from the existing site). No form is included; the CTA is a WhatsApp link.
## Known limitations — read before launch
- **Imagery is placeholder.** The build sandbox could not download images from adveneculture.vercel.app, so all photography, the model cutout and the mockups are generated SVG stand-ins, labelled "illustrative". See `docs/ASSET_GUIDE.md`.
- **Browser testing was NOT performed** (no browser in the build sandbox). Only `tsc`, `eslint` and `vite build` were run. See `docs/TESTING.md`.
- Lenis is not used (native scroll kept). Scene 5 overlay contrast is a compromise across four bands.
