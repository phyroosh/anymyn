import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { RevealStyle, EntranceStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SoundDesign } from "./audio/SoundDesign";
import { SCENE_ASSETS } from "./assetManifest";
import {
  Scene02GlassTumblersMidground,
  Scene03ChronoArcOverlay,
  Scene04MetronomeMidground,
  Scene09AcrylicPrismSlot,
  Scene10FractureOverlay,
  Scene12HorizonRailOverlay,
} from "./components/HybridAssetOverlays";
import {
  Scene01Hero,
  Scene05Hero,
  Scene06Hero,
  Scene07Hero,
  Scene08Hero,
  Scene11Hero,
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
        midgroundAccents: <Scene02GlassTumblersMidground />,
        entranceStyle: "slide_up",
        showOutline: false,
        cutoutMaxWidth: 420,
        cutoutMaxHeight: 310,
        fallbackHero: <Scene02GlassTumblersMidground />,
      };
    case 3:
      return {
        foregroundOverlay: <Scene03ChronoArcOverlay />,
        entranceStyle: "spring_pop",
        showOutline: false,
        accentColor: "#22A06B",
        cutoutMaxWidth: 420,
        cutoutMaxHeight: 390,
        fallbackHero: <Scene01Hero />,
      };
    case 4:
      return {
        midgroundAccents: <Scene04MetronomeMidground />,
        entranceStyle: "slide_up",
        showOutline: false,
        fallbackHero: <Scene04MetronomeMidground />,
      };
    case 5:
      return { fallbackHero: <Scene05Hero /> };
    case 6:
      return { fallbackHero: <Scene06Hero /> };
    case 7:
      return { fallbackHero: <Scene07Hero /> };
    case 8:
      return { fallbackHero: <Scene08Hero /> };
    case 9:
      return {
        fallbackHero: <Scene09AcrylicPrismSlot />,
        showOutline: true,
        accentColor: "#22A06B",
      };
    case 10:
      return {
        foregroundOverlay: <Scene10FractureOverlay />,
        entranceStyle: "tilt_settle",
        showOutline: true,
        outlineColor: "#D32F2F",
        accentColor: "#D32F2F",
        fallbackHero: <Scene05Hero />,
      };
    case 11:
      return { fallbackHero: <Scene11Hero /> };
    case 12:
      return {
        revealStyle: "split_curtain",
        midgroundAccents: <Scene12HorizonRailOverlay />,
        fallbackHero: <Scene12HorizonRailOverlay />,
      };
    default:
      return { fallbackHero: null };
  }
};

export const TimeToRun: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080808",
        scale: 1.025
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
