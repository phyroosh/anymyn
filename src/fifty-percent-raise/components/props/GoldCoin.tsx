import React from "react";

interface GoldCoinProps {
  size?: number;
  rotation?: number;
  style?: React.CSSProperties;
  label?: string;
  glow?: boolean;
}

export const GoldCoin: React.FC<GoldCoinProps> = ({
  size = 180,
  rotation = 0,
  style,
  label = "₹",
  glow = false,
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: glow
          ? `0 10px 40px rgba(245, 186, 66, 0.45), 0 0 30px rgba(0, 229, 255, 0.25)`
          : "0 12px 32px rgba(0, 0, 0, 0.65), inset 0 2px 4px rgba(255, 255, 255, 0.6)",
        rotate: `${rotation}deg`,
        flexShrink: 0,
        ...style,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          {/* Metallic Gold Gradient Outer Rim */}
          <linearGradient id="goldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="25%" stopColor="#F5BA42" />
            <stop offset="50%" stopColor="#C98B18" />
            <stop offset="75%" stopColor="#FFDE7A" />
            <stop offset="100%" stopColor="#8A5A0A" />
          </linearGradient>

          {/* Inner Face Radial Sheen */}
          <radialGradient id="goldFaceGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF8D6" />
            <stop offset="35%" stopColor="#F5BA42" />
            <stop offset="70%" stopColor="#D4931C" />
            <stop offset="100%" stopColor="#8A5A0A" />
          </radialGradient>

          {/* Cyan Rim Accent Filter */}
          <linearGradient id="cyanGlint" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer Edge / Reeding Ring */}
        <circle cx="50" cy="50" r="48" fill="url(#goldRimGrad)" stroke="#664104" strokeWidth="1" />

        {/* Textured Ridge Beads */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#FFDF85"
          strokeWidth="1.5"
          strokeDasharray="1.5 2"
        />

        {/* Inner Coin Recess */}
        <circle cx="50" cy="50" r="41" fill="url(#goldFaceGrad)" stroke="#B3780E" strokeWidth="1.5" />

        {/* Inner Ring */}
        <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />

        {/* Embossed ₹ Symbol */}
        <text
          x="50"
          y="61"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="36"
          fontWeight="900"
          textAnchor="middle"
          fill="#593902"
        >
          {label}
        </text>
        <text
          x="49"
          y="60"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="36"
          fontWeight="900"
          textAnchor="middle"
          fill="#FFF4C4"
        >
          {label}
        </text>

        {/* Specular Highlight Arc */}
        <path
          d="M 20 35 A 36 36 0 0 1 80 35"
          fill="none"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const CoinStack: React.FC<{
  count?: number;
  coinSize?: number;
  spacing?: number;
  style?: React.CSSProperties;
  glow?: boolean;
}> = ({ count = 8, coinSize = 220, spacing = 22, style, glow = false }) => {
  return (
    <div
      style={{
        position: "relative",
        width: coinSize,
        height: count * spacing + coinSize * 0.4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: i * spacing,
            zIndex: i + 1,
            transform: `perspective(600px) rotateX(42deg) scaleY(0.72)`,
          }}
        >
          <GoldCoin size={coinSize} glow={glow && i === count - 1} />
        </div>
      ))}
    </div>
  );
};
