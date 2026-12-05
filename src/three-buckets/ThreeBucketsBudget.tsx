import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES } from "./constants";
import { SceneRenderer } from "./scenes/SceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";

export const ThreeBucketsBudget: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      {/* 12 Master Storyboard Scenes */}
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          name={`Scene ${scene.id < 10 ? `0${scene.id}` : scene.id}: ${scene.title}`}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <SceneRenderer scene={scene} />
        </Sequence>
      ))}

      {/* Synchronized Master Audio & Sound Design */}
      <SoundDesign />
    </AbsoluteFill>
  );
};
