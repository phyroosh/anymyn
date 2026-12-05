import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUART = Easing.bezier(0.25, 1, 0.5, 1);

/**
 * SCENE 12: Gone
 * Extreme minimalist Dark Void restraint with subtle crimson back-bloom igniting at "gone.".
 */
export const Scene12Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const crimsonBloom = interpolate(frame, [160, 175], [0.06, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hollowScale = interpolate(frame, [160, 228], [1.0, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
        transform: `scale(${hollowScale})`,
      }}
    >
      <svg width="640" height="420" viewBox="0 0 640 420" fill="none" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="s12VoidBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={frame >= 160 ? "#D32F2F" : "#FFFFFF"} stopOpacity={frame >= 160 ? crimsonBloom : 0.16} />
            <stop offset="55%" stopColor={frame >= 160 ? "#D32F2F" : "#FFFFFF"} stopOpacity={frame >= 160 ? crimsonBloom * 0.25 : 0.04} />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="320" cy="210" r="190" fill="url(#s12VoidBloom)" />

        {/* Minimalist Empty Void Frame */}
        <circle
          cx="320"
          cy="210"
          r="122"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.4"
          strokeDasharray="4 9"
        />
        <circle
          cx="320"
          cy="210"
          r="76"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.2"
        />
        <line
          x1="270"
          y1="210"
          x2="370"
          y2="210"
          stroke={frame >= 165 ? "#D32F2F" : "rgba(255,255,255,0.32)"}
          strokeWidth="1.8"
        />
      </svg>
    </div>
  );
};

/**
 * SCENE 13: Precision Inspection (Near Zero)
 * Matte-black anodized aluminum jeweler's loupe resting on cotton index card magnifying "0.03%".
 */
