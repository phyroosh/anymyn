import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LuminanceType } from "../scene/types";
import { CutoutSubject } from "./CutoutSubject";
import { MaskedPhotoCard } from "./MaskedPhotoCard";
import { getDefaultAccentForLuminance, PreparedAssetRef } from "./types";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);

export interface SplitCompareVisualProps {
  leftAsset: PreparedAssetRef;
  rightAsset?: PreparedAssetRef;
  rightCustomSlot?: React.ReactNode;
  luminance: LuminanceType;
  durationFrames: number;
  accentColor?: string;
  containerWidth?: number;
  containerHeight?: number;
  showFrameReticles?: boolean;
}

/**
 * Side-by-side animated split comparison pairing two real assets or
 * a real-world photo/cutout on the left with a vector graphic on the right.
 */
export const SplitCompareVisual: React.FC<SplitCompareVisualProps> = ({
  leftAsset,
  rightAsset,
  rightCustomSlot,
  luminance,
  durationFrames,
  accentColor: customAccentColor,
  containerWidth = 900,
  containerHeight = 460,
  showFrameReticles = true,
}) => {
  const frame = useCurrentFrame();

  const dividerGrow = interpolate(frame, [0, 18], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const accentColor = customAccentColor ?? getDefaultAccentForLuminance(luminance);
  const halfWidth = Math.round((containerWidth - 80) / 2);
  const halfHeight = containerHeight - 40;
  const maxCutoutW = halfWidth - 50;
  const maxCutoutH = halfHeight - 40;
  const cardW = halfWidth - 15;
  const cardH = halfHeight - 40;
  const rightLeft = containerWidth - 20 - halfWidth;

  return (
    <div
      style={{
        position: "relative",
        width: containerWidth,
        height: containerHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left Half */}
      <div style={{ position: "absolute", left: 20, top: 20, width: halfWidth, height: halfHeight }}>
        {leftAsset.isCutout ? (
          <CutoutSubject
            asset={leftAsset}
            luminance={luminance}
            entrance="slide_left"
            maxWidth={maxCutoutW}
            maxHeight={maxCutoutH}
            containerWidth={halfWidth}
            containerHeight={halfHeight}
          />
        ) : (
          <MaskedPhotoCard
            asset={leftAsset}
            luminance={luminance}
            revealStyle="diagonal_wipe"
            cardWidth={cardW}
            cardHeight={cardH}
            left={8}
            top={20}
            durationFrames={durationFrames}
            showFrameReticles={showFrameReticles}
          />
        )}
      </div>

      {/* Animated Center Divider Rule */}
      <div
        style={{
          position: "absolute",
          left: Math.round(containerWidth / 2) - 1,
          top: 40,
          width: 3,
          height: containerHeight - 80,
          backgroundColor: accentColor,
          borderRadius: 2,
          transformOrigin: "center center",
          transform: `scaleY(${dividerGrow})`,
          boxShadow: `0 0 18px ${accentColor}`,
          zIndex: 10,
        }}
      />

      {/* Right Half */}
      <div style={{ position: "absolute", left: rightLeft, top: 20, width: halfWidth, height: halfHeight }}>
        {rightAsset ? (
          rightAsset.isCutout ? (
            <CutoutSubject
              asset={rightAsset}
              luminance={luminance}
              entrance="slide_right"
              maxWidth={maxCutoutW}
              maxHeight={maxCutoutH}
              containerWidth={halfWidth}
              containerHeight={halfHeight}
            />
          ) : (
            <MaskedPhotoCard
              asset={rightAsset}
              luminance={luminance}
              revealStyle="split_curtain"
              cardWidth={cardW}
              cardHeight={cardH}
              left={8}
              top={20}
              durationFrames={durationFrames}
              showFrameReticles={showFrameReticles}
            />
          )
        ) : (
          rightCustomSlot
        )}
      </div>
    </div>
  );
};
