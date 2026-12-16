# STYLE LOCK
The film is rendered by the **primary FIXED STYLE engine** unchanged: same SVG rig and IK arms, face/eye construction, heavy ink outline `#2b1d33`-family strokes, flat fills with a single lighter tone, warm interior grade, rounded cream speech bubbles. Verified on stills (`docs/evidence/`): Lima and her mother (new archetypes) are drawn by the same `CharacterView` as the stock cast.
* **No line boil:** `boil={false}` is hard-wired in `src/film/Chapter.tsx`; `grain={false}`. Strokes are static vector paths, identical every frame.
* **Palette:** story characters use existing skin/hair arrays and uniform-girl outfit; only garment colours were chosen (white `#ffffff` blouse, blue `#2f6fbd` ওড়না sash, `#2b5ea8` skirt/trousers; mother muted olive saree).
* **Speech bubbles:** engine design untouched.
* **Not changed:** outline colour, stroke widths, proportions, palette arrays, scene art.
Extensions made are listed in `ARCHIVE_AUDIT.md`. Any future repair code must adapt to this style, not the reverse.
