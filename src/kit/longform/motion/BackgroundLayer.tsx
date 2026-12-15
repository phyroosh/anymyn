import React from "react";
import { AbsoluteFill } from "remotion";
import { HYBRID_STAGE, HYBRID_THEMES, HybridSurface } from "../hybrid/tokens";

export interface BackgroundLayerProps {
  surface: HybridSurface;
  /** Optional accent color for centered radial spotlight behind the stage. */
  spotlightColor?: string;
  spotlightOpacity?: number;
  /** Architectural 1px grid opacity (0 to disable). */
  gridOpacity?: number;
  /** Subtle inner vignette strength (0..1) keeping outer 90px safe margins uniform. */
  vignetteOpacity?: number;
}

/**
 * Layer 1 (Background): Studio surface + subtle 1px architectural grid +
 * centered radial spotlight + soft vignette so no frame ever feels flat or empty.
 */
export const BackgroundLayer: React.FC<BackgroundLayerProps> = ({
  surface,
  spotlightColor,
  spotlightOpacity = 0.16,
  gridOpacity = 0.85,
  vignetteOpacity = 0.32,
}) => {
  const palette = HYBRID_THEMES[surface];
  const { width, height } = HYBRID_STAGE;
  const glowHex = spotlightColor ?? palette.gold;

  return (
    <AbsoluteFill
      style={{
        width,
        height,
        backgroundColor: palette.bg,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle 1px architectural grid */}
      {gridOpacity > 0 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: "absolute", inset: 0, opacity: gridOpacity }}
        >
          <defs>
            <pattern
              id={`motion-grid-${surface}`}
              width={80}
              height={80}
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke={palette.grid}
                strokeWidth={1.1}
              />
            </pattern>
          </defs>
          <rect width={width} height={height} fill={`url(#motion-grid-${surface})`} />
        </svg>
      )}

      {/* Centered Radial Spotlight behind hero stage (fades smoothly before outer safe margins) */}
      <div
        style={{
          position: "absolute",
          left: 220,
          right: 220,
          top: 90,
          bottom: 120,
          borderRadius: "50%",
          background: `radial-gradient(ellipse at center, ${glowHex} 0%, transparent 68%)`,
          opacity: spotlightOpacity,
          filter: "blur(24px)",
        }}
      />

      {/* Subtle studio vignette (only on dark void/emerald surfaces so light surfaces stay airy) */}
      {vignetteOpacity > 0 && (surface === "void" || surface === "emerald") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at 50% 46%, transparent 52%, rgba(0, 0, 0, ${vignetteOpacity.toFixed(
              2
            )}) 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
