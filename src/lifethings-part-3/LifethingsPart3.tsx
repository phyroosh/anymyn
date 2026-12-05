import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { LIFETHINGS_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01MenuReticle,
  Scene03JamBadge,
  Scene05TenXOverlay,
  Scene08CheatCodeBadge,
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
        midgroundAccents: <Scene01MenuReticle />,
        accentColor: COLORS.darkCrimson,
        fallbackHero: <Scene01MenuReticle />,
      };
    case 3:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene03JamBadge />,
        accentColor: COLORS.darkMonitorGlow,
        fallbackHero: <Scene03JamBadge />,
      };
    case 5:
      return {
        midgroundAccents: <Scene05TenXOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.lightMint,
        accentColor: COLORS.lightMint,
        cutoutMaxWidth: 270,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene05TenXOverlay />,
      };
    case 8:
      return {
        revealStyle: "iris_circle",
        midgroundAccents: <Scene08CheatCodeBadge />,
        accentColor: COLORS.lightMint,
        fallbackHero: <Scene08CheatCodeBadge />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LifethingsPart3: React.FC = () => {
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
