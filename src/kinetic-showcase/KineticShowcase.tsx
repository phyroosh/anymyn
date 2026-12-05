import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";
import { SCENES_DATA } from "./constants";
import { ShowcaseHero } from "./ShowcaseHero";

function getPeakFrameForScene(sceneId: number): number {
  const scene = SCENES_DATA.find((s) => s.id === sceneId);
  if (scene?.cameraImpulses && scene.cameraImpulses.length > 0) {
    return scene.cameraImpulses[0].frameOffset;
  }
  return 60;
}

export const KineticShowcase: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080808",
        scale: 1.025,
      }}
    >
      <SoundDesign />

      {SCENES_DATA.map((scene) => {
        const sceneNum = scene.id < 10 ? `0${scene.id}` : `${scene.id}`;
        const peakFrame = getPeakFrameForScene(scene.id);
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationFrames}
            name={`Scene ${sceneNum}: ${scene.slug}`}
          >
            <UnifiedSceneRenderer
              scene={scene}
              fallbackHero={
                <ShowcaseHero sceneId={scene.id} peakFrame={peakFrame} />
              }
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
