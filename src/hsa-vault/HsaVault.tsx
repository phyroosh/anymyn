import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";
import { SCENE_ASSETS } from "./assetManifest";
import {
  Scene02BypassRingsMidground,
  Scene04CashTrapMidground,
  Scene07TripleGatesMidground,
  Scene08PaycheckOrbitMidground,
  Scene10ReceiptSealOverlay,
  Scene11UnlockHaloMidground,
  Scene12VaultHorizonOverlay,
} from "./components/HybridAssetOverlays";
import {
  Scene01Hero,
  Scene03Hero,
  Scene05Hero,
  Scene06Hero,
  Scene09Hero,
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
      return { fallbackHero: <Scene01Hero /> };
    case 2:
      return {
        midgroundAccents: <Scene02BypassRingsMidground />,
        entranceStyle: "spring_pop",
        showOutline: true,
        accentColor: "#22A06B",
        cutoutMaxWidth: 380,
        cutoutMaxHeight: 340,
        fallbackHero: <Scene02BypassRingsMidground />,
      };
    case 3:
      return { fallbackHero: <Scene03Hero /> };
    case 4:
      return {
        midgroundAccents: <Scene04CashTrapMidground />,
        entranceStyle: "tilt_settle",
        showOutline: false,
        accentColor: "#D32F2F",
        cutoutMaxWidth: 440,
        cutoutMaxHeight: 300,
        fallbackHero: <Scene04CashTrapMidground />,
      };
    case 5:
      return { fallbackHero: <Scene05Hero /> };
    case 6:
      return { fallbackHero: <Scene06Hero /> };
    case 7:
      return {
        midgroundAccents: <Scene07TripleGatesMidground />,
        entranceStyle: "slide_up",
        showOutline: false,
        accentColor: "#22A06B",
        cutoutMaxWidth: 365,
        cutoutMaxHeight: 255,
        fallbackHero: <Scene07TripleGatesMidground />,
      };
    case 8:
      return {
        midgroundAccents: <Scene08PaycheckOrbitMidground />,
        entranceStyle: "slide_up",
        showOutline: true,
        outlineColor: "#00E5FF",
        accentColor: "#00E5FF",
        cutoutMaxWidth: 440,
        cutoutMaxHeight: 310,
        fallbackHero: <Scene08PaycheckOrbitMidground />,
      };
    case 9:
      return { fallbackHero: <Scene09Hero /> };
    case 10:
      return {
        foregroundOverlay: <Scene10ReceiptSealOverlay />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: "#00E5FF",
        accentColor: "#00E5FF",
        cutoutMaxWidth: 420,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene10ReceiptSealOverlay />,
      };
    case 11:
      return {
        midgroundAccents: <Scene11UnlockHaloMidground />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: "#38E1E5",
        accentColor: "#38E1E5",
        cutoutMaxWidth: 260,
        cutoutMaxHeight: 350,
        fallbackHero: <Scene11UnlockHaloMidground />,
      };
    case 12:
      return {
        revealStyle: "split_curtain",
        midgroundAccents: <Scene12VaultHorizonOverlay />,
        fallbackHero: <Scene12VaultHorizonOverlay />,
      };
    default:
      return { fallbackHero: null };
  }
};

export const HsaVault: React.FC = () => {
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
