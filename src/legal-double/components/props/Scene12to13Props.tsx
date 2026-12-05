import React from "react";
import { useCurrentFrame } from "remotion";

// =============================================================================
// SCENE 12 HERO: The First Directive (Actionable Rule)
// Clean emerald canvas with a decisive golden checkmark shield and struck-out
// speculative stock candlestick, crowning the 401(k) company match.
// =============================================================================
export const Scene12Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = 1.0 + Math.sin((frame / 18) * Math.PI) * 0.04;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="480" height="420" viewBox="0 0 480 420" fill="none">
        <defs>
          <radialGradient id="s12Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#059669" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Halo */}
        <circle cx="240" cy="210" r="170" fill="url(#s12Glow)" />

        {/* Outer Circular Target Guide */}
        <circle
          cx="240"
          cy="210"
          r="120"
          stroke="#C8E6D7"
          strokeWidth="1.5"
          strokeDasharray="8 6"
          opacity="0.4"
        />

        {/* Hero Golden Shield / Checkmark Emblem */}
        <g transform={`scale(${pulse}) translate(${240 * (1 - pulse)}, ${210 * (1 - pulse)})`}>
          {/* Shield Base */}
          <path
            d="M 240 110 L 310 145 C 310 230, 240 280, 240 300 C 240 280, 170 230, 170 145 Z"
            fill="#053D26"
            stroke="#FFFFFF"
            strokeWidth="3"
            style={{ filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.45))" }}
          />

          {/* Inner Inset */}
          <path
            d="M 240 124 L 296 152 C 296 220, 240 262, 240 280 C 240 262, 184 220, 184 152 Z"
            fill="none"
            stroke="#C8E6D7"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.75"
          />

          {/* Bold Centered Checkmark */}
          <path
            d="M 215 200 L 234 220 L 270 175"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 100% Guaranteed Star */}
          <circle cx="240" cy="155" r="4" fill="#C8E6D7" />
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 13 HERO: The Only Place on Earth (Resolution)
// Full-circle return to the Dark Void. Monumental Resolution Cyan (#38E1E5)
// geometric lock and warm monitor glow ambient pool (#FFF0BD).
// =============================================================================
export const Scene13Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow contemplative rotation and gentle breathe
  const rot = (frame / 60) * 6;
  const pulse = 1.0 + Math.sin((frame / 22) * Math.PI) * 0.03;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="480" height="420" viewBox="0 0 480 420" fill="none">
        <defs>
          <radialGradient id="s13WarmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0BD" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#38E1E5" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <filter id="cyanMonumentGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Warm Ambient Pool Glow */}
        <circle cx="240" cy="210" r="180" fill="url(#s13WarmGlow)" />

        {/* Outer Monumental Orbit Ring */}
        <g transform={`rotate(${rot} 240 210)`}>
          <circle
            cx="240"
            cy="210"
            r="130"
            stroke="#38E1E5"
            strokeWidth="1.5"
            strokeDasharray="10 8"
            opacity="0.45"
          />
        </g>

        {/* Counter-rotating Alignment Ring */}
        <g transform={`rotate(${-rot * 1.5} 240 210)`}>
          <circle
            cx="240"
            cy="210"
            r="95"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            opacity="0.3"
          />
          <circle cx="240" cy="115" r="3.5" fill="#38E1E5" filter="url(#cyanMonumentGlow)" />
          <circle cx="240" cy="305" r="3.5" fill="#38E1E5" filter="url(#cyanMonumentGlow)" />
        </g>

        {/* Central Master Vault / Lock Monument Icon */}
        <g transform={`scale(${pulse}) translate(${240 * (1 - pulse)}, ${210 * (1 - pulse)})`}>
          {/* Shackle */}
          <path
            d="M 215 175 L 215 150 C 215 136, 265 136, 265 150 L 265 175"
            stroke="#38E1E5"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            filter="url(#cyanMonumentGlow)"
          />
          {/* Lock Body */}
          <rect
            x="195"
            y="175"
            width="90"
            height="75"
            rx="12"
            fill="#121212"
            stroke="#38E1E5"
            strokeWidth="2.5"
            style={{ filter: "drop-shadow(0 10px 25px rgba(56,225,229,0.3))" }}
          />
          {/* Keyhole */}
          <circle cx="240" cy="204" r="6" fill="#38E1E5" />
          <polygon points="237,204 243,204 242,224 238,224" fill="#38E1E5" />
        </g>
      </svg>
    </div>
  );
};
