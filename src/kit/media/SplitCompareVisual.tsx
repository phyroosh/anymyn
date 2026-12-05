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
}) => {
  const frame = useCurrentFrame();

  const dividerGrow = interpolate(frame, [0, 18], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const accentColor = customAccentColor ?? getDefaultAccentForLuminance(luminance);

  return (
    <div
      style={{
        position: "relative",
        width: 900,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left Half */}
      <div style={{ position: "absolute", left: 20, top: 20, width: 410, height: 420 }}>
        {leftAsset.isCutout ? (
          <CutoutSubject
            asset={leftAsset}
            luminance={luminance}
            entrance="slide_left"
            maxWidth={360}
            maxHeight={380}
            containerWidth={410}
            containerHeight={420}
          />
        ) : (
          <MaskedPhotoCard
            asset={leftAsset}
            luminance={luminance}
            revealStyle="diagonal_wipe"
            cardWidth={395}
            cardHeight={380}
            left={8}
            top={20}
            durationFrames={durationFrames}
            showFrameReticles={true}
          />
        )}
      </div>

      {/* Animated Center Divider Rule */}
      <div
        style={{
          position: "absolute",
          left: 449,
          top: 40,
          width: 3,
          height: 380,
          backgroundColor: accentColor,
          borderRadius: 2,
          transformOrigin: "center center",
          transform: `scaleY(${dividerGrow})`,
          boxShadow: `0 0 18px ${accentColor}`,
          zIndex: 10,
        }}
      />

      {/* Right Half */}
      <div style={{ position: "absolute", left: 470, top: 20, width: 410, height: 420 }}>
        {rightAsset ? (
          rightAsset.isCutout ? (
            <CutoutSubject
              asset={rightAsset}
              luminance={luminance}
              entrance="slide_right"
              maxWidth={360}
              maxHeight={380}
              containerWidth={410}
              containerHeight={420}
            />
          ) : (
            <MaskedPhotoCard
              asset={rightAsset}
              luminance={luminance}
              revealStyle="split_curtain"
              cardWidth={395}
              cardHeight={380}
              left={8}
              top={20}
              durationFrames={durationFrames}
              showFrameReticles={true}
            />
          )
        ) : (
          rightCustomSlot
        )}
      </div>
    </div>
  );
};
