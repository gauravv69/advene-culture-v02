# Testing
Executed: `npx tsc -b`, `npx eslint src`, `npm run build` (all passed).
NOT executed (no browser available): scroll forward/back, scene transitions, resize/orientation, reduced motion, overflow, mobile layout, console errors, 60fps.
Manual checklist: scrub the whole page both directions; confirm no scene stays invisible; check timecode reverses; resize at 390/768/1440px; enable prefers-reduced-motion; check the mosaic (scene 10) and final wordmark; tune pacing in `experience.config.ts`.
