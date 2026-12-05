import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES, TIMING } from "./constants";
import { SceneRenderer } from "./scenes/SceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";

export const FiftyPercentRaiseRule: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      {/* 42 Chronological Scenes */}
      {SCENES.map((scene, index) => (
        <Sequence
          key={scene.id}
          name={`Scene ${scene.id < 10 ? `0${scene.id}` : scene.id}: ${scene.title}`}
          from={index * TIMING.sceneFrames}
          durationInFrames={TIMING.sceneFrames}
        >
          <SceneRenderer scene={scene} />
        </Sequence>
      ))}

      {/* Synchronized Master Audio & Sound Design */}
      <SoundDesign />
    </AbsoluteFill>
  );
};
