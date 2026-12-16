import React from "react";
import { Composition } from "remotion";
import { ChapterView } from "./Chapter";
import { CHAPTERS } from "./chapters";
import { FPS, H, W } from "../engine/consts";

export const RemotionRoot: React.FC = () => (
  <>
    {Object.values(CHAPTERS).map((c) => (
      <Composition key={c.id} id={c.id} component={ChapterView} width={W} height={H} fps={FPS} durationInFrames={c.to - c.from} defaultProps={{ chapter: c.id }} />
    ))}
  </>
);
