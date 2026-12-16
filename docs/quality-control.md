# QUALITY CONTROL REPORT (living document)
Status legend: ✅ verified · ⚠️ partially · ❌ not done

| Check | Status | Evidence / note |
|---|---|---|
| Public repo, default branch `main` | ✅ | verified via GitHub API (`visibility: public`) |
| Primary engine baseline build + tsc before edits | ✅ | bootstrap commit |
| Narration analysed (927.28 s, 24 kHz mono WAV) | ✅ | `scripts/analyze-audio.ts` |
| Sentence alignment | ⚠️ | DP over energy-detected pauses. Independent check: the four "———" section breaks land on the four longest pauses (≤0.1 s). Within sections, individual sentences can drift by ~1–2 s (e.g. unit 102 got 0.4 s). **A word-level ASR/forced-alignment pass is still required** before the full film. |
| SRT | ⚠️ | `subtitles/amagolpo-lima.bn.srt`, 281 cues, no overlaps (validator). Timing inherits the alignment accuracy above. |
| Prologue compiled against cues | ✅ | 0 engine issues, every line has an audio cue (`scripts/film-check.ts`) |
| Prologue frames reviewed (stills) | ⚠️ | style/outline/staging reviewed on 4 local stills; local rasteriser lacks a Bengali font so bubble text could not be proof-read there → **Bengali text must be checked on the Actions stills** |
| Prologue official Remotion preview render on Actions | ✅ | run https://github.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box/actions/runs/49811735801 — 960×540 (scale 0.5) H.264/AAC, 55.083 s = 1652 frames, metadata QC PASS. **PREVIEW, not final.** Bengali bubble text proof-read on the runner's stills (frames 60, 560): correct glyphs, exact script text, word-by-word reveal, bubble above heads. |
| Full film (15 min) | ❌ | only the Prologue exists; `render-final` is gated by `coverage-check` and will fail until chapters cover 100 % |
| Lip-sync | ⚠️ | engine viseme mapping from text, timed to cue window; not phoneme-aligned to this voice |
| Audio mix | ⚠️ | narration full-scale; music ducked (−34 dB under speech, −26 dB in pauses as *initial gain constants*). Loudness not yet measured; phone/laptop check ❌ |
| Handheld share (target ≈20 %) | ❌ | not distributed over the film yet |
| Thumbnails (3) + sheet | ✅ | run https://github.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box/actions/runs/49812971605; 1280×720 asserted in CI; Bengali text proof-read on the rendered PNGs (আজ যাস না! · পরীক্ষার সকাল… · কাউরে কইস না · বক্সের ভেতরে কী ছিল? · লিমা · ৭); faces unobstructed; no spoilers. Recommended: **A**. |
| Human frame-by-frame review of final render | ❌ | mandatory, pending a final render |

## Known visual defects in the Prologue (not hidden)
* Mother stands in front of the door's left leaf but the door is only partly blocked; no outstretched-arm blocking gesture exists in the engine.
* Lima's "open" gesture raises one arm stiffly (engine gesture); no tear drops available for "চোখে পানি আছিল" (narration says she was *not* crying – acceptable).
* Room is the engine's night-lamp interior standing in for a dark rain morning.
* Camera is the engine's auto camera at handheld 0.3; no authored shot design yet (the repair archive's stable-camera work is not yet ported).
* Music/narration levels are constants, not yet measured (LUFS) and not yet checked on phone/laptop speakers.
