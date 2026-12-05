import React from "react";
import { useCurrentFrame } from "remotion";
import { SmartHeroSlot } from "../media/SmartHeroSlot";
import { EntranceStyle, RevealStyle, SceneAssetBundle } from "../media/types";
import { SafeZoneContainer } from "./SafeZoneContainer";
import { SceneTransitionOverlay } from "./Transitions";
import { TypographyStack } from "./Typography";
import { BrandTheme, SceneMeta } from "./types";

export interface UnifiedSceneRendererProps {
  scene: SceneMeta;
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
 * Canonical 9:16 scene renderer pairing SmartHeroSlot (real-world assets + SVG fallback)
 * with SafeZoneContainer, kinetic TypographyStack, and optical SceneTransitionOverlay.
 */
export const UnifiedSceneRenderer: React.FC<UnifiedSceneRendererProps> = ({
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
    frame >= transitionStart
      ? Math.min(
          1,
          Math.max(0, (frame - transitionStart) / scene.transitionDuration)
        )
      : 0;

  return (
    <SafeZoneContainer
      luminance={scene.luminance}
      durationFrames={scene.durationFrames}
      cameraMotion={scene.cameraMotion}
      cameraImpulses={scene.cameraImpulses}
      brandTheme={brandTheme}
    >
      {/* Hero Visual Area (Upper Zone, Y: 300 to 780 within 1080x1920) */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 0,
          right: 0,
          height: 460,
          overflow: "visible",
        }}
      >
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
          cutoutMaxWidth={cutoutMaxWidth}
          cutoutMaxHeight={cutoutMaxHeight}
          showAttribution={showAttribution}
          fallback={fallbackHero}
        />
      </div>

      {/* Kinetic Typography Area (Lower Zone, Y: 820 to 1240 within 1080x1920) */}
      <TypographyStack scene={scene} luminance={scene.luminance} brandTheme={brandTheme} />

      {/* Scene Exit Transition Overlay */}
      <SceneTransitionOverlay
        progress={transitionProgress}
        type={scene.transitionOut}
      />
    </SafeZoneContainer>
  );
};
