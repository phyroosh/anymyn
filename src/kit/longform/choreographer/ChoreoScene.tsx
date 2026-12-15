import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import { HYBRID_STAGE, HYBRID_THEMES, HybridSurface } from "../hybrid/tokens";
import { BackgroundLayer } from "../motion/BackgroundLayer";

export type ChoreoCameraMode = "driftIn" | "driftOut" | "floatPan" | "none";

export interface ChoreoSceneProps {
  surface: HybridSurface;
  durationFrames: number;
  spotlightColor?: string;
  spotlightOpacity?: number;
  cameraMove?: ChoreoCameraMode;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  gridOpacity?: number;
  children: React.ReactNode;
}

/**
 * 3-Layer Visual Choreographer Stage:
 *  - Soft light-studio radial environment + 1px architectural grid
 *  - Sub-pixel GPU-composited continuous Camera Drift (zero quantization stutter)
 *  - Smooth Easing.out(cubic) scene crossfades
 */
export const ChoreoScene: React.FC<ChoreoSceneProps> = ({
  surface,
  durationFrames,
  spotlightColor,
  spotlightOpacity = 0.14,
  cameraMove = "driftIn",
  fadeInFrames = 24,
  fadeOutFrames = 26,
  gridOpacity = 0.78,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = HYBRID_STAGE;

  let contentOpacity = 1;
  if (fadeInFrames > 0 && frame < fadeInFrames) {
    contentOpacity *= interpolate(frame, [0, fadeInFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  }
  if (fadeOutFrames > 0 && frame > durationFrames - fadeOutFrames) {
    contentOpacity *= interpolate(
      frame,
      [durationFrames - fadeOutFrames, durationFrames],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );
  }

  let camScale = 1.0;
  let camX = 0;
  let camY = 0;
  if (cameraMove === "driftIn") {
    camScale = interpolate(frame, [0, Math.max(1, durationFrames)], [1.0, 1.05], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (cameraMove === "driftOut") {
    camScale = interpolate(frame, [0, Math.max(1, durationFrames)], [1.05, 1.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (cameraMove === "floatPan") {
    camX = Math.sin(frame / 72) * 5;
    camY = Math.cos(frame / 86) * 3.5;
    camScale = 1.018;
  }

  return (
    <AbsoluteFill
      style={{
        width,
        height,
        backgroundColor: HYBRID_THEMES[surface].bg,
        overflow: "hidden",
        fontFamily: FONTS.authority,
      }}
    >
      <BackgroundLayer
        surface={surface}
        spotlightColor={spotlightColor}
        spotlightOpacity={spotlightOpacity}
        gridOpacity={gridOpacity}
        vignetteOpacity={0.2}
      />
      <AbsoluteFill
        style={{
          opacity: contentOpacity,
          transform: `translate3d(${camX}px, ${camY}px, 0) scale(${camScale})`,
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
