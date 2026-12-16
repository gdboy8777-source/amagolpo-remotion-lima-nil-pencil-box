// Narration analysis: reads the master WAV, finds speech/pause structure, aligns script sentences to it.
// usage: tsx scripts/analyze-audio.ts work/narration.wav  → public/data/alignment.json + docs/narration-beat-map.csv
import fs from "node:fs";
import { segmentSpeech } from "../src/engine/audio";
import { loadUnits, weight } from "./lib/script";

const wavPath = process.argv[2] ?? "work/narration.wav";
const FPS = 30;
const buf = fs.readFileSync(wavPath);
if (buf.toString("ascii", 0, 4) !== "RIFF") throw new Error("not a RIFF/WAV file");
// locate fmt + data chunks
let o = 12, sr = 0, ch = 1, bits = 16, dataOff = 0, dataLen = 0;
while (o < buf.length - 8) {
  const id = buf.toString("ascii", o, o + 4), sz = buf.readUInt32LE(o + 4);
  if (id === "fmt ") { ch = buf.readUInt16LE(o + 10); sr = buf.readUInt32LE(o + 12); bits = buf.readUInt16LE(o + 22); }
  if (id === "data") { dataOff = o + 8; dataLen = Math.min(sz, buf.length - dataOff); break; }
  o += 8 + sz + (sz & 1);
}
if (bits !== 16) throw new Error("expected 16-bit PCM");
const n = Math.floor(dataLen / 2 / ch);
const samples = new Float32Array(n);
for (let i = 0; i < n; i++) samples[i] = buf.readInt16LE(dataOff + i * 2 * ch) / 32768;
const duration = n / sr;

const { segments } = segmentSpeech(samples, sr, { minPause: 0.18, minSpeech: 0.1 });
console.log(`audio ${duration.toFixed(2)}s @${sr}Hz · ${segments.length} speech segments · first speech ${segments[0].s.toFixed(2)}s · last end ${segments.at(-1)!.e.toFixed(2)}s`);

// ---- candidate boundaries: pause midpoints (cheap) + synthetic points inside speech (expensive)
type Cand = { t: number; pause: number; cost: number };
const cands: Cand[] = [{ t: segments[0].s, pause: 0, cost: 0 }];
for (let i = 0; i < segments.length - 1; i++) {
  const gap = segments[i + 1].s - segments[i].e;
  cands.push({ t: (segments[i].e + segments[i + 1].s) / 2, pause: gap, cost: 0 });
  for (let t = segments[i + 1].s + 0.4; t < segments[i + 1].e - 0.4 && false; t += 0.4) cands.push({ t, pause: 0, cost: 1 });
}
const speechEnd = segments.at(-1)!.e;
cands.push({ t: speechEnd, pause: 0, cost: 0 });
// synthetic mid-speech points (so two sentences can live inside one pause-free run)
const synth: Cand[] = [];
for (const sg of segments) for (let t = sg.s + 0.5; t < sg.e - 0.5; t += 0.35) synth.push({ t, pause: 0, cost: 1.2 });
const all = [...cands, ...synth].sort((a, b) => a.t - b.t);

const units = loadUnits();
const W = units.map((u) => weight(u.text));
const totalW = W.reduce((a, b) => a + b, 0);
const spokenSpan = speechEnd - segments[0].s;
const rate = spokenSpan / totalW; // seconds per weight unit, incl. pauses
console.log(`${units.length} units, weight ${totalW.toFixed(0)}, ${rate.toFixed(4)} s/weight`);

