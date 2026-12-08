import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { RevealStyle } from "../kit/media/types";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { COLORS } from "../kit/scene/types";
import { SCENE_ASSETS } from "./assetManifest";
import { FINANCE_THEME, SCENES, VIDEO_CONFIG } from "./constants";
import { Scene01BillReticle, Scene05AutopayBadge, SceneProps } from "./SceneProps";

const getSceneVisualConfig = (
  sceneId: number
): {
  fallbackHero: React.ReactNode;
  midgroundAccents?: React.ReactNode;
  revealStyle?: RevealStyle;
  accentColor?: string;
} => {
  switch (sceneId) {
    case 1:
      return {
        revealStyle: "editorial_arch",
        midgroundAccents: <Scene01BillReticle />,
        accentColor: COLORS.darkCrimson,
        fallbackHero: <Scene01BillReticle />,
      };
    case 5:
      return {
        revealStyle: "diagonal_wipe",
        midgroundAccents: <Scene05AutopayBadge />,
        accentColor: COLORS.lightCrimson,
        fallbackHero: <Scene05AutopayBadge />,
      };
    default:
      return { fallbackHero: <SceneProps sceneId={sceneId} /> };
  }
};

export const MoneyManagementPart14: React.FC = () => {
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
              midgroundAccents={cfg.midgroundAccents}
              accentColor={cfg.accentColor}
              fallbackHero={cfg.fallbackHero}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
