import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { LIFETHINGS_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01NightAlarmReticle,
  Scene03TabsOverlay,
  Scene08MovieInterruptBadge,
  SceneProps,
} from "./SceneProps";

const getSceneVisualConfig = (
  sceneId: number
): {
  fallbackHero: React.ReactNode;
  midgroundAccents?: React.ReactNode;
  revealStyle?: RevealStyle;
  accentColor?: string;
} => {
  switch (sceneId) {
    case 1:
      return {
        revealStyle: "editorial_arch",
        midgroundAccents: <Scene01NightAlarmReticle />,
        accentColor: COLORS.darkCrimson,
        fallbackHero: <Scene01NightAlarmReticle />,
      };
    case 3:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene03TabsOverlay />,
        accentColor: COLORS.darkCyan,
        fallbackHero: <Scene03TabsOverlay />,
      };
    case 8:
      return {
        revealStyle: "split_curtain",
        midgroundAccents: <Scene08MovieInterruptBadge />,
        accentColor: COLORS.lightCrimson,
        fallbackHero: <Scene08MovieInterruptBadge />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LifethingsPart4: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile(VIDEO_CONFIG.audioSrc)} volume={1} />

      {SCENES.map((scene) => {
        const cfg = getSceneVisualConfig(scene.id);
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationFrames}
            name={`Scene_${String(scene.id).padStart(2, "0")}_${scene.slug}`}
          >
            <UnifiedSceneRenderer
              scene={scene}
              assetBundle={SCENE_ASSETS[scene.id]}
              brandTheme={LIFETHINGS_THEME}
              revealStyle={cfg.revealStyle}
              midgroundAccents={cfg.midgroundAccents}
              accentColor={cfg.accentColor}
              fallbackHero={cfg.fallbackHero}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
