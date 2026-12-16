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
| Prologue official Remotion preview render on Actions | see README for run link | |
| Full film (15 min) | ❌ | only the Prologue exists; `render-final` is gated by `coverage-check` and will fail until chapters cover 100 % |
| Lip-sync | ⚠️ | engine viseme mapping from text, timed to cue window; not phoneme-aligned to this voice |
| Audio mix | ⚠️ | narration full-scale; music ducked (−34 dB under speech, −26 dB in pauses as *initial gain constants*). Loudness not yet measured; phone/laptop check ❌ |
| Handheld share (target ≈20 %) | ❌ | not distributed over the film yet |
| Thumbnails | see README | |
| Human frame-by-frame review of final render | ❌ | mandatory, pending a final render |
