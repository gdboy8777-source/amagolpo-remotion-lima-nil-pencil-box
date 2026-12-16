import { FPS } from "../engine/consts";
import type { AudioCues } from "../engine/timeline";
import { UNITS } from "./units";

export interface Chapter {
  id: string;
  storyKey: string;
  firstUnit: number;
  lastUnit: number;
  /** window in the master narration, frames (inclusive start, exclusive end) */
  from: number;
  to: number;
  handheld: number; // 0 = tripod. Only for tension; see docs/storyboard.md
  seed: number;
}

const mk = (id: string, storyKey: string, a: number, b: number, tailSec: number, handheld: number, seed = 7): Chapter => ({
  id, storyKey, firstUnit: a, lastUnit: b, handheld, seed,
  from: a === 0 ? 0 : Math.round(((UNITS[a - 1].e + UNITS[a].s) / 2) * FPS),
  to: Math.round((UNITS[b].e + tailSec) * FPS),
});

export const CHAPTERS: Record<string, Chapter> = {
  Prologue: mk("Prologue", "film-prologue", 0, 14, 0.7, 0.3),
};

export const cuesFor = (c: Chapter): AudioCues => ({
  durationFrames: c.to - c.from,
  cues: UNITS.slice(c.firstUnit, c.lastUnit + 1).map((u) => ({ start: u.sf - c.from, end: u.ef - c.from })),
});
