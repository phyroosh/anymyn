import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { LIFETHINGS_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01PhoneMagnetOverlay,
  Scene06PuppyTowerOverlay,
  SceneProps,
} from "./SceneProps";

const getSceneVisualConfig = (
  sceneId: number
): {
  fallbackHero: React.ReactNode;
  midgroundAccents?: React.ReactNode;
  foregroundOverlay?: React.ReactNode;
  revealStyle?: RevealStyle;
  entranceStyle?: EntranceStyle;
  showOutline?: boolean;
  outlineColor?: string;
  accentColor?: string;
  cutoutMaxWidth?: number;
  cutoutMaxHeight?: number;
} => {
  switch (sceneId) {
    case 1:
      return {
        revealStyle: "editorial_arch",
        foregroundOverlay: <Scene01PhoneMagnetOverlay />,
        accentColor: COLORS.darkCrimson,
        fallbackHero: <Scene01PhoneMagnetOverlay />,
      };
    case 6:
      return {
        foregroundOverlay: <Scene06PuppyTowerOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.darkMonitorGlow,
        accentColor: COLORS.darkMonitorGlow,
        cutoutMaxWidth: 340,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene06PuppyTowerOverlay />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LifethingsPart6: React.FC = () => {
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
              entranceStyle={cfg.entranceStyle}
              midgroundAccents={cfg.midgroundAccents}
              foregroundOverlay={cfg.foregroundOverlay}
              showOutline={cfg.showOutline}
              outlineColor={cfg.outlineColor}
              accentColor={cfg.accentColor}
              cutoutMaxWidth={cfg.cutoutMaxWidth}
              cutoutMaxHeight={cfg.cutoutMaxHeight}
              fallbackHero={cfg.fallbackHero}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
