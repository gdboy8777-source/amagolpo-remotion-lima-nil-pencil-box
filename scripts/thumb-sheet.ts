// Contact sheet of the three thumbnails (Latin labels only; the thumbnails carry the Bengali text).
import sharp from "sharp";
const dir = process.argv[2] ?? "out/thumbs"; const REC = "A";
const items = [["A", "Thumb-A-Close", "A · Close-up emotion"], ["B", "Thumb-B-Door", "B · Door standoff"], ["C", "Thumb-C-Box", "C · Mystery object"]];
const cw = 640, ch = 360, gap = 24, top = 90;
const W = gap + 3 * (cw + gap), H = top + ch + 150;
const esc = (t: string) => t.replace(/&/g, "&amp;");
const label = items.map(([k, , t], i) => `<text x="${gap + i * (cw + gap)}" y="${top + ch + 40}" font-family="DejaVu Sans, sans-serif" font-size="26" font-weight="700" fill="#fffaf0">${esc(t)}${k === REC ? "  ★ RECOMMENDED" : ""}</text>`).join("");
const base = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#1d1526"/><text x="${gap}" y="56" font-family="DejaVu Sans, sans-serif" font-size="34" font-weight="700" fill="#f2b84b">AmaGolpo · thumbnail comparison (1280×720 each)</text>${label}
<text x="${gap}" y="${top + ch + 90}" font-family="DejaVu Sans, sans-serif" font-size="22" fill="#cfc6d8">Recommended: A — one dominant face, readable sadness, 2-word hook (the mother's line in the first seconds), large type that survives phone size.</text>
<text x="${gap}" y="${top + ch + 122}" font-family="DejaVu Sans, sans-serif" font-size="22" fill="#cfc6d8">No spoilers: none shows the money, the note or the outcome.</text></svg>`;
const comps = [] as sharp.OverlayOptions[];
for (let i = 0; i < 3; i++) comps.push({ input: await sharp(`${dir}/${items[i][1]}.png`).resize(cw, ch).toBuffer(), left: gap + i * (cw + gap), top });
await sharp(Buffer.from(base)).composite(comps).png().toFile(`${dir}/thumbnail-comparison-sheet.png`);
console.log("sheet written");
