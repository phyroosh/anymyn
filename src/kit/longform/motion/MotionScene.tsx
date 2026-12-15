import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import { HYBRID_EASING, HYBRID_STAGE, HYBRID_THEMES, HybridSurface } from "../hybrid/tokens";
import { BackgroundLayer } from "./BackgroundLayer";
import { CameraMoveType, CameraRig } from "./CameraRig";
import { FlashEvent, ImpactFlash } from "./ImpactFlash";

export interface MotionSceneProps {
  surface: HybridSurface;
  durationFrames: number;
  spotlightColor?: string;
  spotlightOpacity?: number;
  cameraMove?: CameraMoveType;
  punchFrames?: number[];
  flashes?: FlashEvent[];
  fadeInFrames?: number;
  fadeOutFrames?: number;
  gridOpacity?: number;
  children: React.ReactNode;
}

/**
 * Modular 4-Layer Motion Scene Wrapper:
 * Layer 1: BackgroundLayer (studio surface + 1px architectural grid + spotlight + vignette)
 * Layer 2 & 3: Hero Cutouts & Procedural React/SVG props (children)
 * Layer 4: CameraRig micro-motion + ImpactFlash + HybridEditorialStack
 */
export const MotionScene: React.FC<MotionSceneProps> = ({
  surface,
  durationFrames,
  spotlightColor,
  spotlightOpacity = 0.17,
  cameraMove = "slowZoomIn",
  punchFrames = [],
  flashes = [],
  fadeInFrames = 0,
  fadeOutFrames = 14,
  gridOpacity = 0.85,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = HYBRID_STAGE;

  let contentOpacity = 1;
  if (fadeInFrames > 0 && frame < fadeInFrames) {
    contentOpacity *= interpolate(frame, [0, fadeInFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: HYBRID_EASING.chapterClear,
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
        easing: HYBRID_EASING.chapterClear,
      }
    );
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
      />
      <AbsoluteFill style={{ opacity: contentOpacity }}>
        <CameraRig
          durationFrames={durationFrames}
          cameraMove={cameraMove}
          punchFrames={punchFrames}
        >
          {children}
        </CameraRig>
        {flashes.length > 0 && <ImpactFlash flashes={flashes} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
