import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SmartHeroSlot } from "../media/SmartHeroSlot";
import { EntranceStyle, RevealStyle, SceneAssetBundle } from "../media/types";
import { SafeZoneContainer } from "../scene/SafeZoneContainer";
import { SceneTransitionOverlay } from "../scene/Transitions";
import { TypographyStack } from "../scene/Typography";
import { BrandTheme } from "../scene/types";
import { LONGFORM_SAFE_ZONE, LongformSceneMeta } from "./types";

export interface LongformSceneRendererProps {
  scene: LongformSceneMeta;
  assetBundle?: SceneAssetBundle;
  revealStyle?: RevealStyle;
  entranceStyle?: EntranceStyle;
  midgroundAccents?: React.ReactNode;
  foregroundOverlay?: React.ReactNode;
  showOutline?: boolean;
  outlineColor?: string;
  accentColor?: string;
  brandTheme?: BrandTheme;
  cutoutMaxWidth?: number;
  cutoutMaxHeight?: number;
  showAttribution?: boolean;
  fallbackHero: React.ReactNode;
}

/**
 * Canonical 16:9 (1920x1080 @ 60 FPS) scene renderer adapted directly from ANYMYN's
 * UnifiedSceneRenderer: Luminance Pendulum, 4-Typeface Engine, Kinetic Choreography,
 * Camera Impulses, SmartHeroSlot real-world compositing, and Optical Transitions.
 */
export const LongformSceneRenderer: React.FC<LongformSceneRendererProps> = ({
  scene,
  assetBundle,
  revealStyle,
  entranceStyle,
  midgroundAccents,
  foregroundOverlay,
  showOutline,
  outlineColor,
  accentColor,
  brandTheme,
  cutoutMaxWidth,
  cutoutMaxHeight,
  showAttribution = false,
  fallbackHero,
}) => {
  const frame = useCurrentFrame();

  const transitionStart = scene.durationFrames - scene.transitionDuration;
  const transitionProgress =
    scene.transitionDuration > 0 && frame >= transitionStart
      ? Math.min(
          1,
          Math.max(0, (frame - transitionStart) / scene.transitionDuration)
        )
      : 0;

  const layout =
    scene.widescreenLayout ??
    (scene.id % 2 === 1 ? "split_hero_left" : "split_hero_right");

  const renderHeroSlot = (slotW: number, slotH: number) => (
    <SmartHeroSlot
      bundle={assetBundle}
      luminance={scene.luminance}
      durationFrames={scene.durationFrames}
      revealStyle={revealStyle}
      entranceStyle={entranceStyle}
      midgroundAccents={midgroundAccents}
      foregroundOverlay={foregroundOverlay}
      showOutline={showOutline}
      outlineColor={outlineColor}
      accentColor={accentColor}
      cutoutMaxWidth={cutoutMaxWidth ?? Math.round(slotW * 0.72)}
      cutoutMaxHeight={cutoutMaxHeight ?? Math.round(slotH * 0.88)}
      containerWidth={slotW}
      containerHeight={slotH}
      showAttribution={showAttribution}
      fallback={fallbackHero}
    />
  );

  // Compute widescreen layout geometry inside 1680x920 safe box
  let heroLeft = 0;
  let heroTop = 100;
  let heroW = 890;
  let heroH = 720;

  let typoTop = 210;
  let typoLeft = 940;
  let typoWidth = 690;
  let typoHeight = 500;
  let typoAlign: "left" | "center" | "right" = "left";

  if (layout === "split_hero_right") {
    typoLeft = 48;
    typoWidth = 690;
    typoTop = 210;
    typoHeight = 500;
    typoAlign = "left";

    heroLeft = 790;
    heroTop = 100;
    heroW = 890;
    heroH = 720;
  } else if (layout === "stacked_cinema") {
    heroLeft = 240;
    heroTop = 20;
    heroW = 1200;
    heroH = 480;

    typoLeft = 140;
    typoTop = 530;
    typoWidth = 1400;
    typoHeight = 360;
    typoAlign = "center";
  } else if (layout === "typo_hero") {
    typoLeft = 100;
    typoTop = 180;
    typoWidth = 1480;
    typoHeight = 560;
    typoAlign = "center";
  }

  return (
    <AbsoluteFill>
      <SafeZoneContainer
        luminance={scene.luminance}
        durationFrames={scene.durationFrames}
        cameraMotion={scene.cameraMotion}
        cameraImpulses={scene.cameraImpulses}
        brandTheme={brandTheme}
        width={LONGFORM_SAFE_ZONE.width}
        height={LONGFORM_SAFE_ZONE.height}
        safeMarginX={LONGFORM_SAFE_ZONE.marginX}
        safeMarginTop={LONGFORM_SAFE_ZONE.marginY}
        safeBoxWidth={LONGFORM_SAFE_ZONE.actionWidth}
        safeBoxHeight={LONGFORM_SAFE_ZONE.actionHeight}
        bloomTop={460}
        bloomLeft={960}
      >
        {/* Hero Visual Area */}
        {layout !== "typo_hero" && (
          <div
            style={{
              position: "absolute",
              top: heroTop,
              left: heroLeft,
              width: heroW,
              height: heroH,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "visible",
            }}
          >
            {renderHeroSlot(heroW, heroH)}
          </div>
        )}

        {/* Kinetic Typography Area */}
        <TypographyStack
          scene={scene}
          luminance={scene.luminance}
          brandTheme={brandTheme}
          top={typoTop}
          left={typoLeft}
          width={typoWidth}
          height={typoHeight}
          align={typoAlign}
        />
      </SafeZoneContainer>

      {/* Full-Canvas Optical Exit Transition */}
      <SceneTransitionOverlay
        progress={transitionProgress}
        type={scene.transitionOut}
      />
    </AbsoluteFill>
  );
};
