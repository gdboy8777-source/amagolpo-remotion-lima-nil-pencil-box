# AmaGolpo — Remotion film: লিমা ও নীল পেন্সিল বক্স

Repository: https://github.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box (public, branch `main`)

**Honest status:** this is a *production in progress*, not a finished film. The Remotion/FIXED-STYLE pipeline, narration analysis, beat map, SRT, validation and the four Actions workflows are in place; **only the Prologue (0:00–0:55 of 15:27) is animated.** See `docs/quality-control.md`.

## Verified outputs (GitHub Actions)
* validate: green on every pushed commit
* PREVIEW render (Prologue only, 960×540): https://github.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box/actions/runs/49811735801
* Thumbnails ×3 + comparison sheet: https://github.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box/actions/runs/49812971605 · committed copies in `deliverables/thumbnails/`
* Subtitles: `subtitles/amagolpo-lima.bn.srt` (also `deliverables/`)
* Release (preview assets): see Releases → `preview-prologue-v0.1` (pre-release, labelled PREVIEW)
* **No final 1920×1080 film exists.** `render-final` is gated by `scripts/coverage-check.ts` and fails until all chapters cover the narration.

## Layout
* `src/engine/` – primary FIXED STYLE engine (+ small documented extensions) · `src/film/` – film stories, chapters, Remotion root
* `docs/` – script, beat map CSV, storyboard, ARCHIVE_AUDIT, STYLE_LOCK, CONTINUITY_BIBLE, quality-control · `subtitles/` – `.srt`
* `scripts/` – audio analysis, subtitles, validation, QC · `.github/workflows/` – validate, render-preview, render-final, quality-check
* `src/Studio.tsx` – the Vite studio (`npm run build` → `dist/index.html`)

## Secrets (Actions) – never in source
`NARRATION_FILE_ID`, `MUSIC_FILE_ID` (Drive file ids; media is fetched at run-time, **not committed**), `GH_TOKEN` (stored per brief; workflows use the least-privilege `GITHUB_TOKEN`).

## Run
Actions → **render-preview** (workflow_dispatch) → artifact `PREVIEW-…`. **render-final** only runs when chapters cover the whole narration.
Local (light checks only, no full renders): `npx tsx scripts/analyze-audio.ts work/narration.wav && npx tsx scripts/build-subtitles.ts && npx tsx scripts/validate.ts`
