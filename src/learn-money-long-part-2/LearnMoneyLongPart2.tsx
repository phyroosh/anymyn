import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BottomCaptionTrack, CanvasPlate } from "../kit/longform/essay";
import { CAPTION_CUES } from "./captions";
import { SCENES, VIDEO_CONFIG } from "./constants";
import { Scene00Hook } from "./scenes/Scene00Hook";
import { Scene01Taxes } from "./scenes/Scene01Taxes";
import { Scene02BossMatch } from "./scenes/Scene02BossMatch";
import { Scene03SeedVsTree } from "./scenes/Scene03SeedVsTree";
import { Scene04HsaVault } from "./scenes/Scene04HsaVault";
import { Scene05PaydayMap } from "./scenes/Scene05PaydayMap";
import { Scene06VerdictAndOutro } from "./scenes/Scene06VerdictAndOutro";

const renderChapter = (slug: string, durationFrames: number) => {
  switch (slug) {
    case "hook-paycheck-mystery":
      return <Scene00Hook durationFrames={durationFrames} />;
    case "bucket-one-two-tax-jars":
      return <Scene01Taxes durationFrames={durationFrames} />;
    case "bucket-two-employer-match":
      return <Scene02BossMatch durationFrames={durationFrames} />;
    case "bucket-three-seed-vs-tree":
      return <Scene03SeedVsTree durationFrames={durationFrames} />;
    case "bucket-three-hsa-vault":
      return <Scene04HsaVault durationFrames={durationFrames} />;
    case "bucket-four-payday-map":
      return <Scene05PaydayMap durationFrames={durationFrames} />;
    case "verdict-bookend-outro":
      return <Scene06VerdictAndOutro durationFrames={durationFrames} />;
    default:
      return null;
  }
};

export const LearnMoneyLongPart2: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Layer 1 & 2: Permanent #0B0E20 Deep Midnight Navy canvas + subtle 1px #1D2038 grid */}
      <CanvasPlate grid="cartesian" gridSpacingPx={90} gridOpacity={0.85} />

      {/* Zero-SFX 48 kHz Stereo Master (10s dry intro + 68 BPM low-pass lo-fi bed) */}
      <Audio src={staticFile(VIDEO_CONFIG.audioSrc)} volume={1} />

      {/* Continuous-Canvas Chapters */}
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`Scene_${String(scene.id).padStart(2, "0")}_${scene.slug}`}
        >
          {renderChapter(scene.slug, scene.durationFrames)}
        </Sequence>
      ))}

      {/* Layer 6: Persistent 1-Line Bottom-Third Subtitle Track (inline tri-color variables) */}
      <BottomCaptionTrack cues={CAPTION_CUES} />
    </AbsoluteFill>
  );
};
