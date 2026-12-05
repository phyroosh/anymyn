import React from "react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LuminanceType } from "../scene/types";
import {
  computeFittedRect,
  EntranceStyle,
  getDefaultAccentForLuminance,
  PreparedAssetRef,
} from "./types";

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

export interface CutoutSubjectProps {
  asset: PreparedAssetRef;
  luminance: LuminanceType;
  entrance?: EntranceStyle;
  maxWidth?: number;
  maxHeight?: number;
  containerWidth?: number;
  containerHeight?: number;
  offsetX?: number;
  offsetY?: number;
  rotationDeg?: number;
  tiltDeg?: number;
  outlineColor?: string;
  outlineWidth?: number;
  outlineStartFrame?: number;
  emphasisFrameOffset?: number;
  showFloorShadow?: boolean;
  enableFloat?: boolean;
}

/**
 * Choreographs a transparent cutout PNG into a grounded 2.5D motion subject
 * with Zero-Blank-Frame entrance, studio shadow, animated contour outline, and micro-float.
 */
export const CutoutSubject: React.FC<CutoutSubjectProps> = ({
  asset,
  luminance,
  entrance = "spring_pop",
  maxWidth = 520,
  maxHeight = 420,
  containerWidth = 900,
  containerHeight = 460,
  offsetX = 0,
  offsetY = 0,
  rotationDeg = 0,
  tiltDeg = 4,
  outlineColor,
  outlineWidth = 3,
  outlineStartFrame = 8,
  emphasisFrameOffset,
  showFloorShadow = true,
  enableFloat = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rect = computeFittedRect(
    asset.width,
    asset.height,
    maxWidth,
    maxHeight,
    containerWidth,
    containerHeight
  );

  const settle = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.85 },
  });

  // Zero-Blank-Frame compliant entrance values at frame = 0
  let enterX = 0;
  let enterY = 0;
  let enterScale = 1;
  let enterRot = 0;
  const opacity = interpolate(frame, [0, 7], [0.84, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  switch (entrance) {
    case "slide_left":
      enterX = interpolate(settle, [0, 1], [-58, 0]);
      enterScale = interpolate(settle, [0, 1], [0.94, 1]);
      break;
    case "slide_right":
      enterX = interpolate(settle, [0, 1], [58, 0]);
      enterScale = interpolate(settle, [0, 1], [0.94, 1]);
      break;
    case "slide_up":
      enterY = interpolate(settle, [0, 1], [38, 0]);
      enterScale = interpolate(settle, [0, 1], [0.93, 1]);
      break;
    case "tilt_settle":
      enterRot = interpolate(settle, [0, 1], [-6, 0]);
      enterScale = interpolate(settle, [0, 1], [0.92, 1]);
      break;
    case "spring_pop":
    default:
      enterScale = interpolate(settle, [0, 1], [0.9, 1]);
      enterY = interpolate(settle, [0, 1], [16, 0]);
      break;
  }

  // Optional beat emphasis pulse synchronized with narration keyword
  let beatPulse = 1;
  if (emphasisFrameOffset !== undefined && frame >= emphasisFrameOffset) {
    const dt = frame - emphasisFrameOffset;
    if (dt < 20) {
      beatPulse = 1 + Math.sin((dt / 20) * Math.PI) * 0.055;
    }
  }

  const floatY = enableFloat ? Math.sin((frame / 42) * Math.PI) * 4.5 : 0;
  const floatRotY = enableFloat ? Math.sin((frame / 70) * Math.PI) * tiltDeg : 0;

  // Contour outline defaults to crisp sticker white on light/dark or subtle cyan rim
  const activeOutlineColor =
    outlineColor ??
    (luminance === "light"
      ? "rgba(255, 255, 255, 0.96)"
      : getDefaultAccentForLuminance(luminance));
  const outlineReveal = interpolate(
    frame,
    [outlineStartFrame, outlineStartFrame + 14],
    [0.35, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT_EXPO }
  );
  const strokePx = Math.max(0, outlineWidth * outlineReveal);

  const depthShadow =
    luminance === "light"
      ? "drop-shadow(0 20px 28px rgba(0, 0, 0, 0.28))"
      : "drop-shadow(0 24px 36px rgba(0, 0, 0, 0.72))";

  const rimGlow =
    luminance === "dark" && asset.meanLuminance < 0.36
      ? "drop-shadow(0 0 18px rgba(255, 255, 255, 0.22))"
      : "";

  const contourDrops =
    strokePx > 0.2
      ? [
          `drop-shadow(${strokePx.toFixed(1)}px 0 0 ${activeOutlineColor})`,
          `drop-shadow(-${strokePx.toFixed(1)}px 0 0 ${activeOutlineColor})`,
          `drop-shadow(0 ${strokePx.toFixed(1)}px 0 ${activeOutlineColor})`,
          `drop-shadow(0 -${strokePx.toFixed(1)}px 0 ${activeOutlineColor})`,
        ].join(" ")
      : "";

  const combinedFilter = [contourDrops, rimGlow, depthShadow]
    .filter(Boolean)
    .join(" ");

  const floorShadowOpacity = interpolate(settle, [0, 1], [0.22, 0.52]);

  return (
    <div
      style={{
        position: "absolute",
        left: rect.left + offsetX,
        top: rect.top + offsetY,
        width: rect.width,
        height: rect.height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 950,
        pointerEvents: "none",
      }}
    >
      {showFloorShadow && (
        <div
          style={{
            position: "absolute",
            bottom: -14,
            left: "50%",
            width: Math.round(rect.width * 0.72),
            height: 36,
            transform: `translateX(-50%) scale(${0.92 + settle * 0.08})`,
            background:
              luminance === "light"
                ? "radial-gradient(closest-side, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 100%)"
                : "radial-gradient(closest-side, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 100%)",
            opacity: floorShadowOpacity,
          }}
        />
      )}

      <div
        style={{
          width: "100%",
          height: "100%",
          opacity,
          transform: `translate(${enterX}px, ${enterY + floatY}px) scale(${enterScale * beatPulse}) rotate(${rotationDeg + enterRot}deg) rotateY(${floatRotY}deg)`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={staticFile(asset.src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            filter: combinedFilter || undefined,
          }}
        />
      </div>
    </div>
  );
};
