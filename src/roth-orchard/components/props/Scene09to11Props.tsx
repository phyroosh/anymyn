import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * SCENE 09: The Tax-Free Canopy
 * Neon Electric Cyan (#00E5FF) vector sapling branching upward with 7 glowing circular apple nodes.
 */
export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Branch trim-path draw from frame 10 to 45
  const branchDraw = interpolate(frame, [10, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Soft cyan breathing glow
  const glowPulse = Math.sin((frame / 22) * Math.PI) * 0.2 + 0.8;

  // 7 apple nodes lighting up sequentially around frame 106 to 140
  const nodeStart = 106;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="740" height="420" viewBox="0 0 740 420" fill="none">
        <defs>
          <radialGradient
            id="cyanBloom"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#00E5FF" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>

          <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft Ambient Cyan Pool */}
        <circle
          cx="370"
          cy="200"
          r={180 * glowPulse}
          fill="url(#cyanBloom)"
          opacity="0.75"
        />

        {/* Glowing Base Seed Pip */}
        <g transform="translate(370, 340)">
          <path
            d="M 0 -12 C 8 -3, 9 6, 0 10 C -9 6, -8 -3, 0 -12 Z"
            fill="#00E5FF"
            filter="url(#cyanGlow)"
          />
          <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
        </g>

        {/* Branching Tree Canopy Vector Lines */}
        <g filter="url(#cyanGlow)" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round" opacity={branchDraw}>
          {/* Main Trunk */}
          <line x1="370" y1="330" x2="370" y2="230" />

          {/* Left Primary Branch */}
          <path d="M 370 270 Q 320 230, 260 210" fill="none" />
          <path d="M 290 220 Q 260 170, 220 150" fill="none" />
          <path d="M 260 210 Q 230 200, 190 200" fill="none" />

          {/* Right Primary Branch */}
          <path d="M 370 270 Q 420 230, 480 210" fill="none" />
          <path d="M 450 220 Q 480 170, 520 150" fill="none" />
          <path d="M 480 210 Q 510 200, 550 200" fill="none" />

          {/* Center Upper Branches */}
          <path d="M 370 230 Q 350 180, 320 130" fill="none" />
          <path d="M 370 230 Q 370 160, 370 110" fill="none" />
          <path d="M 370 230 Q 390 180, 420 130" fill="none" />
        </g>

        {/* 7 Glowing Fruit Nodes */}
        {[
          { cx: 190, cy: 200, idx: 0 },
          { cx: 220, cy: 150, idx: 1 },
          { cx: 320, cy: 130, idx: 2 },
          { cx: 370, cy: 110, idx: 3 },
          { cx: 420, cy: 130, idx: 4 },
          { cx: 520, cy: 150, idx: 5 },
          { cx: 550, cy: 200, idx: 6 },
        ].map((node) => {
          const nodeVisible = frame >= nodeStart + node.idx * 4;
          return (
            <g
              key={node.idx}
              transform={`translate(${node.cx}, ${node.cy})`}
              opacity={nodeVisible ? 1 : 0.2}
            >
              <circle
                cx="0"
                cy="0"
                r="11"
                fill={nodeVisible ? "#00E5FF" : "none"}
                stroke="#00E5FF"
                strokeWidth="2"
                filter={nodeVisible ? "url(#cyanGlow)" : "none"}
              />
              {nodeVisible && <circle cx="0" cy="0" r="4.5" fill="#FFFFFF" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * SCENE 10: The Clinical Proof ($180,000 Base)
 * Precision-milled matte-slate anodized aluminum discs stacking into a compact 6-disc column.
 */
export const Scene10Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Horizontal camera drift right
  const trackX = interpolate(frame, [0, 486], [0, 24]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateX(${trackX}px)`,
      }}
    >
      <svg width="740" height="420" viewBox="0 0 740 420" fill="none">
        <defs>
          <radialGradient
            id="stackShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="slateDisc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#546E7A" />
            <stop offset="40%" stopColor="#78909C" />
            <stop offset="80%" stopColor="#455A64" />
            <stop offset="100%" stopColor="#37474F" />
          </linearGradient>
        </defs>

        {/* Floor Contact Shadow */}
        <ellipse cx="320" cy="340" rx="100" ry="24" fill="url(#stackShadow)" />

        {/* 6 Precision-Milled Aluminum Discs Stacking Sequentially */}
        <g transform="translate(320, 320)">
          {Array.from({ length: 6 }).map((_, di) => {
            // Sequential drop from frame 124 to 184
            const discStart = 124 + di * 10;
            const dropSpring = spring({
              frame: Math.max(0, frame - discStart),
              fps,
              config: { damping: 18, stiffness: 220, mass: 0.7 },
            });
            const dropY = interpolate(dropSpring, [0, 1], [-80, 0]);
            const yOffset = -di * 22;

            return (
              <g
                key={di}
                transform={`translate(0, ${yOffset + dropY})`}
              >
                {/* Disc Side Rim */}
                <path
                  d="M -70 0 C -70 12, 70 12, 70 0 L 70 18 C 70 30, -70 30, -70 18 Z"
                  fill="url(#slateDisc)"
                  stroke="#263238"
                  strokeWidth="1.5"
                />
                {/* Disc Top Face */}
                <ellipse
                  cx="0"
                  cy="0"
                  rx="70"
                  ry="14"
                  fill="#90A4AE"
                  stroke="#37474F"
                  strokeWidth="1.5"
                />
                {/* Subtle Chamfer Highlight */}
                <ellipse
                  cx="0"
                  cy="0"
                  rx="64"
                  ry="11"
                  fill="none"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth="1"
                />
              </g>
            );
          })}
        </g>

        {/* Principal Base Badge */}
        <g transform="translate(480, 240)">
          <rect x="0" y="0" width="130" height="34" rx="6" fill="#191919" />
          <text
            x="65"
            y="22"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="700"
            fontFamily="sans-serif"
            textAnchor="middle"
          >
            BASE: $180K
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 11: The Compounding Spire ($745,000)
 * Heroic low-angle composition: compact slate base ($180K) dwarfed beside towering silver column ($745K).
 */
export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spire column rises smoothly upward at frame 90 (50.0s, "+$745,000")
  const riseSpring = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 20, stiffness: 160, mass: 1.0 },
  });
  const spireHeight = interpolate(riseSpring, [0, 1], [0, 260]);

  // Subtle upward crane float
  const craneY = interpolate(frame, [0, 294], [0, -15]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${craneY}px)`,
      }}
    >
      <svg width="760" height="420" viewBox="0 0 760 420" fill="none">
        <defs>
          <radialGradient
            id="spireShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#032618" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="silverSpire" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ECEFF1" />
            <stop offset="30%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#B0BEC5" />
            <stop offset="100%" stopColor="#78909C" />
          </linearGradient>

          <linearGradient id="slateDisc2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#546E7A" />
            <stop offset="50%" stopColor="#78909C" />
            <stop offset="100%" stopColor="#37474F" />
          </linearGradient>
        </defs>

        {/* Floor Contact Shadows */}
        <ellipse cx="230" cy="350" rx="75" ry="18" fill="url(#spireShadow)" />
        <ellipse cx="510" cy="350" rx="95" ry="24" fill="url(#spireShadow)" />

        {/* Left: Compact 6-Disc Base Column ($180K, dwarfed) */}
        <g transform="translate(230, 335)">
          {Array.from({ length: 6 }).map((_, di) => {
            const yOffset = -di * 14;
            return (
              <g key={di} transform={`translate(0, ${yOffset})`}>
                <path
                  d="M -50 0 C -50 8, 50 8, 50 0 L 50 12 C 50 20, -50 20, -50 12 Z"
                  fill="url(#slateDisc2)"
                  stroke="#263238"
                  strokeWidth="1"
                />
                <ellipse cx="0" cy="0" rx="50" ry="9" fill="#90A4AE" stroke="#37474F" strokeWidth="1" />
              </g>
            );
          })}
          {/* Small label */}
          <text x="0" y="32" fill="#C8E6D9" fontSize="14" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
            $180K INPUT
          </text>
        </g>

        {/* Right: Towering Brushed-Silver Compounding Spire ($745K) */}
        <g transform="translate(510, 335)">
          {/* Rising Monolith Body */}
          <path
            d={`M -65 0 
                C -65 14, 65 14, 65 0 
                L 65 ${-spireHeight} 
                C 65 ${-spireHeight - 14}, -65 ${-spireHeight - 14}, -65 ${-spireHeight} Z`}
            fill="url(#silverSpire)"
            stroke="#455A64"
            strokeWidth="2"
          />

          {/* Top Cap Rim */}
          <ellipse
            cx="0"
            cy={-spireHeight}
            rx="65"
            ry="14"
            fill="#FFFFFF"
            stroke="#546E7A"
            strokeWidth="1.5"
          />

          {/* Architectural Fluting Ribs */}
          <line
            x1="-25"
            y1="0"
            x2="-25"
            y2={-spireHeight}
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="2.5"
          />
          <line
            x1="25"
            y1="0"
            x2="25"
            y2={-spireHeight}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="2.5"
          />

          {/* Spire Peak Glow Node */}
          {frame >= 110 && (
            <g transform={`translate(0, ${-spireHeight - 10})`}>
              <circle cx="0" cy="0" r="14" fill="#FFFFFF" style={{ filter: "drop-shadow(0 0 16px #FFFFFF)" }} />
              <circle cx="0" cy="0" r="6" fill="#38E1E5" />
            </g>
          )}

          {/* Label */}
          <text x="0" y="32" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="sans-serif" textAnchor="middle">
            +$745K COMPOUNDED
          </text>
        </g>
      </svg>
    </div>
  );
};
