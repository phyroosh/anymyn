import React from "react";
import { interpolate } from "remotion";
import { clamp01, EASE_OUT_EXPO } from "./physics";

export interface ShatterCrackOverlayProps {
  /** 0..1 progress of hairline cracks creeping before fracture. */
  crackProgress: number;
  color: string;
}

/**
 * Custom jagged SVG fracture overlay drawn across a word right before it shatters.
 */
export const ShatterCrackOverlay: React.FC<ShatterCrackOverlayProps> = ({
  crackProgress,
  color,
}) => {
  const p = clamp01(crackProgress);
  if (p <= 0.02) return null;

  const dashLen = 140;
  const strokeOffset = dashLen * (1 - p);

  return (
    <svg
      viewBox="0 0 200 80"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        inset: "-4px -6px",
        width: "calc(100% + 12px)",
        height: "calc(100% + 8px)",
        pointerEvents: "none",
        zIndex: 5,
        overflow: "visible",
      }}
    >
      <path
        d="M 18 12 L 58 38 L 42 66 M 58 38 L 106 42 L 138 14 M 106 42 L 146 68 M 138 14 L 184 36"
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashLen}
        strokeDashoffset={strokeOffset}
        opacity={0.92}
      />
      <path
        d="M 76 6 L 96 34 L 160 54"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeDasharray={dashLen}
        strokeDashoffset={dashLen * (1 - clamp01((p - 0.25) / 0.75))}
        opacity={0.75}
      />
    </svg>
  );
};

export interface ImpactShockwaveProps {
  /** Frames elapsed since impact struck (>= 0). */
  elapsedFrames: number;
  color: string;
  intensity?: number;
  variant?: "ring" | "seam_burst";
  /** Horizontal anchor inside word box ("0%" = left seam, "50%" = center, "100%" = right seam). */
  anchorLeft?: string;
}

/**
 * Expanding SVG shockwave ring & directional radial ticks on slam or collision impact.
 */
export const ImpactShockwave: React.FC<ImpactShockwaveProps> = ({
  elapsedFrames,
  color,
  intensity = 1,
  variant = "ring",
  anchorLeft = "50%",
}) => {
  if (elapsedFrames < 0 || elapsedFrames > 22) return null;

  const p = interpolate(elapsedFrames, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const opacity = interpolate(elapsedFrames, [0, 4, 20], [0.95, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (variant === "seam_burst") {
    const r = (12 + p * 68) * intensity;
    return (
      <svg
        width={220}
        height={160}
        viewBox="-110 -80 220 160"
        style={{
          position: "absolute",
          left: anchorLeft,
          top: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 6,
          overflow: "visible",
          opacity,
        }}
      >
        <ellipse
          cx={0}
          cy={0}
          rx={r * 0.48}
          ry={r * 0.95}
          fill="none"
          stroke={color}
          strokeWidth={3.2 * (1 - p * 0.65)}
        />
        {[-65, -35, 0, 35, 65].map((angleDeg, idx) => {
          const rad = (angleDeg * Math.PI) / 180;
          const x1 = Math.cos(rad) * (12 + p * 24) * intensity;
          const y1 = Math.sin(rad) * (14 + p * 32) * intensity;
          const x2 = Math.cos(rad) * (28 + p * 68) * intensity;
          const y2 = Math.sin(rad) * (32 + p * 74) * intensity;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={idx % 2 === 0 ? "#FFFFFF" : color}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }

  const rx = (48 + p * 110) * intensity;
  const ry = (16 + p * 32) * intensity;

  return (
    <svg
      width={320}
      height={120}
      viewBox="-160 -60 320 120"
      style={{
        position: "absolute",
        left: "50%",
        bottom: -24,
        transform: "translateX(-50%)",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "visible",
        opacity,
      }}
    >
      <ellipse
        cx={0}
        cy={0}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth={3.2 * (1 - p * 0.7)}
      />
      <ellipse
        cx={0}
        cy={0}
        rx={rx * 0.68}
        ry={ry * 0.65}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={0.55}
        strokeWidth={1.6 * (1 - p * 0.7)}
      />
    </svg>
  );
};
