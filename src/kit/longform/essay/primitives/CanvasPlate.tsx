import React from "react";
import { AbsoluteFill } from "remotion";
import { ESSAY_COLORS, ESSAY_STAGE, ESSAY_Z_INDEX } from "../tokens";

export type GridVariant = "none" | "cartesian" | "isometric";

export interface CanvasPlateProps {
  grid?: GridVariant;
  gridSpacingPx?: number;
  gridOpacity?: number;
}

/**
 * Layer 1 & 2: Strict #0B0E20 Deep Midnight Navy canvas + subtle 1px #1D2038 lattice.
 * Enforces 0% film grain, 0% vignette, 0% bloom, and 0% drop shadow.
 */
export const CanvasPlate: React.FC<CanvasPlateProps> = ({
  grid = "cartesian",
  gridSpacingPx = 90,
  gridOpacity = 0.85,
}) => {
  const { width, height } = ESSAY_STAGE;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ESSAY_COLORS.canvas,
        width,
        height,
        overflow: "hidden",
        zIndex: ESSAY_Z_INDEX.canvas,
      }}
    >
      {grid === "cartesian" && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: "absolute",
            inset: 0,
            opacity: gridOpacity,
            zIndex: ESSAY_Z_INDEX.grid,
            pointerEvents: "none",
          }}
        >
          <defs>
            <pattern
              id="essay-cartesian-grid"
              width={gridSpacingPx}
              height={gridSpacingPx}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${gridSpacingPx} 0 L 0 0 0 ${gridSpacingPx}`}
                fill="none"
                stroke={ESSAY_COLORS.grid}
                strokeWidth={1.2}
              />
            </pattern>
          </defs>
          <rect width={width} height={height} fill="url(#essay-cartesian-grid)" />
        </svg>
      )}

      {grid === "isometric" && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: "absolute",
            inset: 0,
            opacity: gridOpacity,
            zIndex: ESSAY_Z_INDEX.grid,
            pointerEvents: "none",
          }}
        >
          <defs>
            <pattern
              id="essay-iso-grid"
              width={gridSpacingPx}
              height={Math.round(gridSpacingPx * 1.732)}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M 0 0 L ${gridSpacingPx} ${Math.round(gridSpacingPx * 1.732)} M ${gridSpacingPx} 0 L 0 ${Math.round(gridSpacingPx * 1.732)} M 0 ${Math.round(gridSpacingPx * 0.866)} L ${gridSpacingPx} ${Math.round(gridSpacingPx * 0.866)}`}
                fill="none"
                stroke={ESSAY_COLORS.grid}
                strokeWidth={1.1}
              />
            </pattern>
          </defs>
          <rect width={width} height={height} fill="url(#essay-iso-grid)" />
        </svg>
      )}
    </AbsoluteFill>
  );
};
