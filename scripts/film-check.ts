import { compile } from "../src/engine/timeline";
import { CHAPTERS, cuesFor } from "../src/film/chapters";
for (const c of Object.values(CHAPTERS)) {
  const tl = compile(c.storyKey, c.seed, { audio: cuesFor(c) });
  console.log(`${c.id}: ${tl.duration}f (window ${c.to - c.from}f) · ${tl.lines.length} lines · ${tl.narr.length} narr · issues ${tl.issues.length} · sync drifts ${tl.sync.length}`);
  tl.issues.forEach((i) => console.log("  issue", i.level, i.msg));
  tl.sync.forEach((s) => console.log("  sync ", s.what, "frame", s.frame, "drift", s.drift));
  const lastCue = Math.max(...cuesFor(c).cues.map((q) => q.end));
  if (lastCue > c.to - c.from) { console.error("last cue beyond chapter window"); process.exitCode = 1; }
  if (tl.lines.some((l) => !l.cue)) { console.error("a line has no audio cue"); process.exitCode = 1; }
}
