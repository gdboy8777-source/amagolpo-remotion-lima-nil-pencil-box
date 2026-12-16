import React from "react";
import { Composition, Still } from "remotion";
import { ChapterView } from "./Chapter";
import { CHAPTERS } from "./chapters";
import { FPS, H, W } from "../engine/consts";
import { ThumbA, ThumbB, ThumbC, TH, TW } from "./thumbnails/Thumbs";
import "../engine/fonts";

export const RemotionRoot: React.FC = () => (
  <>
    {Object.values(CHAPTERS).map((c) => (
      <Composition key={c.id} id={c.id} component={ChapterView} width={W} height={H} fps={FPS} durationInFrames={c.to - c.from} defaultProps={{ chapter: c.id }} />
    ))}
    <Still id="Thumb-A-Close" component={ThumbA} width={TW} height={TH} />
    <Still id="Thumb-B-Door" component={ThumbB} width={TW} height={TH} />
    <Still id="Thumb-C-Box" component={ThumbC} width={TW} height={TH} />
  </>
);