export const Scene13Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.9 },
  });
  const entryY = interpolate(settle, [0, 1], [-22, 0]);

  // Loupe glides smoothly +16px right to center directly over "0.03%" at localFrame 183 ("near zero")
  const loupeX = interpolate(frame, [180, 198], [-16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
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
          <radialGradient id="loupeShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="indexCard" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF8F3" />
            <stop offset="100%" stopColor="#EAE6DC" />
          </linearGradient>

          <linearGradient id="anodizedBlack" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#35393E" />
            <stop offset="45%" stopColor="#1B1D1F" />
            <stop offset="100%" stopColor="#0C0D0E" />
          </linearGradient>

          <radialGradient id="lensGlass" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#E1F5FE" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#B3E5FC" stopOpacity="0.32" />
          </radialGradient>
        </defs>

        {/* BG Depth Plane: Defocused White Ceramic Tray Corner (Upper-Left) */}
        <g transform="translate(36, 36) rotate(-8)" filter="blur(8px)" opacity="0.65">
          <rect x="0" y="0" width="160" height="72" rx="16" fill="#F8F8F8" />
        </g>

        {/* Card & Loupe Contact Shadow */}
        <ellipse cx="380" cy="340" rx="220" ry="30" fill="url(#loupeShadow)" />

        {/* MID Sharp Hero: Cotton Index Card + Anodized Jeweler's Loupe */}
        <g transform={`translate(0, ${entryY})`}>
          {/* Heavy White Cotton Index Card */}
          <rect
            x="170"
            y="108"
            width="420"
            height="236"
            rx="8"
            fill="url(#indexCard)"
            stroke="#D6D1C5"
            strokeWidth="1.5"
          />

          {/* Subtle Card Print Context */}
          <text x="196" y="138" fill="#757575" fontSize="13" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.14em">
            INDEX FUND
          </text>
          <text x="564" y="138" fill="#757575" fontSize="13" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.12em" textAnchor="end">
            EXPENSE RATIO
          </text>
          <line x1="196" y1="150" x2="564" y2="150" stroke="rgba(25,25,25,0.12)" strokeWidth="1.2" />
          <line x1="196" y1="308" x2="564" y2="308" stroke="rgba(25,25,25,0.12)" strokeWidth="1.2" />

          {/* Refracted & Magnified 0.03% Target Numerals */}
          <text
            x="380"
            y="246"
            fill="#191919"
            fontSize="50"
            fontWeight="900"
            fontFamily="serif"
            textAnchor="middle"
          >
            0.03%
          </text>

          {/* Jeweler's Loupe Shadow */}
          <ellipse cx={386 + loupeX} cy="236" rx="112" ry="108" fill="rgba(0,0,0,0.20)" />

          {/* Matte-Black Anodized Aluminum Jeweler's Loupe */}
          <g transform={`translate(${380 + loupeX}, 228)`}>
            {/* Fold-out Eyepiece Tab */}
            <path d="M 94 -34 L 152 -34 C 162 -34, 162 34, 152 34 L 94 34 Z" fill="url(#anodizedBlack)" />
            <circle cx="136" cy="0" r="8" fill="#78909C" />

            {/* Outer Knurled Anodized Ring */}
            <circle cx="0" cy="0" r="106" fill="none" stroke="url(#anodizedBlack)" strokeWidth="22" />
            <circle cx="0" cy="0" r="116" fill="none" stroke="#454A50" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="0" cy="0" r="95" fill="none" stroke="#546E7A" strokeWidth="2" />

            {/* Clear Optical Convex Glass Meniscus */}
            <circle cx="0" cy="0" r="94" fill="url(#lensGlass)" />

            {/* Crisp Convex Specular Highlight Arc */}
            <path
              d="M -62 -36 A 72 72 0 0 1 34 -62"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>

        {/* FG Depth Plane: Brushed-Steel Ruler Rim (Bottom-Right) */}
        <g transform="translate(550, 326) rotate(12)" filter="blur(8px)" opacity="0.82">
          <rect x="0" y="0" width="180" height="40" rx="3" fill="#8C949C" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 14: Compounding For You
 * Minimalist 1.5px glowing cyan exponential compounding curve (#38E1E5) + warm horizon glow (#FFF0BD).
 */
export const Scene14Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Curve draws smoothly from lower-left to upper-right across localFrames 60..120
  const curveDraw = interpolate(frame, [60, 120], [0.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
  });

  const warmPulse = Math.sin((frame / 30) * Math.PI) * 0.12 + 0.88;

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
      <svg width="740" height="420" viewBox="0 0 740 420" fill="none" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="s14HorizonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0BD" stopOpacity="0.26" />
            <stop offset="55%" stopColor="#FFF0BD" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFF0BD" stopOpacity="0" />
          </radialGradient>

          <filter id="s14CyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Warm Horizon Pool */}
        <ellipse
          cx="370"
          cy="320"
          rx={280 * warmPulse}
          ry={120 * warmPulse}
          fill="url(#s14HorizonGlow)"
        />

        {/* Ground Horizon Line */}
        <line x1="90" y1="320" x2="650" y2="320" stroke="rgba(255,240,189,0.35)" strokeWidth="1.2" />

        {/* Subtle Dotted Reference Curve */}
        <path
          d="M 100 315 C 240 310, 420 270, 630 85"
          stroke="rgba(56,225,229,0.20)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          fill="none"
        />

        {/* Active 2px Glowing Resolution Cyan Exponential Compounding Curve */}
        <path
          d="M 100 315 C 240 310, 420 270, 630 85"
          stroke="#38E1E5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="660"
          strokeDashoffset={660 * (1 - curveDraw)}
          filter="url(#s14CyanGlow)"
          fill="none"
        />

        {/* Ascending Luminous Node */}
        <circle
          cx={interpolate(curveDraw, [0, 1], [210, 630])}
          cy={interpolate(Math.pow(curveDraw, 2.2), [0, 1], [308, 85])}
          r="6.5"
          fill="#FFFFFF"
          stroke="#38E1E5"
          strokeWidth="2.5"
          filter="url(#s14CyanGlow)"
        />
      </svg>
    </div>
  );
};
