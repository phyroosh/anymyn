import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { LIFETHINGS_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01TargetRings,
  Scene03CornellBadge,
  Scene08SpotlightOverlay,
  Scene09KindnessOverlay,
  Scene10CalmGlow,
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
        midgroundAccents: <Scene01TargetRings />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.darkCrimson,
        accentColor: COLORS.darkCrimson,
        cutoutMaxWidth: 370,
        cutoutMaxHeight: 360,
        fallbackHero: <Scene01TargetRings />,
      };
    case 3:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene03CornellBadge />,
        accentColor: COLORS.darkMonitorGlow,
        fallbackHero: <Scene03CornellBadge />,
      };
    case 8:
      return {
        foregroundOverlay: <Scene08SpotlightOverlay />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: COLORS.darkMonitorGlow,
        accentColor: COLORS.darkMonitorGlow,
        cutoutMaxWidth: 360,
        cutoutMaxHeight: 320,
        fallbackHero: <Scene08SpotlightOverlay />,
      };
    case 9:
      return {
        revealStyle: "editorial_arch",
        midgroundAccents: <Scene09KindnessOverlay />,
        accentColor: COLORS.lightMint,
        fallbackHero: <Scene09KindnessOverlay />,
      };
    case 10:
      return {
        midgroundAccents: <Scene10CalmGlow />,
        entranceStyle: "slide_up",
        showOutline: true,
        outlineColor: COLORS.darkResolutionCyan,
        accentColor: COLORS.darkResolutionCyan,
        cutoutMaxWidth: 350,
        cutoutMaxHeight: 340,
        fallbackHero: <Scene10CalmGlow />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LifethingsPart2: React.FC = () => {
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
