import { useMemo, useState } from "react";
import Studio from "./Studio";
import al from "../public/data/alignment.json";

const REPO = "https://github.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box";
const RAW = "https://raw.githubusercontent.com/gdboy8777-source/amagolpo-remotion-lima-nil-pencil-box/main";
const PROLOGUE_LAST_UNIT = 14;
const total = al.audio.duration as number;
const built = al.units[PROLOGUE_LAST_UNIT].e as number;
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type St = "ok" | "part" | "todo";
const CHECKS: { t: string; s: St; n: string }[] = [
  { t: "Public GitHub repository (main)", s: "ok", n: "created & verified via API" },
  { t: "Primary FIXED STYLE engine imported, baseline build/tsc", s: "ok", n: "unchanged core + 4 small documented extensions" },
  { t: "Narration analysed (15:27 · 24 kHz WAV)", s: "ok", n: "pauses, 461 speech segments" },
  { t: "Sentence alignment (244 units)", s: "part", n: "DP over pauses; section breaks verified, per-sentence drift ~1–2 s possible → needs word-level ASR pass" },
  { t: "Bengali .srt (separate file)", s: "part", n: "281 cues, no overlaps; timing inherits alignment accuracy" },
  { t: "Prologue 0:00–0:55 animated + rendered on Actions", s: "ok", n: "official Remotion render, 960×540 PREVIEW, Bengali glyphs verified" },
  { t: "Three Bengali thumbnails + comparison sheet", s: "ok", n: "1280×720, rendered by Remotion Still on Actions" },
  { t: "Sections 1–5 (0:55–15:27) — scenes, actions, acting", s: "todo", n: "classroom, tailor shop, tin-roof exterior, sewing, writing, money, tears… not built" },
  { t: "Final 1920×1080 render, audio mix, SFX", s: "todo", n: "render-final is gated: refuses to run until chapters cover 100 % of the narration" },
  { t: "Archive repairs (stable camera, Building, hand actions)", s: "todo", n: "audited, deferred — see docs/ARCHIVE_AUDIT.md" },
];
const ICON: Record<St, string> = { ok: "✓", part: "◐", todo: "○" };
const COL: Record<St, string> = { ok: "text-emerald-300 border-emerald-400/40", part: "text-amber-300 border-amber-400/40", todo: "text-rose-300 border-rose-400/40" };

const SECTIONS = [
  { n: "P", from: 0, to: 55, t: "দরজার সামনে — পরীক্ষার সকাল", st: "built" },
  { n: "1", from: 55, to: 303.6, t: "বাড়ি, স্কুল, প্রথম মাসিক, ওড়না বাঁশের আড়ালে", st: "todo" },
  { n: "2", from: 303.6, to: 489, t: "কামাই, প্যাডের প্যাকেট, শাহানা আপার আসা", st: "todo" },
  { n: "3", from: 489, to: 608.4, t: "পরীক্ষার রুটিন, বৃষ্টি, আটকানো দরজা", st: "todo" },
  { n: "4", from: 608.4, to: 738.7, t: "খাতা ফেরত, পেন্সিল বক্স, একশো চল্লিশ টাকা", st: "todo" },
  { n: "5", from: 738.7, to: total, t: "দর্জির দোকান, মনি, আলমারির ওপর বক্স", st: "todo" },
];

