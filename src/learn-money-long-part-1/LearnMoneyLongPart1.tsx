import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { LongformSceneRenderer } from "../kit/longform";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { FINANCE_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import {
  Scene01GlassBoxOverlay,
  Scene02ShrinkingCartOverlay,
  Scene04NormalBankOverlay,
  Scene05ShieldJarOverlay,
  Scene07BankFlipOverlay,
  Scene08CreditCardSpoonOverlay,
  Scene11LemonadeOwnerOverlay,
  Scene12PicnicBasketOverlay,
  SceneProps,
} from "./SceneProps";

const getSceneVisualConfig = (
  sceneId: number
): {
  fallbackHero: React.ReactNode;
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
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.darkCyan,
        accentColor: COLORS.darkCyan,
        cutoutMaxWidth: 500,
        cutoutMaxHeight: 360,
        foregroundOverlay: <Scene01GlassBoxOverlay />,
        fallbackHero: <Scene01GlassBoxOverlay />,
      };
    case 2:
      return {
        entranceStyle: "slide_right",
        showOutline: true,
        outlineColor: COLORS.lightText,
        accentColor: COLORS.lightCrimson,
        cutoutMaxWidth: 460,
        cutoutMaxHeight: 400,
        foregroundOverlay: <Scene02ShrinkingCartOverlay />,
        fallbackHero: <Scene02ShrinkingCartOverlay />,
      };
    case 4:
      return {
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.darkCrimson,
        accentColor: COLORS.darkCrimson,
        cutoutMaxWidth: 400,
        cutoutMaxHeight: 360,
        foregroundOverlay: <Scene04NormalBankOverlay />,
        fallbackHero: <Scene04NormalBankOverlay />,
      };
    case 5:
      return {
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.lightMint,
        accentColor: COLORS.lightMint,
        cutoutMaxWidth: 390,
        cutoutMaxHeight: 390,
        foregroundOverlay: <Scene05ShieldJarOverlay />,
        fallbackHero: <Scene05ShieldJarOverlay />,
      };
    case 7:
      return {
        revealStyle: "editorial_arch",
        accentColor: COLORS.darkCyan,
        foregroundOverlay: <Scene07BankFlipOverlay />,
        fallbackHero: <Scene07BankFlipOverlay />,
      };
    case 8:
      return {
        entranceStyle: "slide_left",
        showOutline: true,
        outlineColor: COLORS.lightCrimson,
        accentColor: COLORS.lightCrimson,
        cutoutMaxWidth: 420,
        cutoutMaxHeight: 320,
        foregroundOverlay: <Scene08CreditCardSpoonOverlay />,
        fallbackHero: <Scene08CreditCardSpoonOverlay />,
      };
    case 11:
      return {
        revealStyle: "diagonal_wipe",
        accentColor: COLORS.darkResolutionCyan,
        foregroundOverlay: <Scene11LemonadeOwnerOverlay />,
        fallbackHero: <Scene11LemonadeOwnerOverlay />,
      };
    case 12:
      return {
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: COLORS.lightMint,
        accentColor: COLORS.lightMint,
        cutoutMaxWidth: 450,
        cutoutMaxHeight: 420,
        foregroundOverlay: <Scene12PicnicBasketOverlay />,
        fallbackHero: <Scene12PicnicBasketOverlay />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const LearnMoneyLongPart1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <Audio src={staticFile(VIDEO_CONFIG.audioSrc ?? "audio/learn-money-long-part-1/master_audio.mp3")} volume={1} />

      {SCENES.map((scene) => {
        const cfg = getSceneVisualConfig(scene.id);
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationFrames}
            name={`Scene_${String(scene.id).padStart(2, "0")}_${scene.slug}`}
          >
            <LongformSceneRenderer
              scene={scene}
              assetBundle={SCENE_ASSETS[scene.id]}
              brandTheme={FINANCE_THEME}
              revealStyle={cfg.revealStyle}
              entranceStyle={cfg.entranceStyle}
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
