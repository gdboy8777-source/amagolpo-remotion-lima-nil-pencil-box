// Guard for the final render: chapters must tile the whole narration without gaps/overlaps. Otherwise it is NOT the full film.
import { CHAPTERS } from "../src/film/chapters";
import { AUDIO_FRAMES } from "../src/film/units";
const list = Object.values(CHAPTERS).sort((a, b) => a.from - b.from);
let pos = 0; const errs: string[] = [];
for (const c of list) { if (c.from !== pos) errs.push(`${c.id}: starts ${c.from}, expected ${pos}`); pos = c.to; }
if (pos < AUDIO_FRAMES - 1) errs.push(`chapters cover ${pos}/${AUDIO_FRAMES} frames (${((pos / AUDIO_FRAMES) * 100).toFixed(1)}%) — film is INCOMPLETE`);
console.log(`coverage: ${pos}/${AUDIO_FRAMES} frames, ${list.length} chapter(s)`);
if (errs.length) { console.error(errs.join("\n")); process.exit(process.env.ALLOW_PARTIAL ? 0 : 1); }