function Status() {
  const pct = (built / total) * 100;
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-widest text-amber-300">Production status — honest report</p>
        <h2 className="mt-2 text-3xl font-bold">লিমা ও নীল পেন্সিল বক্স</h2>
        <p className="mt-2 max-w-3xl text-stone-300">The film pipeline, narration timing, subtitles, thumbnails and the first animated chapter are real and verified. <b className="text-amber-200">The rest of the film (≈ {mmss(total - built)} of {mmss(total)}) is not animated yet.</b> Nothing here is the final film.</p>
        <div className="mt-5 h-5 overflow-hidden rounded-full bg-black/40">
          <div className="h-full bg-gradient-to-r from-amber-400 to-rose-400" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-stone-400">{mmss(built)} animated of {mmss(total)} narration ({pct.toFixed(1)} %) · {Math.round(total * 30).toLocaleString()} frames @ 30 fps</p>
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        {CHECKS.map((c) => (
          <div key={c.t} className={`flex gap-3 rounded-xl border bg-black/20 p-4 ${COL[c.s]}`}>
            <span className="text-xl leading-none">{ICON[c.s]}</span>
            <div><p className="font-semibold text-stone-100">{c.t}</p><p className="text-sm text-stone-400">{c.n}</p></div>
          </div>
        ))}
      </section>

      <section>
        <h3 className="mb-3 text-xl font-bold">Film structure on the master timeline</h3>
        <div className="flex h-14 overflow-hidden rounded-xl border border-white/10 text-xs">
          {SECTIONS.map((s) => (
            <div key={s.n} style={{ width: `${((s.to - s.from) / total) * 100}%`, minWidth: 28 }} className={`flex items-center justify-center border-r border-black/40 ${s.st === "built" ? "bg-emerald-500/70 text-black" : "bg-stone-700/70"}`} title={`${s.t} · ${mmss(s.from)}–${mmss(s.to)}`}>{s.n}</div>
          ))}
        </div>
        <ul className="mt-3 space-y-1 text-sm text-stone-300">
          {SECTIONS.map((s) => <li key={s.n}><b className="text-amber-200">{s.n}</b> · {mmss(s.from)}–{mmss(s.to)} · {s.t} {s.st === "built" ? <em className="text-emerald-300">— built</em> : <em className="text-stone-500">— not built</em>}</li>)}
        </ul>
      </section>

      <section>
        <h3 className="mb-3 text-xl font-bold">Thumbnails (1280×720, originals — not video frames)</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {[["A", "Close-up · আজ যাস না!", "Recommended"], ["B", "Door standoff · কাউরে কইস না", ""], ["C", "Mystery object · বক্সের ভেতরে কী ছিল?", ""]].map(([k, t, r]) => (
            <figure key={k} className={`overflow-hidden rounded-xl border ${r ? "border-amber-400" : "border-white/10"} bg-black/30`}>
              <img src={`${RAW}/deliverables/thumbnails/Thumb-${k}.png`} alt={t} className="aspect-video w-full object-cover" loading="lazy" />
              <figcaption className="p-3 text-sm text-stone-300">{k} · {t} {r && <b className="text-amber-300">★ {r}</b>}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <p className="text-sm text-stone-400">Source of truth: <a className="text-amber-300 underline" href={REPO} target="_blank">{REPO}</a> · all renders run on GitHub Actions.</p>
    </div>
  );
}

function BeatMap() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => al.units.filter((u) => !q || u.text.includes(q) || String(u.id) === q), [q]);
  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-2xl font-bold">Narration beat map</h2>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="খুঁজুন / unit id" className="ml-auto w-64 rounded-lg border border-white/20 bg-black/30 px-3 py-2 text-sm outline-none focus:border-amber-300" />
      </div>
      <p className="mb-3 text-sm text-stone-400">{rows.length} of {al.units.length} units · sentence-level alignment (see QC report for accuracy limits)</p>
      <div className="overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/10 text-stone-300"><tr><th className="p-2">#</th><th className="p-2">Time</th><th className="p-2">Frames</th><th className="p-2">Text</th><th className="p-2">Visual</th></tr></thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} className="border-t border-white/5 odd:bg-white/[0.03]">
                <td className="p-2 text-stone-500">{u.id}</td>
                <td className="whitespace-nowrap p-2 text-amber-200">{mmss(u.s)}.{String(Math.round((u.s % 1) * 10))}–{mmss(u.e)}</td>
                <td className="whitespace-nowrap p-2 text-stone-500">{u.sf}–{u.ef}</td>
                <td className="p-2 text-stone-100">{u.text}</td>
                <td className="p-2">{u.id <= PROLOGUE_LAST_UNIT ? <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300">animated</span> : <span className="rounded bg-stone-600/30 px-2 py-0.5 text-stone-400">pending</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<"status" | "beats" | "studio">("status");
  const T = (k: typeof tab, l: string) => (
    <button onClick={() => setTab(k)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tab === k ? "bg-amber-300 text-stone-900" : "text-stone-300 hover:bg-white/10"}`}>{l}</button>
  );
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#241a31] to-[#15101c] text-stone-100">
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-white/10 bg-[#1d1526]/90 px-6 py-3 backdrop-blur">
        <span className="text-lg font-extrabold tracking-wide text-amber-300">AmaGolpo</span>
        <span className="text-sm text-stone-400">Remotion production console</span>
        <nav className="ml-auto flex gap-1">{T("status", "Status")}{T("beats", "Beat map")}{T("studio", "Style engine studio")}</nav>
      </header>
      {tab === "status" && <Status />}
      {tab === "beats" && <BeatMap />}
      {tab === "studio" && <div className="bg-white text-black"><Studio /></div>}
    </div>
  );
}
