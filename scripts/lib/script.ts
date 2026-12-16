// Parses docs/script.txt into ordered spoken units (sentences) with paragraph/section structure.
import fs from "node:fs";

export interface Unit {
  id: number;
  para: number; // paragraph index (spoken paragraphs only)
  section: number; // "———" separated section index
  text: string;
  quoted: boolean; // looks like reported speech / dialogue line
  breakBefore: "none" | "para" | "section";
}

export const SCRIPT_FIRST_LINE = "মা, মাসিক হইছে বইলা কি আজও স্কুলে যাইতে পারমু না?";

export function loadUnits(file = "docs/script.txt"): Unit[] {
  const lines = fs.readFileSync(file, "utf8").split("\n").map((l) => l.trim());
  const start = lines.findIndex((l) => l.startsWith(SCRIPT_FIRST_LINE));
  if (start < 0) throw new Error("script start line not found");
  const units: Unit[] = [];
  let para = -1;
  let section = 0;
  let pendingBreak: Unit["breakBefore"] = "none";
  for (const line of lines.slice(start)) {
    if (!line) continue;
    if (/^[—-]{3,}$/.test(line)) {
      section++;
      pendingBreak = "section";
      continue;
    }
    para++;
    // split into sentences at । ? ! (keep closing quotes)
    const parts = line.match(/[^।?!]+[।?!]?[”"’]?/g)!.map((s) => s.trim()).filter(Boolean);
    parts.forEach((p, i) => {
      units.push({ id: units.length, para, section, text: p, quoted: /[“”]/.test(p), breakBefore: i === 0 ? pendingBreak === "none" ? "para" : pendingBreak : "none" });
      pendingBreak = "none";
    });
  }
  units[0].breakBefore = "none";
  return units;
}

/** speaking-weight of a unit: Bengali letters/digits count, punctuation adds small pause weight */
export function weight(t: string): number {
  const letters = (t.match(/[\u0980-\u09FFa-zA-Z0-9]/g) || []).length;
  const commas = (t.match(/[,—–-]/g) || []).length;
  return letters + commas * 1.5;
}
