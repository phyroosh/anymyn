import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES_DATA } from "./constants";
import { SceneRenderer } from "./scenes/SceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";

export const HighestReturn: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080808",
      }}
    >
      {/* Master Synchronized Audio Track */}
      <SoundDesign />

      {/* 14 Sequential Master Scenes */}
      {SCENES_DATA.map((scene) => {
        const sceneNum = scene.id < 10 ? `0${scene.id}` : `${scene.id}`;
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationFrames}
            name={`Scene ${sceneNum}: ${scene.slug}`}
          >
            <SceneRenderer scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
