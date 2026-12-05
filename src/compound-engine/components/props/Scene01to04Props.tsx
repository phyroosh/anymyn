import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../constants";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 01: Steel Padlock + Vault Door Wheel
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.9, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous alive float
  const floatY = Math.sin((frame / 18) * Math.PI) * 6;

  // Shackle snaps shut at frame 8
  const shackleSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  const shackleY = interpolate(shackleSpring, [0, 1], [-28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vault wheel slow rotation
  const wheelRot = (frame * 1.2) % 360;

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        fill="none"
        style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.65))" }}
      >
        <defs>
          <linearGradient id="s01Steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="s01Shackle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <filter id="s01Glow">
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#38bdf8" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Shackle (Snaps down at frame 8) */}
        <g transform={`translate(0, ${shackleY})`}>
          <path
            d="M 140 190 L 140 120 C 140 65 300 65 300 120 L 300 190"
            stroke="url(#s01Shackle)"
            strokeWidth="32"
            strokeLinecap="round"
          />
        </g>

        {/* Heavy Padlock Body */}
        <rect
          x="100"
          y="180"
          width="240"
          height="210"
          rx="32"
          fill="url(#s01Steel)"
          stroke="#94a3b8"
          strokeWidth="6"
        />

        {/* Vault Door Wheel on Padlock Face */}
        <g transform={`translate(220, 285) rotate(${wheelRot})`}>
          {/* Wheel Outer Ring */}
          <circle cx="0" cy="0" r="62" stroke="#e2e8f0" strokeWidth="8" fill="#0f172a" />
          {/* 6 Vault Handles / Spokes */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line x1="0" y1="0" x2="0" y2="-82" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
              <circle cx="0" cy="-82" r="9" fill={COLORS.darkMint} stroke="#ffffff" strokeWidth="3" />
            </g>
          ))}
          {/* Center Hub */}
          <circle cx="0" cy="0" r="26" fill="url(#s01Shackle)" stroke="#0f172a" strokeWidth="4" />
          <circle cx="0" cy="0" r="10" fill="#0f172a" />
        </g>

        {/* White specular gleam across body */}
        <path
          d="M 125 200 L 125 365"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 02: Stack of Green Dollar Bills Trapped in Heavy Cage with Red 'X'
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene02Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.9, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous alive float
  const floatY = Math.sin((frame / 18) * Math.PI) * 6;

  // Pulsing Red 'X' Badge
  const pulse = 1.0 + 0.08 * Math.sin((frame / 12) * Math.PI);

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        fill="none"
        style={{ filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.22))" }}
      >
        <defs>
          <linearGradient id="s02Bill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="s02Bars" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Stack of 3 Green Dollar Bills */}
        {/* Bill 3 (Bottom) */}
        <rect x="95" y="270" width="250" height="90" rx="14" fill="#15803d" stroke="#166534" strokeWidth="4" />
        {/* Bill 2 (Middle) */}
        <rect x="95" y="235" width="250" height="90" rx="14" fill="#16a34a" stroke="#15803d" strokeWidth="4" />
        {/* Bill 1 (Top) */}
        <rect x="95" y="200" width="250" height="90" rx="14" fill="url(#s02Bill)" stroke="#15803d" strokeWidth="4" />

        {/* Bill Details */}
        <rect x="115" y="215" width="210" height="60" rx="8" fill="none" stroke="#bbf7d0" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="220" cy="245" r="22" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
        <text x="220" y="255" textAnchor="middle" fill="#15803d" fontFamily="monospace" fontSize="28" fontWeight="900">
          $
        </text>

        {/* Heavy Iron Prison Cage Surrounding Bills */}
        <rect x="70" y="140" width="300" height="235" rx="16" fill="none" stroke="url(#s02Bars)" strokeWidth="14" />
        {/* Vertical Cage Bars */}
        <line x1="120" y1="140" x2="120" y2="375" stroke="url(#s02Bars)" strokeWidth="12" strokeLinecap="round" />
        <line x1="170" y1="140" x2="170" y2="375" stroke="url(#s02Bars)" strokeWidth="12" strokeLinecap="round" />
        <line x1="220" y1="140" x2="220" y2="375" stroke="url(#s02Bars)" strokeWidth="12" strokeLinecap="round" />
        <line x1="270" y1="140" x2="270" y2="375" stroke="url(#s02Bars)" strokeWidth="12" strokeLinecap="round" />
        <line x1="320" y1="140" x2="320" y2="375" stroke="url(#s02Bars)" strokeWidth="12" strokeLinecap="round" />

        {/* Horizontal Cross Lock Bar */}
        <rect x="60" y="240" width="320" height="22" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="3" />
        <circle cx="90" cy="251" r="6" fill="#e2e8f0" />
        <circle cx="350" cy="251" r="6" fill="#e2e8f0" />

        {/* Big Pulsing Red 'X' Badge in Top-Right Corner */}
        <g transform={`translate(340, 140) scale(${pulse})`}>
          <circle cx="0" cy="0" r="38" fill={COLORS.lightCrimson} stroke="#ffffff" strokeWidth="5" />
          <path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 03: Shield Icon + Vertical Battery Gauge Filling to 100%
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.9, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous alive float
  const floatY = Math.sin((frame / 18) * Math.PI) * 6;

  // Battery gauge fill progress: fills smoothly from 35% to 100% across first 45 frames
  const fillProgress = interpolate(frame, [0, 45], [0.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fillHeight = 180 * fillProgress;

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        fill="none"
        style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.65))" }}
      >
        <defs>
          <linearGradient id="s03Shield" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="s03Mint" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="60%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#6ee7b7" />
          </linearGradient>
        </defs>

        {/* Large Heraldic Protection Shield */}
        <path
          d="M 220 50 C 310 50 360 85 360 170 C 360 280 260 355 220 385 C 180 355 80 280 80 170 C 80 85 130 50 220 50 Z"
          fill="url(#s03Shield)"
          stroke="#475569"
          strokeWidth="8"
        />

        {/* Glowing Mint Shield Edge Border */}
        <path
          d="M 220 68 C 295 68 340 98 340 170 C 340 265 255 335 220 362 C 185 335 100 265 100 170 C 100 98 145 68 220 68 Z"
          fill="none"
          stroke={COLORS.darkMint}
          strokeWidth="4"
          opacity="0.8"
        />

        {/* Battery Terminal Cap on Top of Battery */}
        <rect x="202" y="125" width="36" height="12" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />

        {/* Vertical Battery Housing inside Shield */}
        <rect
          x="170"
          y="135"
          width="100"
          height="190"
          rx="14"
          fill="#090d16"
          stroke="#94a3b8"
          strokeWidth="6"
        />

        {/* Battery Liquid Fill Rising to 100% */}
        <rect
          x="176"
          y={319 - fillHeight}
          width="88"
          height={fillHeight}
          rx="8"
          fill="url(#s03Mint)"
        />

        {/* Battery Level Segments overlay */}
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1="176"
            y1={175 + i * 40}
            x2="264"
            y2={175 + i * 40}
            stroke="#090d16"
            strokeWidth="3"
            opacity="0.6"
          />
        ))}

        {/* Big Bold '$' Symbol in Center of Battery */}
        <text
          x="220"
          y="245"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="monospace"
          fontSize="48"
          fontWeight="900"
          filter="drop-shadow(0 2px 8px rgba(0,0,0,0.8))"
        >
          $
        </text>

        {/* 100% Badge Floating Bottom-Center */}
        <g transform="translate(220, 345)">
          <rect x="-48" y="-14" width="96" height="28" rx="14" fill={COLORS.darkMint} stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="5" textAnchor="middle" fill="#064e3b" fontFamily="sans-serif" fontSize="13" fontWeight="900">
            100% FULL
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 04: Greek-Pillar Bank Building with Checkmark Staling to Grey
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene04Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.9, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous alive float
  const floatY = Math.sin((frame / 18) * Math.PI) * 6;

  // Green checkmark badge turns grey/stale over time (at frame 80)
  const staleProgress = interpolate(frame, [50, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeColor = staleProgress > 0.5 ? "#94a3b8" : COLORS.lightMint;

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        fill="none"
        style={{ filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.2))" }}
      >
        <defs>
          <linearGradient id="s04Stone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        {/* Triangular Pediment / Roof */}
        <polygon
          points="220,70 380,150 60,150"
          fill="url(#s04Stone)"
          stroke="#334155"
          strokeWidth="7"
          strokeLinejoin="round"
        />

        {/* '$' Coin Emblem on Pediment Center */}
        <circle cx="220" cy="122" r="18" fill="#eab308" stroke="#a16207" strokeWidth="3" />
        <text x="220" y="129" textAnchor="middle" fill="#713f12" fontFamily="monospace" fontSize="20" fontWeight="900">
          $
        </text>

        {/* Horizontal Architrave Beam */}
        <rect x="65" y="150" width="310" height="26" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="6" />

        {/* 4 Classic Fluted Ionic Pillars */}
        {[95, 165, 235, 305].map((x, i) => (
          <g key={i}>
            {/* Pillar Capital */}
            <rect x={x - 4} y="176" width="48" height="14" rx="3" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
            {/* Pillar Shaft */}
            <rect x={x} y="190" width="40" height="150" fill="url(#s04Stone)" stroke="#334155" strokeWidth="5" />
            {/* Flute lines */}
            <line x1={x + 13} y1="192" x2={x + 13} y2="338" stroke="#94a3b8" strokeWidth="2.5" />
            <line x1={x + 27} y1="192" x2={x + 27} y2="338" stroke="#94a3b8" strokeWidth="2.5" />
            {/* Pillar Base */}
            <rect x={x - 4} y="340" width="48" height="14" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />
          </g>
        ))}

        {/* 3 Stepped Base Stairs */}
        <rect x="50" y="354" width="340" height="18" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />
        <rect x="35" y="372" width="370" height="20" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="5" />

        {/* Green Checkmark Badge that stales to Grey */}
        <g transform="translate(340, 130)">
          <circle cx="0" cy="0" r="32" fill={badgeColor} stroke="#ffffff" strokeWidth="4" />
          <path d="M -12 0 L -4 8 L 14 -8" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};