// ---- DP: choose boundary index b_k (k=0..N), b_0 = first, b_N = last; maximise fit
const N = units.length, M = all.length;
const INF = 1e18;
const WIN = Math.ceil(70 / 0.05); // search window in candidates is time-based below
const dp: Float64Array[] = Array.from({ length: N + 1 }, () => new Float64Array(M).fill(INF));
const back: Int32Array[] = Array.from({ length: N + 1 }, () => new Int32Array(M).fill(-1));
dp[0][0] = 0;
const cum: number[] = [0]; W.forEach((w) => cum.push(cum[cum.length - 1] + w));
for (let k = 1; k <= N; k++) {
  const exp = W[k - 1] * rate;
  const brk = units[k - 1].breakBefore; // pause expected before this unit
  let lo = 0;
  for (let c = 1; c < M; c++) {
    // predecessor must be earlier; limit window to ±(expected*3+8s)
    const maxSpan = exp * 3 + 8;
    while (all[c].t - all[lo].t > maxSpan) lo++;
    let best = INF, bi = -1;
    for (let p = lo; p < c; p++) {
      if (dp[k - 1][p] >= INF) continue;
      const dur = all[c].t - all[p].t;
      if (dur < 0.25) continue;
      const rel = (dur - exp) / (exp * 0.6 + 0.6);
      let cost = dp[k - 1][p] + rel * rel;
      if (cost < best) { best = cost; bi = p; }
    }
    if (bi >= 0) {
      // boundary quality: reward ending the sentence on a real pause, bonus for long pauses at section/para breaks
      const nextBrk = k < N ? units[k].breakBefore : "none";
      let bonus = all[c].cost;
      const need = nextBrk === "section" ? 1.0 : nextBrk === "para" ? 0.45 : 0.25;
      bonus += all[c].pause >= need ? -0.6 - Math.min(all[c].pause, 2) * 0.5 : 0.4;
      dp[k][c] = best + bonus;
      back[k][c] = bi;
    }
  }
}
let endC = M - 1;
// final boundary must be near the end: take best among last 40 candidates
let bestEnd = INF;
for (let c = Math.max(1, M - 400); c < M; c++) if (all[c].t > speechEnd - 4 && dp[N][c] < bestEnd) { bestEnd = dp[N][c]; endC = c; }
const bounds: number[] = new Array(N + 1);
let c = endC;
for (let k = N; k >= 0; k--) { bounds[k] = c; c = back[k][c]; if (k > 0 && c < 0) throw new Error("DP failed at " + k); }
const rows = units.map((u, i) => {
  const s = all[bounds[i]].t, e = all[bounds[i + 1]].t;
  return { ...u, s: +s.toFixed(3), e: +e.toFixed(3), sf: Math.round(s * FPS), ef: Math.round(e * FPS) };
});
// tighten each unit to actual speech inside its window (remove leading/trailing silence)
for (const r of rows) {
  const inside = segments.filter((g) => g.e > r.s + 0.02 && g.s < r.e - 0.02);
  if (inside.length) { r.s = +Math.max(r.s, inside[0].s - 0.04).toFixed(3); r.e = +Math.min(r.e, inside.at(-1)!.e + 0.08).toFixed(3); r.sf = Math.round(r.s * FPS); r.ef = Math.round(r.e * FPS); }
}
fs.mkdirSync("public/data", { recursive: true });
fs.writeFileSync("public/data/alignment.json", JSON.stringify({ audio: { file: "narration.wav", sampleRate: sr, duration, durationFrames: Math.ceil(duration * FPS), fps: FPS }, segments, units: rows }, null, 1));
const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
fs.writeFileSync("docs/narration-beat-map.csv", "id,section,para,start_s,end_s,start_frame,end_frame,kind,text\n" + rows.map((r) => [r.id, r.section, r.para, r.s, r.e, r.sf, r.ef, r.quoted ? "dialogue" : "narration", esc(r.text)].join(",")).join("\n") + "\n");
// diagnostics
const devs = rows.map((r) => (r.e - r.s) / (weight(r.text) * rate));
console.log("duration ratio (actual/expected) p5/p50/p95:", [0.05, 0.5, 0.95].map((q) => devs.slice().sort((a, b) => a - b)[Math.floor(q * devs.length)].toFixed(2)).join(" / "));
const longPauses = segments.slice(1).map((g, i) => ({ at: segments[i].e, gap: g.s - segments[i].e })).filter((x) => x.gap > 1.2);
console.log("pauses >1.2s:", longPauses.map((p) => `${p.at.toFixed(1)}s(${p.gap.toFixed(1)})`).join(" "));
console.log("section starts:", rows.filter((r) => r.breakBefore === "section").map((r) => `${r.s.toFixed(1)}s`).join(" "));
