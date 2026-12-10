import React from "react";
import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { LuminanceType } from "../scene/types";
import { PreparedAssetRef, RevealStyle } from "./types";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);

export interface MaskedPhotoCardProps {
  asset: PreparedAssetRef;
  luminance: LuminanceType;
  revealStyle?: RevealStyle;
  cardWidth?: number;
  cardHeight?: number;
  left?: number;
  top?: number;
  kenBurnsScale?: [number, number];
  panX?: [number, number];
  durationFrames?: number;
  dimOverlay?: number;
  showFrameReticles?: boolean;
  showAttribution?: boolean;
  useBlurredPlate?: boolean;
  borderRadius?: number;
  containerWidth?: number;
  containerHeight?: number;
}

/**
 * Integrates real photography into masked editorial frames with animated
 * geometric clip-path reveals, Ken Burns motion, luminance grading, and reticles.
 */
export const MaskedPhotoCard: React.FC<MaskedPhotoCardProps> = ({
  asset,
  luminance,
  revealStyle = "diagonal_wipe",
  cardWidth = 760,
  cardHeight = 420,
  left,
  top,
  kenBurnsScale = [1.0, 1.08],
  panX = [-10, 10],
  durationFrames = 240,
  dimOverlay = 0.16,
  showFrameReticles = true,
  showAttribution = false,
  useBlurredPlate = false,
  borderRadius = 22,
  containerWidth = 900,
  containerHeight = 460,
}) => {
  const frame = useCurrentFrame();

  const resolvedLeft = left ?? Math.round((containerWidth - cardWidth) / 2);
  const resolvedTop = top ?? Math.round((containerHeight - cardHeight) / 2);

  // Reveal starts partially open at frame 0 (Zero-Blank-Frame invariant) and completes smoothly
  const revealP = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  let clipPath = "inset(0% round 22px)";
  if (revealStyle === "iris_circle") {
    const r = interpolate(revealP, [0, 1], [34, 82]);
    clipPath = `circle(${r}% at 50% 50%)`;
  } else if (revealStyle === "diagonal_wipe") {
    const edge = interpolate(revealP, [0, 1], [48, 100]);
    const lower = Math.min(100, edge + 18);
    clipPath = `polygon(0% 0%, ${lower}% 0%, ${edge}% 100%, 0% 100%)`;
  } else if (revealStyle === "split_curtain") {
    const insetPct = interpolate(revealP, [0, 1], [24, 0]);
    clipPath = `inset(0% ${insetPct}% 0% ${insetPct}% round ${borderRadius}px)`;
  } else if (revealStyle === "editorial_arch") {
    const insetTop = interpolate(revealP, [0, 1], [16, 0]);
    clipPath = `inset(${insetTop}% 0% 0% 0% round 140px 140px 22px 22px)`;
  } else {
    const insetPct = interpolate(revealP, [0, 1], [8, 0]);
    clipPath = `inset(${insetPct}% round ${borderRadius}px)`;
  }

  const kbScale = interpolate(
    frame,
    [0, durationFrames],
    kenBurnsScale,
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const kbPanX = interpolate(frame, [0, durationFrames], panX, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const frameBorderColor =
    luminance === "light"
      ? "rgba(25, 25, 25, 0.16)"
      : luminance === "accent"
        ? "rgba(56, 225, 229, 0.32)"
        : "rgba(255, 255, 255, 0.18)";

  const imgSrc =
    useBlurredPlate && asset.plateSrc ? asset.plateSrc : asset.src;

  const gradeFilter =
    luminance === "dark"
      ? "contrast(1.06) saturate(1.04)"
      : luminance === "accent"
        ? "contrast(1.05) saturate(0.95)"
        : "contrast(1.03) brightness(1.02)";

  return (
    <div
      style={{
        position: "absolute",
        left: resolvedLeft,
        top: resolvedTop,
        width: cardWidth,
        height: cardHeight,
      }}
    >
      {/* Grounded Ambient Card Shadow */}
      <div
        style={{
          position: "absolute",
          inset: 6,
          borderRadius,
          boxShadow:
            luminance === "light"
              ? "0 24px 48px rgba(0,0,0,0.16)"
              : "0 28px 60px rgba(0,0,0,0.68)",
          pointerEvents: "none",
        }}
      />

      {/* Masked Photographic Viewport */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius,
          overflow: "hidden",
          clipPath,
          border: `1.5px solid ${frameBorderColor}`,
          backgroundColor: luminance === "light" ? "#D8D8D8" : "#121212",
        }}
      >
        <Img
          src={staticFile(imgSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${Math.round(asset.focus.x * 100)}% ${Math.round(asset.focus.y * 100)}%`,
            transform: `scale(${kbScale}) translateX(${kbPanX}px)`,
            filter: gradeFilter,
          }}
        />

        {/* Luminance-Harmonized Atmosphere Scrim */}
        {dimOverlay > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                luminance === "accent"
                  ? `linear-gradient(180deg, rgba(8,91,58,${dimOverlay * 0.45}) 0%, rgba(4,40,26,${dimOverlay}) 100%)`
                  : `linear-gradient(180deg, rgba(0,0,0,${dimOverlay * 0.35}) 0%, rgba(0,0,0,${dimOverlay}) 100%)`,
              pointerEvents: "none",
            }}
          />
        )}

        {showAttribution && asset.attribution && (
          <div
            style={{
              position: "absolute",
              right: 14,
              bottom: 12,
              padding: "4px 10px",
              borderRadius: 6,
              backgroundColor: "rgba(0,0,0,0.52)",
              color: "rgba(255,255,255,0.82)",
              fontSize: 13,
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.01em",
            }}
          >
            {asset.attribution}
          </div>
        )}
      </div>

      {/* Motion-Designer Corner Registration Brackets */}
      {showFrameReticles && (
        <svg
          width={cardWidth + 20}
          height={cardHeight + 20}
          viewBox={`0 0 ${cardWidth + 20} ${cardHeight + 20}`}
          fill="none"
          style={{
            position: "absolute",
            left: -10,
            top: -10,
            pointerEvents: "none",
            opacity: interpolate(revealP, [0, 1], [0.4, 0.88]),
          }}
        >
          <path
            d="M 2 24 L 2 2 L 24 2"
            stroke={frameBorderColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d={`M ${cardWidth - 4} 2 L ${cardWidth + 18} 2 L ${cardWidth + 18} 24`}
            stroke={frameBorderColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d={`M 2 ${cardHeight - 4} L 2 ${cardHeight + 18} L 24 ${cardHeight + 18}`}
            stroke={frameBorderColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d={`M ${cardWidth - 4} ${cardHeight + 18} L ${cardWidth + 18} ${cardHeight + 18} L ${cardWidth + 18} ${cardHeight - 4}`}
            stroke={frameBorderColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
};
