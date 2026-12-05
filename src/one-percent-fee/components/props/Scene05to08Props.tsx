import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_OUT_QUART = Easing.bezier(0.25, 1, 0.5, 1);

/**
 * SCENE 05: The Trap
 * Deep Emerald (#085B3A) editorial tension framing with closing aperture ring.
 */
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const ringRadius = interpolate(frame, [0, 41], [150, 108], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const pulse = Math.sin((frame / 18) * Math.PI) * 0.08 + 0.92;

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
      <svg width="640" height="420" viewBox="0 0 640 420" fill="none">
        <defs>
          <radialGradient id="emeraldHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.20" />
            <stop offset="65%" stopColor="#C8E6D9" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="320" cy="210" r={190 * pulse} fill="url(#emeraldHalo)" />

        {/* Editorial Tension Aperture Ring */}
        <circle
          cx="320"
          cy="210"
          r={ringRadius}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2"
        />
        <circle
          cx="320"
          cy="210"
          r={ringRadius * 0.62}
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        {/* Sharp Center Crosshair */}
        <line x1="320" y1="184" x2="320" y2="236" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.6" />
        <line x1="294" y1="210" x2="346" y2="210" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.6" />
      </svg>
    </div>
  );
};

/**
 * SCENE 06: The Annual Bleed
 * Minimalist 2D Vector Calibrated Vertical Gauge with Crimson indicator stepping down 4 beats.
 */
export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Four downward steps at localFrames 132, 182, 215, 238
  const step1 = interpolate(frame, [132, 140], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const step2 = interpolate(frame, [182, 190], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const step3 = interpolate(frame, [215, 223], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const step4 = interpolate(frame, [238, 246], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const totalDrop = step1 + step2 + step3 + step4;
  const indicatorY = 120 + totalDrop;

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
          <radialGradient id="crimsonDrainGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D32F2F" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="480" cy={indicatorY} r="135" fill="url(#crimsonDrainGlow)" />

        {/* Subtle Balance Axis */}
        <line x1="200" y1="300" x2="510" y2="300" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />

        {/* Remaining Balance Column */}
        <rect
          x="260"
          y={indicatorY}
          width="110"
          height={300 - indicatorY}
          rx="4"
          fill="rgba(255,255,255,0.12)"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.5"
        />

        {/* Crimson Drained Region Above Indicator */}
        {totalDrop > 2 && (
          <rect
            x="260"
            y="120"
            width="110"
            height={totalDrop}
            rx="2"
            fill="rgba(211,47,47,0.32)"
            stroke="#D32F2F"
            strokeWidth="1.5"
          />
        )}

        {/* Calibrated Vertical Graduation Gauge (Right Margin) */}
        <g transform="translate(520, 90)">
          <line x1="0" y1="0" x2="0" y2="220" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1={10 + i * 16}
              x2={i % 2 === 0 ? 22 : 12}
              y2={10 + i * 16}
              stroke={i % 2 === 0 ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.22)"}
              strokeWidth="1.5"
            />
          ))}
        </g>

        {/* Active 2px Crimson Indicator Line */}
        <line
          x1="240"
          y1={indicatorY}
          x2="555"
          y2={indicatorY}
          stroke="#D32F2F"
          strokeWidth="2.5"
        />
        <circle cx="555" cy={indicatorY} r="5" fill="#D32F2F" />
      </svg>
    </div>
  );
};

/**
 * SCENE 07: Stolen Tomorrow
 * Matte charcoal stoneware bonsai pot with copper-wire sapling beside one severed cast-copper seed.
 */
