// Three ORIGINAL thumbnail illustrations (1280×720). Built from the FIXED STYLE character renderer + purpose-drawn backgrounds/props.
// They are NOT video frames: composition, scale, backgrounds and props are designed here.
import React, { useMemo } from "react";
import { compile } from "../../engine/timeline";
import { frameOf } from "../../engine/perform";
import { CharacterView } from "../../engine/CharacterView";

const INK = "#2b1d33", CREAM = "#fffaf0", GOLD = "#f2b84b", RED = "#d9503f";
const FONT = "'Hind Siliguri', 'Noto Sans Bengali', sans-serif";
export const TW = 1280, TH = 720;

const useActors = (frame: number) => useMemo(() => {
  const tl = compile("film-prologue", 7);
  const fd = frameOf(tl, frame);
  return Object.fromEntries(fd.actors.map((a) => [a.id, a]));
}, [frame]);

/** place actor so that scene point (ax, ay) lands on (tx, ty) at scale k */
const Place: React.FC<{ a: any; ax: number; ay: number; tx: number; ty: number; k: number; f: number }> = ({ a, ax, ay, tx, ty, k, f }) => (
  <g transform={`translate(${tx} ${ty}) scale(${k}) translate(${-ax} ${-ay})`}><CharacterView a={a} f={f} /></g>
);

const Title: React.FC<{ lines: string[]; x: number; y: number; size: number; fill: string; anchor?: "start" | "middle"; rot?: number; lh?: number }> = ({ lines, x, y, size, fill, anchor = "start", rot = 0, lh = 1.18 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`} fontFamily={FONT} fontWeight={700} textAnchor={anchor}>
    {lines.map((t, i) => (
      <g key={i}>
        <text x={x + 7} y={y + i * size * lh + 8} fontSize={size} fill={INK} stroke={INK} strokeWidth={22} strokeLinejoin="round">{t}</text>
        <text x={x} y={y + i * size * lh} fontSize={size} fill={fill} stroke={INK} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">{t}</text>
        <text x={x} y={y + i * size * lh} fontSize={size} fill={fill}>{t}</text>
      </g>
    ))}
  </g>
);

const Rain: React.FC<{ n?: number; o?: number }> = ({ n = 70, o = 0.35 }) => (
  <g stroke="#cfe3ff" strokeWidth={3} strokeLinecap="round" opacity={o}>
    {Array.from({ length: n }).map((_, i) => { const x = (i * 197) % TW, y = (i * 311) % TH; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} />; })}
  </g>
);

/** A — emotional close-up: Lima, eyes wet, the line that starts the story */
export const ThumbA: React.FC = () => {
  const A = useActors(900);
  return (
    <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`}>
      <defs>
        <radialGradient id="ta-bg" cx="0.72" cy="0.45" r="0.8"><stop offset="0" stopColor="#ffd58a" /><stop offset="0.55" stopColor="#d9854a" /><stop offset="1" stopColor="#3a2a4d" /></radialGradient>
      </defs>
      <rect width={TW} height={TH} fill="url(#ta-bg)" />
      <Rain n={50} o={0.22} />
      <Place a={A.lima} ax={A.lima.x} ay={A.lima.y} tx={900} ty={1050} k={2.3} f={900} />
      <rect x={0} y={0} width={TW} height={TH} fill="none" stroke={INK} strokeWidth={14} />
      <Title lines={["আজ", "যাস না!"]} x={70} y={290} size={190} fill={CREAM} lh={1.02} />
      <g transform="rotate(-4 120 610)"><rect x={60} y={560} width={430} height={84} rx={14} fill={RED} stroke={INK} strokeWidth={8} /><text x={275} y={620} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={CREAM}>পরীক্ষার সকাল…</text></g>
    </svg>
  );
};

