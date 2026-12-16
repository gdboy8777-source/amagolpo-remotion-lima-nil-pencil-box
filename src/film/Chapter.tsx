import React, { useMemo } from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useVideoConfig } from "remotion";
import { compile } from "../engine/timeline";
import { EpisodeView } from "../engine/Episode";
import { CHAPTERS, cuesFor } from "./chapters";
import { SEGMENTS } from "./units";

/** distance (s) from t to the nearest narrated speech segment (0 when speaking) */
const distToSpeech = (t: number) => {
  let d = 1e9;
  for (const g of SEGMENTS) { if (g.e < t - 3) continue; if (g.s > t + 3) break; d = Math.min(d, t < g.s ? g.s - t : t > g.e ? t - g.e : 0); }
  return d;
};
// music: ~-34 dB under speech, rising to ~-26 dB in pauses (initial reference; verified by scripts/measure-mix in CI)
const musicVol = (t: number) => interpolate(distToSpeech(t), [0, 0.9], [0.02, 0.05], { extrapolateRight: "clamp" });

export const ChapterView: React.FC<{ chapter: string }> = ({ chapter }) => {
  const ch = CHAPTERS[chapter];
  const { fps } = useVideoConfig();
  const tl = useMemo(() => compile(ch.storyKey, ch.seed, { audio: cuesFor(ch) }), [ch]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* boil=false: linework is rendered identically every frame (style lock); captions=false: subtitles are a separate .srt */}
      <EpisodeView tl={tl} handheld={ch.handheld} bubbles boil={false} grain={false} debug={false} captions={false} />
      <Audio src={staticFile("audio/narration.wav")} startFrom={ch.from} endAt={ch.to} />
      <Audio src={staticFile("audio/music.mp3")} loop volume={(f) => musicVol((f + ch.from) / fps)} />
    </AbsoluteFill>
  );
};
