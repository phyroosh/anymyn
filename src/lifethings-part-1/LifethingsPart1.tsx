import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENE_ASSETS } from "./assetManifest";
import { LIFETHINGS_THEME, SCENES } from "./constants";
import { SceneProps } from "./SceneProps";

export const LifethingsPart1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/lifethings-part-1/master_audio.mp3")} volume={1} />

      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`Scene_${String(scene.id).padStart(2, "0")}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            assetBundle={SCENE_ASSETS[scene.id]}
            brandTheme={LIFETHINGS_THEME}
            fallbackHero={<SceneProps sceneId={scene.id} />}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