/** B — conflict: mother blocks the door, Lima stands with her admit card */
export const ThumbB: React.FC = () => {
  const A = useActors(100);
  return (
    <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`}>
      <defs><linearGradient id="tb-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a52" /><stop offset="1" stopColor="#3b4f86" /></linearGradient></defs>
      <rect width={TW} height={TH} fill="url(#tb-bg)" />
      <Rain n={90} o={0.4} />
      {/* big door */}
      <g stroke={INK} strokeWidth={9}>
        <rect x={720} y={200} width={440} height={450} fill="#2a1d33" />
        <rect x={738} y={218} width={404} height={432} fill="#5a8a82" />
        <rect x={768} y={240} width={344} height={150} rx={8} fill="#4a7770" />
        <rect x={768} y={410} width={344} height={220} rx={8} fill="#4a7770" />
        <circle cx={758} cy={430} r={13} fill={GOLD} />
      </g>
      <rect x={0} y={640} width={TW} height={80} fill="#7a5a3c" stroke={INK} strokeWidth={8} />
      <Place a={A.lima} ax={A.lima.x} ay={A.lima.y} tx={360} ty={690} k={1.12} f={100} />
      <Place a={A.mother} ax={A.mother.x} ay={A.mother.y} tx={940} ty={695} k={1.15} f={100} />
      <rect x={0} y={0} width={TW} height={TH} fill="none" stroke={INK} strokeWidth={14} />
      <Title lines={["কাউরে কইস না"]} x={470} y={118} size={92} fill={GOLD} anchor="middle" />
    </svg>
  );
};

/** C — symbolic object: the blue pencil box with the thread-tied clip. No contents shown. */
export const ThumbC: React.FC = () => (
  <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`}>
    <defs>
      <radialGradient id="tc-bg" cx="0.35" cy="0.6" r="0.9"><stop offset="0" stopColor="#4a63a8" /><stop offset="1" stopColor="#14193a" /></radialGradient>
      <radialGradient id="tc-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd58a" stopOpacity={0.75} /><stop offset="1" stopColor="#ffd58a" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={TW} height={TH} fill="url(#tc-bg)" />
    <Rain n={60} o={0.25} />
    <ellipse cx={420} cy={430} rx={420} ry={300} fill="url(#tc-glow)" />
    <g transform="translate(400 500) rotate(-9)" stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={-300} y={-110} width={600} height={240} rx={26} fill="#2f6fbd" />
      <rect x={-300} y={-110} width={600} height={78} rx={26} fill="#4f8fe0" />
      <path d="M -285,-60 H 285" stroke="#1d4c8a" strokeWidth={6} fill="none" />
      {/* folded paper peeking out of the lid gap */}
      <path d="M 120,-112 L 175,-190 L 250,-120 Z" fill={CREAM} />
      <path d="M 175,-190 L 190,-140" stroke="#9a8f7a" strokeWidth={4} fill="none" />
      {/* broken clip */}
      <rect x={-318} y={-70} width={40} height={90} rx={8} fill="#e8e2d2" />
      <path d="M -300,-20 l 16,30" stroke={INK} strokeWidth={6} />
      {/* thread wrap */}
      <g stroke="#f6efe0" strokeWidth={7} fill="none" strokeLinecap="round">
        <path d="M -330,-56 C -300,-20 -250,-30 -226,-84" /><path d="M -330,-16 C -300,20 -250,10 -226,-48" /><path d="M -326,-70 L -230,-20" /><path d="M -326,-30 L -232,-74" />
        <path d="M -228,-30 C -190,10 -170,60 -200,110" strokeWidth={5} />
      </g>
      <text x={-40} y={92} fontFamily={FONT} fontWeight={700} fontSize={64} fill={CREAM} stroke="none">লিমা · ৭</text>
    </g>
    <text x={1080} y={640} fontFamily={FONT} fontWeight={700} fontSize={330} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke" textAnchor="middle" transform="rotate(8 1080 600)">?</text>
    <Title lines={["বক্সের ভেতরে", "কী ছিল?"]} x={640} y={135} size={90} fill={CREAM} />
    <rect x={0} y={0} width={TW} height={TH} fill="none" stroke={INK} strokeWidth={14} />
  </svg>
);
