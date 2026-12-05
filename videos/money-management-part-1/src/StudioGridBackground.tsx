import React from 'react';
import { THEME } from './theme';

export interface StudioGridBackgroundProps {
  cameraPanX?: number;
  cameraPanY?: number;
  lightFocusX?: number;
  lightFocusY?: number;
  horizonY?: number;
  gridOpacity?: number;
}

export const StudioGridBackground: React.FC<StudioGridBackgroundProps> = ({
  cameraPanX = 0,
  cameraPanY = 0,
  lightFocusX = 50,
  lightFocusY = 38,
  horizonY = THEME.layout.defaultHorizonY,
  gridOpacity = 1.0,
}) => {
  const width = THEME.layout.width;
  const height = THEME.layout.height;

  const vanishingX = width / 2 + cameraPanX * 0.35;
  const currentHorizonY = horizonY + cameraPanY * 0.25;

  // Perspective transversal floor lines
  const floorDepth = height - currentHorizonY;
  const numTransversals = 14;
  const transversalYPositions: number[] = [];
  for (let i = 1; i <= numTransversals; i++) {
    const t = i / numTransversals;
    const y = currentHorizonY + floorDepth * Math.pow(t, 1.85);
    transversalYPositions.push(y);
  }

  // Perspective longitudinal lines
  const numLongitudinals = 16;
  const bottomSpread = width * 1.8;
  const longitudinalEnds: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i <= numLongitudinals; i++) {
    const t = i / numLongitudinals;
    const xBottom = -width * 0.4 + bottomSpread * t + cameraPanX;
    longitudinalEnds.push({
      x1: vanishingX,
      y1: currentHorizonY,
      x2: xBottom,
      y2: height + 50,
    });
  }

  // Wall vertical architectural lines
  const numWallLines = 10;
  const wallLines: number[] = [];
  for (let i = 0; i <= numWallLines; i++) {
    const x = (width / numWallLines) * i;
    wallLines.push(x);
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width,
        height,
        backgroundColor: THEME.colors.bgWall,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* 1. Volumetric Overhead Studio Illumination (Spotlight Gradient) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 900px 850px at ${lightFocusX}% ${lightFocusY}%, ${THEME.colors.bgWallIlluminated} 0%, rgba(243, 239, 229, 0.75) 60%, ${THEME.colors.bgWall} 100%)`,
        }}
      />

      {/* 2. Delicate Architectural Perspective Floor Grid */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: gridOpacity,
        }}
        viewBox={`0 0 ${width} ${height}`}
      >
        <defs>
          <linearGradient id="gridFadeMM" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={THEME.colors.gridLine} stopOpacity={0.15} />
            <stop offset="60%" stopColor={THEME.colors.gridLine} stopOpacity={0.7} />
            <stop offset="100%" stopColor={THEME.colors.gridLine} stopOpacity={0.9} />
          </linearGradient>

          <linearGradient id="horizonGlowMM" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={THEME.colors.bgWallIlluminated} stopOpacity={0.8} />
            <stop offset="100%" stopColor={THEME.colors.bgFloor} stopOpacity={0.4} />
          </linearGradient>
        </defs>

        {/* Studio Floor Shading */}
        <rect
          x={0}
          y={currentHorizonY}
          width={width}
          height={floorDepth}
          fill={THEME.colors.bgFloor}
          opacity={0.35}
        />

        {/* Soft Horizon Line Transition */}
        <line
          x1={0}
          y1={currentHorizonY}
          x2={width}
          y2={currentHorizonY}
          stroke={THEME.colors.gridLineHorizon}
          strokeWidth={1.5}
        />

        {/* Perspective Longitudinal Grid Rays */}
        {longitudinalEnds.map((l, idx) => (
          <line
            key={`long-${idx}`}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="url(#gridFadeMM)"
            strokeWidth={1.2}
          />
        ))}

        {/* Perspective Transversal Depth Lines */}
        {transversalYPositions.map((y, idx) => (
          <line
            key={`trans-${idx}`}
            x1={0}
            y1={y}
            x2={width}
            y2={y}
            stroke={THEME.colors.gridLine}
            strokeWidth={1 + idx * 0.12}
            strokeOpacity={0.3 + (idx / numTransversals) * 0.6}
          />
        ))}

        {/* Subtle Architectural Vertical Lines on Background Wall */}
        {wallLines.map((x, idx) => (
          <line
            key={`wall-${idx}`}
            x1={x}
            y1={0}
            x2={x}
            y2={currentHorizonY}
            stroke={THEME.colors.gridLine}
            strokeWidth={0.8}
            strokeDasharray="4 8"
            strokeOpacity={0.3}
          />
        ))}
      </svg>

      {/* 3. Subtle Vignette Border for Cinematic Depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 160px rgba(80, 68, 52, 0.08)',
        }}
      />
    </div>
  );
};
