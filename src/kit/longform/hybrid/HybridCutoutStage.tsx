import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { HYBRID_EASING } from "./tokens";

export interface HybridCutoutProps {
  /** Path relative to public/ */
  src: string;
  width: number;
  height: number;
  startFrame?: number;
  durationFrames?: number;
  /** Optional subtle entrance direction (clean Manim deceleration, zero bounce). */
  slideFrom?: "none" | "bottom" | "left" | "right";
  /** Optional soft grounding shadow for studio realism. */
  softShadow?: boolean;
  /** Optional scale multiplier over held beat. */
  scaleTo?: number;
  opacity?: number;
  style?: React.CSSProperties;
}

/**
 * Clean real-world cutout or studio image integrated onto the Hybrid canvas
 * using Manim-smooth deceleration curves (no janky spring overshoot).
 */
export const HybridCutout: React.FC<HybridCutoutProps> = ({
  src,
  width,
  height,
  startFrame = 0,
  durationFrames = 22,
  slideFrom = "bottom",
  softShadow = true,
  scaleTo = 1.0,
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();

  // At localFrame = 0 with startFrame = 0, stay immediately visible (>= 0.85 scale & opacity > 0)
  const p =
    startFrame === 0 && frame === 0
      ? 1
      : interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: HYBRID_EASING.growArrow,
        });

  const baseAlpha = startFrame === 0 ? Math.max(0.92, p) : p;
  const dx =
    slideFrom === "left"
      ? (1 - p) * -42
      : slideFrom === "right"
        ? (1 - p) * 42
        : 0;
  const dy = slideFrom === "bottom" ? (1 - p) * 28 : 0;
  const scale = interpolate(p, [0, 1], [0.92, scaleTo]);

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: baseAlpha * opacity,
        transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${scale.toFixed(3)})`,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          filter: softShadow
            ? "drop-shadow(0 18px 34px rgba(0, 0, 0, 0.42))"
            : undefined,
        }}
      />
    </div>
  );
};

export interface HybridMaskedCardProps {
  src: string;
  width: number;
  height: number;
  label?: string;
  sublabel?: string;
  accentColor: string;
  cardBg: string;
  textColor: string;
  startFrame?: number;
  durationFrames?: number;
}

/**
 * Clean framed photo card (roads, schools, bridges, banks) with smooth clip-path reveal.
 */
export const HybridMaskedCard: React.FC<HybridMaskedCardProps> = ({
  src,
  width,
  height,
  label,
  sublabel,
  accentColor,
  cardBg,
  textColor,
  startFrame = 0,
  durationFrames = 24,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.growArrow,
  });

  if (p <= 0.01) return null;

  const clipRight = ((1 - p) * 100).toFixed(1);

  return (
    <div
      style={{
        width,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: cardBg,
        border: `2.5px solid ${accentColor}`,
        opacity: Math.min(1, p * 1.4),
        clipPath: `inset(0 ${clipRight}% 0 0 round 20px)`,
      }}
    >
      <div style={{ width: "100%", height: height - (label ? 72 : 0), overflow: "hidden" }}>
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${(1.06 - p * 0.06).toFixed(3)})`,
          }}
        />
      </div>
      {label && (
        <div style={{ padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 24, fontWeight: 700, color: textColor }}>{label}</span>
          {sublabel && (
            <span style={{ fontSize: 22, fontWeight: 700, color: accentColor, fontVariantNumeric: "tabular-nums" }}>
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
