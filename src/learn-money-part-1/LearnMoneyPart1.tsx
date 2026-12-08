import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { FINANCE_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01TradeArc,
  Scene02PaperCheckBadge,
  Scene04ChickenGateOverlay,
  Scene06TicketGlideBadge,
  Scene08TenXTowerOverlay,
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
        midgroundAccents: <Scene01TradeArc />,
        accentColor: COLORS.darkMint,
        fallbackHero: <Scene01TradeArc />,
      };
    case 2:
      return {
        midgroundAccents: <Scene02PaperCheckBadge />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: COLORS.lightCrimson,
        accentColor: COLORS.lightCrimson,
        cutoutMaxWidth: 440,
        cutoutMaxHeight: 280,
        fallbackHero: <Scene02PaperCheckBadge />,
      };
    case 4:
      return {
        foregroundOverlay: <Scene04ChickenGateOverlay />,
        entranceStyle: "slide_left",
        showOutline: true,
        outlineColor: COLORS.darkMonitorGlow,
        accentColor: COLORS.darkCrimson,
        cutoutMaxWidth: 260,
        cutoutMaxHeight: 270,
        fallbackHero: <Scene04ChickenGateOverlay />,
      };
    case 6:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene06TicketGlideBadge />,
        accentColor: COLORS.darkMonitorGlow,
        fallbackHero: <Scene06TicketGlideBadge />,
      };
    case 8:
      return {
        midgroundAccents: <Scene08TenXTowerOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.lightCrimson,
        accentColor: COLORS.lightCrimson,
        cutoutMaxWidth: 340,
        cutoutMaxHeight: 340,
        fallbackHero: <Scene08TenXTowerOverlay />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LearnMoneyPart1: React.FC = () => {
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
