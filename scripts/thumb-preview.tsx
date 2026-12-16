import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { ThumbA, ThumbB, ThumbC } from "../src/film/thumbnails/Thumbs";
for (const [n, C] of Object.entries({ A: ThumbA, B: ThumbB, C: ThumbC })) {
  const svg = renderToStaticMarkup(<C />).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  await sharp(Buffer.from(svg)).png().toFile(`work/frames/thumb-${n}.png`);
}
console.log("ok");