export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 19, stiffness: 180, mass: 0.85 },
  });
  const entryY = interpolate(settle, [0, 1], [-24, 0]);

  // Isolated seed nudges slightly further right at localFrame 170 ("never")
  const seedNudge = interpolate(frame, [170, 188], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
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
          <radialGradient id="potShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="stoneware" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#353535" />
            <stop offset="40%" stopColor="#242424" />
            <stop offset="100%" stopColor="#141414" />
          </linearGradient>

          <linearGradient id="copperWire" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E69E73" />
            <stop offset="50%" stopColor="#B86B43" />
            <stop offset="100%" stopColor="#7C4123" />
          </linearGradient>

          <radialGradient id="copperSeed" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F0AE84" />
            <stop offset="55%" stopColor="#B86B43" />
            <stop offset="100%" stopColor="#6B3419" />
          </radialGradient>
        </defs>

        {/* BG Depth Plane: Out-of-focus Brushed-Brass Watering Spout (Upper-Left) */}
        <g transform="translate(36, 40) rotate(-14)" filter="blur(8px)" opacity="0.58">
          <path d="M 0 110 L 140 20 L 155 34 L 22 130 Z" fill="#C5A059" />
          <ellipse cx="148" cy="27" rx="16" ry="9" fill="#9E7C3A" />
        </g>

        {/* Contact Shadows */}
        <ellipse cx="280" cy="346" rx="115" ry="24" fill="url(#potShadow)" />
        <ellipse cx={535 + seedNudge} cy="342" rx="34" ry="10" fill="url(#potShadow)" />

        {/* MID Sharp Hero: Bonsai Pot + Copper Sapling & Detached Seed */}
        <g transform={`translate(0, ${entryY})`}>
          {/* Left: Copper-Wire Sapling */}
          <g transform="translate(280, 232)">
            {/* Twisted Trunk Wire */}
            <path d="M 0 22 C -8 -18, 12 -52, 0 -92" stroke="url(#copperWire)" strokeWidth="6" strokeLinecap="round" />
            <path d="M 4 22 C -2 -16, 16 -48, 6 -88" stroke="#E69E73" strokeWidth="2.5" strokeLinecap="round" />

            {/* Left Branches */}
            <path d="M -2 -36 Q -44 -60, -68 -52" stroke="url(#copperWire)" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M -38 -52 Q -52 -82, -46 -98" stroke="url(#copperWire)" strokeWidth="2.5" strokeLinecap="round" />

            {/* Right Branches */}
            <path d="M 4 -50 Q 48 -78, 72 -68" stroke="url(#copperWire)" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 38 -66 Q 55 -94, 48 -114" stroke="url(#copperWire)" strokeWidth="2.5" strokeLinecap="round" />

            {/* Burnished Copper Leaf Loops */}
            {[
              { x: -68, y: -54, r: -25 },
              { x: -46, y: -98, r: 15 },
              { x: 0, y: -98, r: 0 },
              { x: 48, y: -114, r: 20 },
              { x: 72, y: -68, r: 35 },
            ].map((leaf, li) => (
              <ellipse
                key={li}
                cx={leaf.x}
                cy={leaf.y}
                rx="13"
                ry="6"
                transform={`rotate(${leaf.r}, ${leaf.x}, ${leaf.y})`}
                fill="url(#copperWire)"
                stroke="#F5C3A2"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Matte Charcoal Ceramic Bonsai Pot */}
          <g transform="translate(280, 248)">
            {/* Dark Slate Gravel Bed */}
            <ellipse cx="0" cy="6" rx="84" ry="16" fill="#1C1E20" />
            {/* Pot Rim */}
            <ellipse cx="0" cy="0" rx="92" ry="18" fill="none" stroke="#3E3E3E" strokeWidth="6" />
            {/* Pot Body */}
            <path
              d="M -92 0 L -74 78 C -70 92, 70 92, 74 78 L 92 0 C 60 18, -60 18, -92 0 Z"
              fill="url(#stoneware)"
              stroke="#191919"
              strokeWidth="1.5"
            />
          </g>

          {/* Right: Isolated Severed Cast-Copper Seed Resting Flat on Floor */}
          <g transform={`translate(${535 + seedNudge}, 330) rotate(22)`}>
            <path
              d="M -18 0 C -14 -12, 8 -14, 22 0 C 8 14, -14 12, -18 0 Z"
              fill="url(#copperSeed)"
              stroke="#6B3419"
              strokeWidth="1.5"
            />
            <circle cx="-4" cy="-3" r="3" fill="rgba(255,255,255,0.55)" />
          </g>
        </g>

        {/* FG Depth Plane: Basalt Coaster Edge (Bottom-Right) */}
        <g transform="translate(560, 326) rotate(10)" filter="blur(8px)" opacity="0.82">
          <rect x="0" y="0" width="160" height="44" rx="8" fill="#1F2124" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 08: The Forty-Year Engine
 * Horizontal 25 -> 65 timeline progress rail transitioning into an Electric Cyan 0.03% precision marker.
 */
export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Timeline fills left-to-right across localFrames 161..225
  const railFill = interpolate(frame, [161, 225], [0.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
  });
  const cyanPhase = interpolate(frame, [268, 305], [0, 1], {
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
      <svg width="740" height="420" viewBox="0 0 740 420" fill="none">
        <defs>
          <radialGradient id="s08CyanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="370" cy="210" rx="280" ry="120" fill="url(#s08CyanGlow)" />

        {/* Subtle Dark Grid Tick Marks */}
        {Array.from({ length: 9 }).map((_, gi) => (
          <line
            key={gi}
            x1={110 + gi * 65}
            y1="145"
            x2={110 + gi * 65}
            y2="255"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}

        {/* Age Endpoints */}
        <text x="110" y="182" fill="#9E9E9E" fontSize="18" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
          AGE 25
        </text>
        <text x="630" y="182" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
          AGE 65
        </text>

        {/* 2px Slate Rail Track */}
        <rect x="110" y="206" width="520" height="4" rx="2" fill="#2A3138" />

        {/* Pure White Fill -> Transitions to Cyan Precision Underline */}
        <rect
          x="110"
          y="206"
          width={520 * railFill}
          height="4"
          rx="2"
          fill={cyanPhase > 0.35 ? "#00E5FF" : "#FFFFFF"}
        />

        {/* Moving Progress Node */}
        <circle
          cx={110 + 520 * railFill}
          cy="208"
          r="8"
          fill={cyanPhase > 0.35 ? "#00E5FF" : "#FFFFFF"}
        />

        {/* 40 Years Label */}
        <text
          x="370"
          y="252"
          fill={cyanPhase > 0.35 ? "#00E5FF" : "#CCCCCC"}
          fontSize="16"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.16em"
          textAnchor="middle"
        >
          {cyanPhase > 0.35 ? "INDEX FEE: 0.03%" : "40 YEARS COMPOUNDING"}
        </text>
      </svg>
    </div>
  );
};
