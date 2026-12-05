import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EntranceStyle, RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";
import { SCENE_ASSETS } from "./assetManifest";
import {
  Scene01DepreciationOverlay,
  Scene02DrivewayOverlay,
  Scene04StretchMidground,
  Scene06DebtLoopMidground,
  Scene07UsedPivotMidground,
  Scene10GuardrailsMidground,
  Scene13HorizonOverlay,
} from "./components/HybridAssetOverlays";
import {
  Scene03Hero,
  Scene05Hero,
  Scene08Hero,
  Scene09Hero,
  Scene11Hero,
  Scene12Hero,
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
        foregroundOverlay: <Scene01DepreciationOverlay />,
        entranceStyle: "slide_left",
        showOutline: true,
        outlineColor: "#D32F2F",
        accentColor: "#D32F2F",
        cutoutMaxWidth: 540,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene01DepreciationOverlay />,
      };
    case 2:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene02DrivewayOverlay />,
        accentColor: "#D32F2F",
        fallbackHero: <Scene02DrivewayOverlay />,
      };
    case 3:
      return { fallbackHero: <Scene03Hero /> };
    case 4:
      return {
        midgroundAccents: <Scene04StretchMidground />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: "#D32F2F",
        accentColor: "#D32F2F",
        cutoutMaxWidth: 300,
        cutoutMaxHeight: 255,
        fallbackHero: <Scene04StretchMidground />,
      };
    case 5:
      return { fallbackHero: <Scene05Hero /> };
    case 6:
      return {
        midgroundAccents: <Scene06DebtLoopMidground />,
        entranceStyle: "spring_pop",
        showOutline: true,
        outlineColor: "#D32F2F",
        accentColor: "#D32F2F",
        cutoutMaxWidth: 340,
        cutoutMaxHeight: 320,
        fallbackHero: <Scene06DebtLoopMidground />,
      };
    case 7:
      return {
        midgroundAccents: <Scene07UsedPivotMidground />,
        entranceStyle: "slide_right",
        showOutline: true,
        outlineColor: "#22A06B",
        accentColor: "#22A06B",
        cutoutMaxWidth: 520,
        cutoutMaxHeight: 330,
        fallbackHero: <Scene07UsedPivotMidground />,
      };
    case 8:
      return { fallbackHero: <Scene08Hero /> };
    case 9:
      return { fallbackHero: <Scene09Hero /> };
    case 10:
      return {
        midgroundAccents: <Scene10GuardrailsMidground />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: "#22A06B",
        accentColor: "#22A06B",
        cutoutMaxWidth: 265,
        cutoutMaxHeight: 240,
        fallbackHero: <Scene10GuardrailsMidground />,
      };
    case 11:
      return { fallbackHero: <Scene11Hero /> };
    case 12:
      return { fallbackHero: <Scene12Hero /> };
    case 13:
      return {
        revealStyle: "split_curtain",
        midgroundAccents: <Scene13HorizonOverlay />,
        accentColor: "#38E1E5",
        fallbackHero: <Scene13HorizonOverlay />,
      };
    default:
      return { fallbackHero: null };
  }
};

export const CarPaymentTrap: React.FC = () => {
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
