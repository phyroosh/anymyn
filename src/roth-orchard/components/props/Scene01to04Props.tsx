import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * SCENE 01: The Identical Input
 * Pure typographic hook; soft overhead spotlight halo.
 */
export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle breathing pulse for spotlight
  const pulse = Math.sin((frame / 35) * Math.PI) * 0.05 + 1.0;
  const driftY = Math.sin((frame / 45) * Math.PI) * 3;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${driftY}px)`,
      }}
    >
      <svg width="600" height="420" viewBox="0 0 600 420" fill="none">
        <defs>
          <radialGradient
            id="s01Spotlight"
            cx="50%"
            cy="40%"
            r="50%"
            fx="50%"
            fy="40%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft overhead light cone */}
        <ellipse
          cx="300"
          cy="210"
          rx={240 * pulse}
          ry={140 * pulse}
          fill="url(#s01Spotlight)"
        />

        {/* Minimal geometric focus reticle */}
        <circle
          cx="300"
          cy="210"
          r="160"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
        />
        <circle
          cx="300"
          cy="210"
          r="90"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

/**
 * SCENE 02: The Identical Vessels
 * Twin identical matte-black ceramic espresso cups side-by-side with brushed-brass scoop.
 */
export const Scene02Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cups settle smoothly onto cyc floor
  const settleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.8 },
  });
  const translateY = interpolate(settleSpring, [0, 1], [-40, 0]);
  const shadowOpacity = interpolate(settleSpring, [0, 1], [0.1, 0.45]);
  const horizontalTrack = interpolate(frame, [0, 156], [0, 20]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateX(${horizontalTrack}px)`,
      }}
    >
      <svg width="720" height="420" viewBox="0 0 720 420" fill="none">
        <defs>
          <radialGradient
            id="cupShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#000000" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ceramicGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2A2A2A" />
            <stop offset="25%" stopColor="#1E1E1E" />
            <stop offset="70%" stopColor="#141414" />
            <stop offset="100%" stopColor="#0D0D0D" />
          </linearGradient>

          <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D061" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#997A15" />
          </linearGradient>
        </defs>

        {/* Contact Shadows on Floor */}
        <ellipse
          cx="270"
          cy="310"
          rx="95"
          ry="24"
          fill="url(#cupShadow)"
          opacity={shadowOpacity}
        />
        <ellipse
          cx="450"
          cy="310"
          rx="95"
          ry="24"
          fill="url(#cupShadow)"
          opacity={shadowOpacity}
        />

        {/* Twin Espresso Cups */}
        <g transform={`translate(0, ${translateY})`}>
          {/* Left Cup */}
          <g transform="translate(200, 160)">
            {/* Cup Rim Lip */}
            <ellipse cx="70" cy="20" rx="68" ry="16" fill="#353535" />
            <ellipse cx="70" cy="20" rx="62" ry="13" fill="#121212" />
            {/* Inner Coffee Surface */}
            <ellipse cx="70" cy="22" rx="56" ry="11" fill="#24140D" />

            {/* Cup Body */}
            <path
              d="M 6 22 C 10 95, 30 135, 70 135 C 110 135, 130 95, 134 22 Z"
              fill="url(#ceramicGrad)"
            />
            {/* Subtle Specular Rim Highlight */}
            <path
              d="M 12 25 C 16 85, 32 120, 68 126"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2.5"
              fill="none"
            />
            {/* Cup Handle */}
            <path
              d="M 132 40 C 162 45, 162 85, 126 95"
              stroke="#222222"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Right Cup (Identical) */}
          <g transform="translate(380, 160)">
            {/* Cup Rim Lip */}
            <ellipse cx="70" cy="20" rx="68" ry="16" fill="#353535" />
            <ellipse cx="70" cy="20" rx="62" ry="13" fill="#121212" />
            {/* Inner Coffee Surface */}
            <ellipse cx="70" cy="22" rx="56" ry="11" fill="#24140D" />

            {/* Cup Body */}
            <path
              d="M 6 22 C 10 95, 30 135, 70 135 C 110 135, 130 95, 134 22 Z"
              fill="url(#ceramicGrad)"
            />
            {/* Specular Rim Highlight */}
            <path
              d="M 12 25 C 16 85, 32 120, 68 126"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2.5"
              fill="none"
            />
            {/* Cup Handle */}
            <path
              d="M 132 40 C 162 45, 162 85, 126 95"
              stroke="#222222"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>

        {/* Foreground Brushed-Brass Measuring Scoop (Shallow DOF Blur) */}
        <g
          transform="translate(40, 240) rotate(-18)"
          filter="blur(5px)"
          opacity="0.85"
        >
          {/* Handle */}
          <rect
            x="0"
            y="0"
            width="160"
            height="18"
            rx="9"
            fill="url(#brassGrad)"
          />
          {/* Scoop Bowl */}
          <circle cx="170" cy="9" r="32" fill="url(#brassGrad)" />
          <ellipse
            cx="170"
            cy="9"
            rx="24"
            ry="18"
            fill="#B89025"
            stroke="#F5D061"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 03: The $100,000 Chasm
 * Split vertical hairlines with right pathway illuminated in Amber Gold (#F5BA42).
 */
export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Left line dims down as "yet one" enters; right pathway blooms amber gold
  const leftOpacity = interpolate(frame, [14, 28], [1.0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightGlow = interpolate(frame, [90, 110], [0.3, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const amberPulse = Math.sin((frame / 20) * Math.PI) * 0.15 + 0.85;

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
      <svg width="720" height="420" viewBox="0 0 720 420" fill="none">
        <defs>
          <radialGradient
            id="amberBloom"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#F5BA42" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#F5BA42" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#F5BA42" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Amber Glow behind right pathway */}
        <circle
          cx="520"
          cy="210"
          r={180 * amberPulse}
          fill="url(#amberBloom)"
          opacity={rightGlow}
        />

        {/* Left Architectural Divider (Dimmed) */}
        <line
          x1="200"
          y1="50"
          x2="200"
          y2="370"
          stroke="#FFFFFF"
          strokeWidth="2"
          opacity={leftOpacity}
        />
        {/* Left Base Platform */}
        <ellipse
          cx="200"
          cy="370"
          rx="50"
          ry="10"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity={leftOpacity * 0.7}
        />

        {/* Right Architectural Divider (Luminous Amber Gold) */}
        <line
          x1="520"
          y1="50"
          x2="520"
          y2="370"
          stroke="#F5BA42"
          strokeWidth="3.5"
          opacity={rightGlow}
          style={{
            filter: "drop-shadow(0 0 12px rgba(245, 186, 66, 0.8))",
          }}
        />
        {/* Right Base Platform */}
        <ellipse
          cx="520"
          cy="370"
          rx="70"
          ry="14"
          fill="rgba(245, 186, 66, 0.15)"
          stroke="#F5BA42"
          strokeWidth="2"
          opacity={rightGlow}
        />

        {/* Dynamic Growth Indicator Node on Right Pathway */}
        <circle
          cx="520"
          cy={interpolate(frame, [90, 160], [350, 120], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          r="8"
          fill="#FFFFFF"
          stroke="#F5BA42"
          strokeWidth="3"
          style={{
            filter: "drop-shadow(0 0 10px #FFFFFF)",
          }}
        />
      </svg>
    </div>
  );
};

/**
 * SCENE 04: The Vessel, Not The Asset
 * Left: unsealed frosted-glass apothecary jar (rejected)
 * Right: machined brushed-titanium airtight canister with precision knurled lid.
 */
export const Scene04Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Settle animation
  const settleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.8 },
  });
  const translateY = interpolate(settleSpring, [0, 1], [-30, 0]);

  // Titanium canister knurled lid lock rotation at frame 112 (12.04s)
  const lidLock = interpolate(frame, [112, 132], [0, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lidDrop = interpolate(frame, [112, 126], [0, 5], {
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
      }}
    >
      <svg width="740" height="420" viewBox="0 0 740 420" fill="none">
        <defs>
          <radialGradient
            id="vesselShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
            <stop offset="25%" stopColor="rgba(220,230,235,0.35)" />
            <stop offset="70%" stopColor="rgba(200,215,225,0.25)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.65)" />
          </linearGradient>

          <linearGradient id="titaniumGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E9E9E" />
            <stop offset="20%" stopColor="#D5D5D5" />
            <stop offset="60%" stopColor="#757575" />
            <stop offset="100%" stopColor="#4A4A4A" />
          </linearGradient>
        </defs>

        {/* Floor Contact Shadows */}
        <ellipse cx="230" cy="330" rx="80" ry="18" fill="url(#vesselShadow)" />
        <ellipse cx="510" cy="330" rx="85" ry="20" fill="url(#vesselShadow)" />

        <g transform={`translate(0, ${translateY})`}>
          {/* Left: Unsealed Frosted-Glass Jar (Rejected, Open Neck) */}
          <g transform="translate(150, 130)">
            {/* Open Neck Lip */}
            <ellipse
              cx="80"
              cy="20"
              rx="55"
              ry="14"
              fill="rgba(255,255,255,0.6)"
              stroke="#B0BEC5"
              strokeWidth="2"
            />
            <ellipse
              cx="80"
              cy="20"
              rx="46"
              ry="10"
              fill="none"
              stroke="#78909C"
              strokeWidth="1.5"
            />

            {/* Glass Jar Body */}
            <path
              d="M 28 32 C 15 60, 10 160, 15 180 C 20 195, 140 195, 145 180 C 150 160, 145 60, 132 32 Z"
              fill="url(#glassGrad)"
              stroke="#CFD8DC"
              strokeWidth="2.5"
            />
            {/* Specular vertical streak */}
            <path
              d="M 36 40 L 32 175"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3"
            />

            {/* Subtle red "X" or unsealed sign */}
            <circle
              cx="80"
              cy="110"
              r="22"
              fill="rgba(211, 47, 47, 0.12)"
              stroke="#D32F2F"
              strokeWidth="2"
            />
            <path
              d="M 72 102 L 88 118 M 88 102 L 72 118"
              stroke="#D32F2F"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Right: Machined Brushed-Titanium Airtight Canister (Sealed) */}
          <g transform="translate(425, 115)">
            {/* Canister Body */}
            <rect
              x="15"
              y="60"
              width="140"
              height="150"
              rx="6"
              fill="url(#titaniumGrad)"
              stroke="#424242"
              strokeWidth="2"
            />

            {/* Horizontal Lathe Milling Lines */}
            <line
              x1="18"
              y1="90"
              x2="152"
              y2="90"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <line
              x1="18"
              y1="130"
              x2="152"
              y2="130"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <line
              x1="18"
              y1="170"
              x2="152"
              y2="170"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />

            {/* Precision Knurled Locking Lid */}
            <g
              transform={`translate(0, ${lidDrop}) rotate(${lidLock}, 85, 45)`}
            >
              {/* Lid Base Rim */}
              <rect
                x="8"
                y="30"
                width="154"
                height="32"
                rx="4"
                fill="url(#titaniumGrad)"
                stroke="#333333"
                strokeWidth="2"
              />
              {/* Knurled diamond grips */}
              {Array.from({ length: 12 }).map((_, i) => (
                <rect
                  key={i}
                  x={16 + i * 11}
                  y="34"
                  width="4"
                  height="24"
                  fill="rgba(0,0,0,0.4)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="0.8"
                />
              ))}
              {/* Top Cap */}
              <ellipse
                cx="85"
                cy="30"
                rx="77"
                ry="12"
                fill="#C5C5C5"
                stroke="#424242"
                strokeWidth="1.5"
              />
            </g>

            {/* Mint Green Security Seal Checkmark */}
            <circle
              cx="85"
              cy="130"
              r="22"
              fill="rgba(34, 160, 107, 0.15)"
              stroke="#22A06B"
              strokeWidth="2"
            />
            <path
              d="M 75 130 L 82 137 L 96 122"
              stroke="#22A06B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
