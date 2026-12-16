// Automated project validation (CI). Human visual inspection remains a separate mandatory step.
import fs from "node:fs";
const errs: string[] = [], ok = (m: string) => console.log("✓", m);
const need = ["docs/script.txt", "docs/narration-beat-map.csv", "public/data/alignment.json", "subtitles/amagolpo-lima.bn.srt", "docs/ARCHIVE_AUDIT.md", "docs/STYLE_LOCK.md", "docs/CONTINUITY_BIBLE.md", "docs/storyboard.md"];
for (const f of need) fs.existsSync(f) ? ok("file " + f) : errs.push("missing " + f);
if (fs.existsSync("public/data/alignment.json")) {
  const al = JSON.parse(fs.readFileSync("public/data/alignment.json", "utf8"));
  let prev = -1;
  for (const u of al.units) { if (u.s < prev - 0.001) errs.push(`unit ${u.id} starts before previous ends`); if (u.e <= u.s) errs.push(`unit ${u.id} non-positive duration`); prev = u.e; }
  if (al.units.at(-1).e > al.audio.duration + 0.05) errs.push("last unit beyond audio end");
  ok(`alignment: ${al.units.length} units monotonic, audio ${al.audio.duration.toFixed(2)}s`);
}
if (fs.existsSync("subtitles/amagolpo-lima.bn.srt")) {
  const blocks = fs.readFileSync("subtitles/amagolpo-lima.bn.srt", "utf8").trim().split(/\n\n+/);
  const p = (s: string) => { const m = s.match(/(\d+):(\d+):(\d+),(\d+)/)!; return +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000; };
  let prevEnd = 0;
  blocks.forEach((b, i) => { const [, t] = b.split("\n"); const [a, e] = t.split(" --> ").map(p); if (a < prevEnd - 0.001) errs.push(`srt cue ${i + 1} overlaps`); if (e - a < 0.5) errs.push(`srt cue ${i + 1} too short`); if (e - a > 9) errs.push(`srt cue ${i + 1} too long (${(e - a).toFixed(1)}s)`); prevEnd = e; });
  ok(`srt: ${blocks.length} cues, no overlaps`);
}
const tok = /github_pat_[A-Za-z0-9_]{20,}|ghp_[A-Za-z0-9]{20,}/;
const scan = (d: string) => { for (const n of fs.readdirSync(d)) { if (["node_modules", ".git", "dist", "out", "work"].includes(n)) continue; const p = d + "/" + n; const st = fs.statSync(p); if (st.isDirectory()) scan(p); else if (st.size < 2e6 && /\.(ts|tsx|json|md|yml|yaml|sh|csv|txt|html|css)$/.test(n) && tok.test(fs.readFileSync(p, "utf8"))) errs.push("possible secret in " + p); } };
scan("."); ok("secret scan");
if (errs.length) { console.error("\nFAIL:\n" + errs.map((e) => " ✗ " + e).join("\n")); process.exit(1); }
console.log("\nvalidation passed");
