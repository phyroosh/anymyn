import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";
import { SCENE_ASSETS } from "./assetManifest";
import {
  Scene01PhoneOverlay,
  Scene03CheckoutOverlay,
  Scene05CashPainMidground,
  Scene06OverspendOverlay,
  Scene09OverdraftMidground,
  Scene11FullPriceOverlay,
} from "./components/HybridAssetOverlays";
import {
  Scene02Hero,
  Scene04Hero,
  Scene07Hero,
  Scene08Hero,
  Scene10Hero,
} from "./components/PureSceneProps";
import { SCENES_DATA } from "./constants";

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
        midgroundAccents: <Scene01PhoneOverlay />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: "#22A06B",
        accentColor: "#22A06B",
        cutoutMaxWidth: 340,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene01PhoneOverlay />,
      };
    case 2:
      return { fallbackHero: <Scene02Hero /> };
    case 3:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene03CheckoutOverlay />,
        accentColor: "#22A06B",
        fallbackHero: <Scene03CheckoutOverlay />,
      };
    case 4:
      return { fallbackHero: <Scene04Hero /> };
    case 5:
      return {
        midgroundAccents: <Scene05CashPainMidground />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: "#D32F2F",
        accentColor: "#D32F2F",
        cutoutMaxWidth: 480,
        cutoutMaxHeight: 300,
        fallbackHero: <Scene05CashPainMidground />,
      };
    case 6:
      return {
        revealStyle: "split_curtain",
        midgroundAccents: <Scene06OverspendOverlay />,
        accentColor: "#D32F2F",
        fallbackHero: <Scene06OverspendOverlay />,
      };
    case 7:
      return { fallbackHero: <Scene07Hero /> };
    case 8:
      return { fallbackHero: <Scene08Hero /> };
    case 9:
      return {
        midgroundAccents: <Scene09OverdraftMidground />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: "#D32F2F",
        accentColor: "#D32F2F",
        cutoutMaxWidth: 440,
        cutoutMaxHeight: 310,
        fallbackHero: <Scene09OverdraftMidground />,
      };
    case 10:
      return { fallbackHero: <Scene10Hero /> };
    case 11:
      return {
        revealStyle: "editorial_arch",
        midgroundAccents: <Scene11FullPriceOverlay />,
        accentColor: "#38E1E5",
        fallbackHero: <Scene11FullPriceOverlay />,
      };
    default:
      return { fallbackHero: null };
  }
};

export const BnplTrap: React.FC = () => {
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
        const cfg = getSceneVisualConfig(scene.id);
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationFrames}
            name={`Scene ${sceneNum}: ${scene.slug}`}
          >
            <UnifiedSceneRenderer
              scene={scene}
              assetBundle={SCENE_ASSETS[scene.id]}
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
