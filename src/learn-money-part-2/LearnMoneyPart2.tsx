import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { FINANCE_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01VaultBoxOverlay,
  Scene03ShelfLoanOverlay,
  Scene05PlusElevenOverlay,
  Scene08SafetyShieldOverlay,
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
        midgroundAccents: <Scene01VaultBoxOverlay />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: COLORS.darkMint,
        accentColor: COLORS.darkMint,
        cutoutMaxWidth: 420,
        cutoutMaxHeight: 260,
        fallbackHero: <Scene01VaultBoxOverlay />,
      };
    case 3:
      return {
        midgroundAccents: <Scene03ShelfLoanOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.darkMonitorGlow,
        accentColor: COLORS.darkMonitorGlow,
        cutoutMaxWidth: 340,
        cutoutMaxHeight: 340,
        fallbackHero: <Scene03ShelfLoanOverlay />,
      };
    case 5:
      return {
        midgroundAccents: <Scene05PlusElevenOverlay />,
        entranceStyle: "slide_left",
        showOutline: true,
        outlineColor: COLORS.lightMint,
        accentColor: COLORS.lightMint,
        cutoutMaxWidth: 420,
        cutoutMaxHeight: 290,
        fallbackHero: <Scene05PlusElevenOverlay />,
      };
    case 8:
      return {
        revealStyle: "iris_circle",
        midgroundAccents: <Scene08SafetyShieldOverlay />,
        accentColor: "#085B3A",
        fallbackHero: <Scene08SafetyShieldOverlay />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LearnMoneyPart2: React.FC = () => {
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
              brandTheme={FINANCE_THEME}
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
