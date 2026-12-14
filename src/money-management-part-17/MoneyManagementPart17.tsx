import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { FINANCE_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene02JacketPriceOverlay,
  Scene05PiggyLossOverlay,
  Scene07CoverTagOverlay,
  Scene08CoolOffOverlay,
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
    case 2:
      return {
        midgroundAccents: <Scene02JacketPriceOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.lightMint,
        accentColor: COLORS.lightMint,
        cutoutMaxWidth: 360,
        cutoutMaxHeight: 360,
        fallbackHero: <Scene02JacketPriceOverlay />,
      };
    case 5:
      return {
        midgroundAccents: <Scene05PiggyLossOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.lightCrimson,
        accentColor: COLORS.lightCrimson,
        cutoutMaxWidth: 340,
        cutoutMaxHeight: 320,
        fallbackHero: <Scene05PiggyLossOverlay />,
      };
    case 7:
      return {
        revealStyle: "diagonal_wipe",
        foregroundOverlay: <Scene07CoverTagOverlay />,
        accentColor: COLORS.darkCyan,
        fallbackHero: <Scene07CoverTagOverlay />,
      };
    case 8:
      return {
        midgroundAccents: <Scene08CoolOffOverlay />,
        entranceStyle: "slide_left",
        showOutline: true,
        outlineColor: COLORS.lightMint,
        accentColor: COLORS.lightMint,
        cutoutMaxWidth: 320,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene08CoolOffOverlay />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const MoneyManagementPart17: React.FC = () => {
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
