import React from "react";
import { DesignType } from "./timelineData";

interface PhoneOutlineProps {
  designType: DesignType;
  year: number;
  activeProgress: number; // 0 (inactive/distant) to 1 (fully active/centered)
  drawProgress?: number; // 0 to 1 stroke draw progress
  width?: number;
  height?: number;
}

export const PhoneOutline: React.FC<PhoneOutlineProps> = ({
  designType,
  year,
  activeProgress,
  drawProgress = 1,
  width = 190,
  height = 380,
}) => {
  // Key colors
  const primaryStroke = activeProgress > 0.5 ? "#2997ff" : "#64748b";
  const chassisStroke = activeProgress > 0.5 ? "#ffffff" : "#475569";
  const glowOpacity = Math.max(0, (activeProgress - 0.2) / 0.8);

  // SVG viewBox is 0 0 190 380
  const cornerRadius = designType === "home-button" ? 28 : 34;

  // Screen coordinates
  let screenX = 14;
  let screenY = 56;
  let screenW = 162;
  let screenH = 250;
  let screenR = 6;

  if (designType === "notch") {
    screenX = 9;
    screenY = 9;
    screenW = 172;
    screenH = 362;
    screenR = 26;
  } else if (designType === "dynamic-island") {
    screenX = 7;
    screenY = 7;
    screenW = 176;
    screenH = 366;
    screenR = 28;
  }

  // Stroke dash calculation for draw-in effect
  const strokeDash = drawProgress < 1 ? `${drawProgress * 1200} 1200` : "none";

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter:
          glowOpacity > 0.05
            ? `drop-shadow(0 0 ${16 * glowOpacity}px rgba(41, 151, 255, ${0.45 * glowOpacity}))`
            : "none",
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 190 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Subtle screen gradient */}
          <linearGradient id={`screen-grad-${year}`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={activeProgress > 0.5 ? "#1e293b" : "#0f172a"}
              stopOpacity={activeProgress > 0.5 ? "0.8" : "0.5"}
            />
            <stop offset="100%" stopColor="#030712" stopOpacity="0.9" />
          </linearGradient>

          {/* Accent line gradient */}
          <linearGradient id={`accent-grad-${year}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2997ff" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#2997ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#2997ff" stopOpacity="0.1" />
          </linearGradient>

          {/* Subtle wallpaper wave for active phones */}
          <linearGradient id={`wave-grad-${year}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#2997ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Outer Chassis */}
        <rect
          x="1.5"
          y="1.5"
          width="187"
          height="377"
          rx={cornerRadius}
          stroke={chassisStroke}
          strokeWidth={activeProgress > 0.5 ? "2.5" : "1.75"}
          strokeDasharray={strokeDash}
          fill="#05070e"
          fillOpacity="0.85"
        />

        {/* Side button accents */}
        {/* Left: Volume Up / Down / Mute */}
        <line
          x1="0"
          y1="80"
          x2="0"
          y2="98"
          stroke={chassisStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="112"
          x2="0"
          y2="142"
          stroke={chassisStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="154"
          x2="0"
          y2="184"
          stroke={chassisStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Right: Power / Side button */}
        <line
          x1="190"
          y1="110"
          x2="190"
          y2="155"
          stroke={chassisStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Screen Area */}
        <rect
          x={screenX}
          y={screenY}
          width={screenW}
          height={screenH}
          rx={screenR}
          fill={`url(#screen-grad-${year})`}
          stroke={primaryStroke}
          strokeWidth={activeProgress > 0.5 ? "1.5" : "1"}
          strokeOpacity={activeProgress > 0.5 ? "0.9" : "0.4"}
        />

        {/* Inner Screen Ambient Wave/Glow */}
        {activeProgress > 0.3 && (
          <ellipse
            cx="95"
            cy="190"
            rx="60"
            ry="90"
            fill={`url(#wave-grad-${year})`}
            opacity={activeProgress * 0.7}
          />
        )}

        {/* Era-Specific Details */}
        {designType === "home-button" && (
          <>
            {/* Top Speaker earpiece */}
            <rect
              x="76"
              y="26"
              width="38"
              height="4.5"
              rx="2.25"
              fill={activeProgress > 0.5 ? "#94a3b8" : "#475569"}
            />
            {/* Front Camera dot */}
            <circle
              cx="58"
              cy="28.25"
              r="2.5"
              fill={activeProgress > 0.5 ? "#38bdf8" : "#334155"}
            />

            {/* Bottom Chin Home Button */}
            <circle
              cx="95"
              cy="344"
              r="17"
              fill="none"
              stroke={primaryStroke}
              strokeWidth={activeProgress > 0.5 ? "2" : "1.5"}
            />

            {/* Pre-2013: Classic rounded square icon. 2013+: Touch ID metallic ring */}
            {year < 2013 ? (
              <rect
                x="89"
                y="338"
                width="12"
                height="12"
                rx="3"
                fill="none"
                stroke={primaryStroke}
                strokeWidth="1.25"
                opacity={activeProgress > 0.5 ? 0.9 : 0.5}
              />
            ) : (
              <circle
                cx="95"
                cy="344"
                r="13"
                fill="none"
                stroke={activeProgress > 0.5 ? "#ffffff" : "#64748b"}
                strokeWidth="0.8"
                strokeDasharray="2 2"
                opacity={activeProgress > 0.5 ? 0.8 : 0.4}
              />
            )}
          </>
        )}

        {designType === "notch" && (
          <>
            {/* Notch cutout */}
            {/* iPhone 13 Pro (2021) has a narrower notch; X-12 Pro have standard notch */}
            {year >= 2021 ? (
              // Narrower Notch
              <path
                d="M 66 9 L 66 23 C 66 28 70 30 75 30 L 115 30 C 120 30 124 28 124 23 L 124 9 Z"
                fill="#05070e"
                stroke={chassisStroke}
                strokeWidth="1.5"
              />
            ) : (
              // Classic Wide Notch
              <path
                d="M 54 9 L 54 25 C 54 30 58 32 64 32 L 126 32 C 132 32 136 30 136 25 L 136 9 Z"
                fill="#05070e"
                stroke={chassisStroke}
                strokeWidth="1.5"
              />
            )}

            {/* Speaker bar inside top edge */}
            <rect
              x="82"
              y="13"
              width="26"
              height="3"
              rx="1.5"
              fill={activeProgress > 0.5 ? "#94a3b8" : "#475569"}
            />
            {/* TrueDepth camera lens */}
            <circle
              cx="115"
              cy="21"
              r="2.5"
              fill={activeProgress > 0.5 ? "#2997ff" : "#334155"}
            />

            {/* Gesture Home Bar at bottom */}
            <rect
              x="62"
              y="358"
              width="66"
              height="3.5"
              rx="1.75"
              fill={activeProgress > 0.5 ? "#ffffff" : "#475569"}
              opacity={activeProgress > 0.5 ? 0.8 : 0.3}
            />
          </>
        )}

        {designType === "dynamic-island" && (
          <>
            {/* Dynamic Island Floating Pill */}
            <rect
              x="69"
              y="20"
              width="52"
              height="15"
              rx="7.5"
              fill="#000000"
              stroke={activeProgress > 0.5 ? "#2997ff" : "#475569"}
              strokeWidth="1.25"
            />
            {/* Front Camera Lens inside Dynamic Island */}
            <circle
              cx="109"
              cy="27.5"
              r="3"
              fill="#1e293b"
              stroke={activeProgress > 0.5 ? "#38bdf8" : "#475569"}
              strokeWidth="0.8"
            />
            {/* FaceID Sensor dot */}
            <circle cx="82" cy="27.5" r="2.2" fill="#0f172a" />

            {/* Gesture Home Bar at bottom */}
            <rect
              x="62"
              y="360"
              width="66"
              height="3.5"
              rx="1.75"
              fill={activeProgress > 0.5 ? "#ffffff" : "#475569"}
              opacity={activeProgress > 0.5 ? 0.9 : 0.3}
            />
          </>
        )}

        {/* Minimalist Apple design subtle center watermark when active */}
        {activeProgress > 0.6 && (
          <g
            opacity={(activeProgress - 0.6) * 1.5}
            transform="translate(86, 175) scale(0.7)"
          >
            {/* Stylized Apple Logo Silhouette */}
            <path
              d="M15.22 17.58c-.85 1.25-1.74 2.49-3.13 2.52-1.37.03-1.81-.81-3.38-.81-1.57 0-2.07.78-3.38.84-1.36.05-2.39-1.37-3.25-2.61C.32 15.01-.98 9.38 1.48 5.12c1.22-2.12 3.4-3.46 5.76-3.49 1.33-.03 2.59.89 3.4.89.82 0 2.36-1.1 3.99-.94 1.28.05 2.5.58 3.39 1.48-3.04 1.76-2.54 6.22.42 7.52-.7 1.84-1.63 3.66-3.22 7M11.66 2.39c.64-.81 1.08-1.93.96-3.07-.99.04-2.14.67-2.82 1.48-.59.7-.97 1.85-.85 2.95 1.11.08 2.07-.55 2.71-1.36z"
              fill="#ffffff"
              fillOpacity="0.18"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
