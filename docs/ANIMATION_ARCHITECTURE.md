# Animation architecture
- `config/experience.config.ts`: scene order, scroll length (vh), overlay tone segments, `hidePrev` (when the previous scene is hidden after the next appears).
- `lib/experienceController.ts`: builds the master timeline, sets scene visibility at scene starts (reversible), pins and scrubs, updates timecode/chapter/tone via refs.
- Each scene: `(ctx) => void` adds tweens at `at + fraction * dur`. Use `gsap.matchMedia` flag `mobile` for simplified variants (fewer mosaic columns, flatter perspective).
- Cleanup: `useGSAP` + `matchMedia.revert()` kills ScrollTrigger, timeline and SplitText. Fonts awaited before build; refresh on window load.
- To retime: change `vh` values. To add a scene: create component + builder, register in `scenes/index.ts`, `ExperienceStage.tsx` and config.
