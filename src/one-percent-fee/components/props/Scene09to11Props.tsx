import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * SCENE 09: The $1.7M Peak
 * Three ascending brushed-aluminum rectangular monoliths crowned by a solid-brass 1kg calibration weight.
 */
export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered rise starting visible at frame 0 (never blank)
  const s1 = spring({ frame, fps, config: { damping: 20, stiffness: 180, mass: 0.9 } });
  const s2 = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 20, stiffness: 180, mass: 0.9 } });
  const s3 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 20, stiffness: 180, mass: 0.9 } });

  const y1 = interpolate(s1, [0, 1], [-18, 0]);
  const y2 = interpolate(s2, [0, 1], [-22, 0]);
  const y3 = interpolate(s3, [0, 1], [-26, 0]);

  // Brass 1kg calibration weight settles atop tallest pillar right on "$1.7" (localFrame 57)
  const weightDrop = interpolate(frame, [48, 62], [-28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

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
      <svg width="760" height="440" viewBox="0 0 760 440" fill="none">
        <defs>
          <radialGradient id="monolithShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.40" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="aluFront" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DCE0E4" />
            <stop offset="35%" stopColor="#C9CDD1" />
            <stop offset="100%" stopColor="#A6ACB2" />
          </linearGradient>

          <linearGradient id="aluSide" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9EA4AA" />
            <stop offset="100%" stopColor="#7C8288" />
          </linearGradient>

          <linearGradient id="brassWeight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6C97E" />
            <stop offset="40%" stopColor="#C5A059" />
            <stop offset="85%" stopColor="#9E7B34" />
            <stop offset="100%" stopColor="#7D5F22" />
          </linearGradient>
        </defs>

        {/* BG Depth Plane: Out-of-focus Matte Charcoal Cube Edge (Upper-Right) */}
        <g transform="translate(595, 42) rotate(12)" filter="blur(8px)" opacity="0.58">
          <rect x="0" y="0" width="96" height="96" rx="4" fill="#2A2C2E" />
        </g>

        {/* Floor Contact Shadows */}
        <ellipse cx="220" cy="360" rx="68" ry="16" fill="url(#monolithShadow)" />
        <ellipse cx="370" cy="360" rx="74" ry="18" fill="url(#monolithShadow)" />
        <ellipse cx="525" cy="360" rx="82" ry="20" fill="url(#monolithShadow)" />

        {/* Pillar 1 (Shortest) */}
        <g transform={`translate(175, ${248 + y1})`}>
          <rect x="0" y="0" width="84" height="106" fill="url(#aluFront)" stroke="#92989E" strokeWidth="1.2" />
          <polygon points="84,0 104,-14 104,92 84,106" fill="url(#aluSide)" />
          <polygon points="0,0 20,-14 104,-14 84,0" fill="#ECEFF2" />
        </g>

        {/* Pillar 2 (Medium) */}
        <g transform={`translate(320, ${184 + y2})`}>
          <rect x="0" y="0" width="92" height="170" fill="url(#aluFront)" stroke="#92989E" strokeWidth="1.2" />
          <polygon points="92,0 114,-16 114,154 92,170" fill="url(#aluSide)" />
          <polygon points="0,0 22,-16 114,-16 92,0" fill="#ECEFF2" />
          <line x1="22" y1="8" x2="22" y2="162" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </g>

        {/* Pillar 3 (Tallest) + Solid-Brass 1kg Calibration Weight */}
        <g transform={`translate(470, ${114 + y3})`}>
          <rect x="0" y="0" width="104" height="240" fill="url(#aluFront)" stroke="#8B9198" strokeWidth="1.5" />
          <polygon points="104,0 128,-18 128,222 104,240" fill="url(#aluSide)" />
          <polygon points="0,0 24,-18 128,-18 104,0" fill="#F4F6F8" />
          <line x1="28" y1="10" x2="28" y2="230" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />

          {/* Turned Solid-Brass 1kg Calibration Weight */}
          <g transform={`translate(64, ${-10 + weightDrop})`}>
            {/* Weight Shadow on Top Face */}
            <ellipse cx="0" cy="2" rx="28" ry="8" fill="rgba(0,0,0,0.28)" />
            {/* Main Cylinder */}
            <path
              d="M -24 -36 L -24 0 C -24 7, 24 7, 24 0 L 24 -36 Z"
              fill="url(#brassWeight)"
              stroke="#7D5F22"
              strokeWidth="1.2"
            />
            {/* Neck & Knob */}
            <rect x="-12" y="-44" width="24" height="8" fill="#A68238" />
            <ellipse cx="0" cy="-46" rx="18" ry="6" fill="#E6C97E" stroke="#8C6B28" strokeWidth="1" />
            <ellipse cx="0" cy="-36" rx="24" ry="6" fill="#DFBE70" />
            <text x="0" y="-14" fill="#3D2C0B" fontSize="11" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
              1 KG
            </text>
          </g>
        </g>

        {/* FG Depth Plane: Alabaster Block Corner (Bottom-Left) */}
        <g transform="translate(24, 326) rotate(-10)" filter="blur(8px)" opacity="0.82">
          <rect x="0" y="0" width="145" height="54" rx="4" fill="#DCDCDC" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 10: The $1.3M Drop
 * Dashed $1.7M white ceiling datum line with solid 2px Crimson Red downward drop vector plunging 110px.
 */
export const Scene10Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Crimson drop vector extends downward starting at localFrame 212 ("drop")
  const dropProgress = interpolate(frame, [212, 226], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });
  const dropLen = dropProgress * 130;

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
          <radialGradient id="s10CrimsonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#D32F2F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {dropProgress > 0.05 && (
          <circle cx="370" cy={140 + dropLen} r="140" fill="url(#s10CrimsonGlow)" />
        )}

        {/* Dashed $1.7M Ceiling Datum Line */}
        <line
          x1="150"
          y1="130"
          x2="590"
          y2="130"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
        <text
          x="590"
          y="114"
          fill="#9E9E9E"
          fontSize="16"
          fontWeight="700"
          fontFamily="sans-serif"
          textAnchor="end"
        >
          $1.7M CEILING
        </text>

        {/* Starting Reference Dot */}
        <circle cx="370" cy="130" r="6" fill="#FFFFFF" />

        {/* Solid 2px Crimson Red Downward Drop Vector */}
        {dropLen > 1 && (
          <g>
            <line
              x1="370"
              y1="130"
              x2="370"
              y2={130 + dropLen}
              stroke="#D32F2F"
              strokeWidth="3"
            />
            {/* Arrowhead + Lower $1.3M Datum */}
            <polygon
              points={`362,${124 + dropLen} 378,${124 + dropLen} 370,${138 + dropLen}`}
              fill="#D32F2F"
            />
            {dropProgress > 0.6 && (
              <line
                x1="230"
                y1={138 + dropLen}
                x2="510"
                y2={138 + dropLen}
                stroke="rgba(211,47,47,0.6)"
                strokeWidth="1.5"
              />
            )}
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * SCENE 11: The Sheared Monolith ($418,000)
 * Callback to Scene 09: tallest brushed-aluminum monolith cleanly sheared across top 25%,
 * with severed block & toppled brass calibration weight lying flat on studio floor.
 */
export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.9 },
  });
  const entryY = interpolate(settle, [0, 1], [-22, 0]);

  // Brass weight rolls slightly to a stop right on "$418,000." (localFrame 132)
  const rollX = interpolate(frame, [118, 134], [-10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });
  const rollDeg = interpolate(frame, [118, 134], [-12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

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
      <svg width="760" height="440" viewBox="0 0 760 440" fill="none">
        <defs>
          <radialGradient id="s11Shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="aluFront11" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DCE0E4" />
            <stop offset="40%" stopColor="#C9CDD1" />
            <stop offset="100%" stopColor="#9EA4AA" />
          </linearGradient>

          <linearGradient id="aluSide11" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#949A9F" />
            <stop offset="100%" stopColor="#72787E" />
          </linearGradient>

          <linearGradient id="brassWeight11" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E6C97E" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#826425" />
          </linearGradient>
        </defs>

        {/* BG Depth Plane: Out-of-focus Matte Charcoal Block (Upper-Right) */}
        <g transform="translate(590, 48) rotate(12)" filter="blur(8px)" opacity="0.58">
          <rect x="0" y="0" width="96" height="96" rx="4" fill="#2A2C2E" />
        </g>

        {/* Floor Contact Shadows */}
        <ellipse cx="265" cy="360" rx="95" ry="20" fill="url(#s11Shadow)" />
        <ellipse cx="455" cy="360" rx="88" ry="18" fill="url(#s11Shadow)" />
        <ellipse cx={585 + rollX} cy="360" rx="46" ry="12" fill="url(#s11Shadow)" />

        {/* MID Sharp Hero: Sheared Monolith + Severed Block + Toppled Brass Weight */}
        <g transform={`translate(0, ${entryY})`}>
          {/* Standing Sheared Base Monolith (Lower 75%) */}
          <g transform="translate(205, 174)">
            <rect x="0" y="0" width="110" height="180" fill="url(#aluFront11)" stroke="#8B9198" strokeWidth="1.5" />
            <polygon points="110,0 134,-18 134,162 110,180" fill="url(#aluSide11)" />
            {/* Exposed Raw Milled Horizontal Cut Plane */}
            <polygon points="0,0 24,-18 134,-18 110,0" fill="#E3E6E9" stroke="#D32F2F" strokeWidth="1.5" />
            <line x1="28" y1="8" x2="28" y2="172" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
            <text x="55" y="-28" fill="#D32F2F" fontSize="14" fontWeight="800" fontFamily="sans-serif" textAnchor="middle">
              -25% SHEARED
            </text>
          </g>

          {/* Severed Top 25% Aluminum Block Lying Flat on Floor */}
          <g transform="translate(385, 290)">
            <rect x="0" y="0" width="106" height="62" fill="url(#aluFront11)" stroke="#8B9198" strokeWidth="1.5" />
            <polygon points="106,0 124,-12 124,50 106,62" fill="url(#aluSide11)" />
            <polygon points="0,0 18,-12 124,-12 106,0" fill="#F2F4F6" />
          </g>

          {/* Toppled Solid-Brass 1kg Weight Lying on Side */}
          <g transform={`translate(${575 + rollX}, 332) rotate(${rollDeg})`}>
            <path
              d="M -24 -18 L 20 -18 C 26 -18, 26 18, 20 18 L -24 18 Z"
              fill="url(#brassWeight11)"
              stroke="#7D5F22"
              strokeWidth="1.2"
            />
            <ellipse cx="-24" cy="0" rx="6" ry="18" fill="#DFBE70" stroke="#7D5F22" strokeWidth="1" />
            <rect x="20" y="-10" width="8" height="20" fill="#A68238" />
            <ellipse cx="30" cy="0" rx="5" ry="14" fill="#E6C97E" stroke="#8C6B28" strokeWidth="1" />
          </g>
        </g>

        {/* FG Depth Plane: Dark Steel Straightedge (Bottom-Left) */}
        <g transform="translate(20, 326) rotate(-14)" filter="blur(8px)" opacity="0.82">
          <rect x="0" y="0" width="160" height="36" rx="3" fill="#23272B" />
        </g>
      </svg>
    </div>
  );
};
