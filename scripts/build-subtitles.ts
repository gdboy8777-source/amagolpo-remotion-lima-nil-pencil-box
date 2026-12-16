// Builds the separate (never burned-in) Bengali .srt from public/data/alignment.json
import fs from "node:fs";
const al = JSON.parse(fs.readFileSync("public/data/alignment.json", "utf8"));
const MAX = 64; // characters per cue (2 lines max, ~32 each)
const ts = (s: number) => { const ms = Math.round(s * 1000); const p = (n: number, w = 2) => String(n).padStart(w, "0"); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const wrap = (t: string) => { // balance into ≤2 lines at a space
  if (t.length <= 34) return t;
  const mid = t.length / 2; let best = -1;
  for (let i = 0; i < t.length; i++) if (t[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return best < 0 ? t : t.slice(0, best) + "\n" + t.slice(best + 1);
};
const cues: { s: number; e: number; t: string }[] = [];
for (const u of al.units) {
  const text: string = u.text.trim();
  const words = text.split(/\s+/);
  const chunks: string[] = []; let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > MAX && cur) { chunks.push(cur); cur = w; } else cur = (cur + " " + w).trim();
    if (/[,—]$/.test(cur) && cur.length > MAX * 0.6) { chunks.push(cur); cur = ""; }
  }
  if (cur) chunks.push(cur);
  const tot = chunks.reduce((a, c) => a + c.length, 0);
  let t = u.s;
  chunks.forEach((c, i) => { const d = (u.e - u.s) * (c.length / tot); cues.push({ s: t, e: i === chunks.length - 1 ? u.e : t + d, t: c }); t += d; });
}
// enforce min duration / no overlap
for (let i = 0; i < cues.length; i++) { const nx = cues[i + 1]; if (cues[i].e - cues[i].s < 0.7) cues[i].e = Math.min(cues[i].s + 0.7, nx ? nx.s - 0.02 : 1e9); if (nx && cues[i].e > nx.s - 0.01) cues[i].e = nx.s - 0.01; }
fs.writeFileSync("subtitles/amagolpo-lima.bn.srt", cues.map((c, i) => `${i + 1}\n${ts(c.s)} --> ${ts(c.e)}\n${wrap(c.t)}\n`).join("\n"), "utf8");
console.log("wrote subtitles/amagolpo-lima.bn.srt", cues.length, "cues");
