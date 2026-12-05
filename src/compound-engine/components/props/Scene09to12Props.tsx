import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 09: Crashing Stock Line Chart + 3 Badges: Scissors, Dice, Warning !
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Staggered pop-in for the 3 badges
  // 1. Fees (Scissors) at frame 15
  const badge1Spring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });
  const badge1Scale = interpolate(badge1Spring, [0, 1], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badge1Opacity = interpolate(badge1Spring, [0, 1], [0.2, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2. Guesses (Dice) at frame 32
  const badge2Spring = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });
  const badge2Scale = interpolate(badge2Spring, [0, 1], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badge2Opacity = interpolate(badge2Spring, [0, 1], [0.2, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 3. Panic (Warning Triangle) at frame 48
  const badge3Spring = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });
  const badge3Scale = interpolate(badge3Spring, [0, 1], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badge3Opacity = interpolate(badge3Spring, [0, 1], [0.2, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 16px 36px rgba(0,0,0,0.5))",
        }}
      >
        <defs>
          <linearGradient id="s9CrashGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Chart Background Grid & Axes */}
        <line x1="30" y1="280" x2="390" y2="280" stroke="#334155" strokeWidth="3" />
        <line x1="30" y1="50" x2="30" y2="280" stroke="#334155" strokeWidth="3" />
        <line x1="30" y1="130" x2="390" y2="130" stroke="#1E293B" strokeWidth="2" strokeDasharray="6 6" />
        <line x1="30" y1="210" x2="390" y2="210" stroke="#1E293B" strokeWidth="2" strokeDasharray="6 6" />

        {/* Crashing Area Gradient */}
        <polygon
          points="35,100 90,140 160,90 230,190 310,160 380,265 380,280 35,280"
          fill="url(#s9CrashGrad)"
        />

        {/* Crashing Red Stock Line */}
        <path
          d="M 35 100 L 90 140 L 160 90 L 230 190 L 310 160 L 380 265"
          stroke="#EF4444"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Down Arrow Head at Crash End */}
        <polygon
          points="365,268 392,268 385,242"
          fill="#EF4444"
        />

        {/* ━━━━━━━━━━━ BADGE 1: FEES (Scissors cutting $ bill) ━━━━━━━━━━━ */}
        <g
          transform={`translate(80, 240) scale(${badge1Scale})`}
          opacity={badge1Opacity}
          style={{ transformOrigin: "0 0" }}
        >
          <circle cx="0" cy="0" r="42" fill="#1E293B" stroke="#EF4444" strokeWidth="4" />
          {/* Cash Bill */}
          <rect x="-24" y="-14" width="48" height="28" rx="4" fill="#047857" stroke="#10B981" strokeWidth="2" />
          <circle cx="0" cy="0" r="6" fill="#10B981" />
          {/* Scissors Blades Cutting Down */}
          <path
            d="M -16 -22 L 6 0 L -16 22 M -16 -22 A 6 6 0 1 0 -24 -22 M -16 22 A 6 6 0 1 0 -24 22 M 16 -22 L -6 0 L 16 22"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="0"
            y="54"
            fill="#EF4444"
            fontSize="14"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            FEES
          </text>
        </g>

        {/* ━━━━━━━━━━━ BADGE 2: GUESSES (Dice) ━━━━━━━━━━━ */}
        <g
          transform={`translate(210, 80) scale(${badge2Scale})`}
          opacity={badge2Opacity}
          style={{ transformOrigin: "0 0" }}
        >
          <circle cx="0" cy="0" r="42" fill="#1E293B" stroke="#F59E0B" strokeWidth="4" />
          {/* Isometric Die */}
          <rect
            x="-20"
            y="-20"
            width="40"
            height="40"
            rx="8"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2"
          />
          {/* Pips */}
          <circle cx="-10" cy="-10" r="3.5" fill="#0F172A" />
          <circle cx="10" cy="10" r="3.5" fill="#0F172A" />
          <circle cx="0" cy="0" r="3.5" fill="#EF4444" />
          <circle cx="-10" cy="10" r="3.5" fill="#0F172A" />
          <circle cx="10" cy="-10" r="3.5" fill="#0F172A" />
          <text
            x="0"
            y="54"
            fill="#F59E0B"
            fontSize="14"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            GUESSES
          </text>
        </g>

        {/* ━━━━━━━━━━━ BADGE 3: PANIC (Warning Triangle !) ━━━━━━━━━━━ */}
        <g
          transform={`translate(330, 110) scale(${badge3Scale})`}
          opacity={badge3Opacity}
          style={{ transformOrigin: "0 0" }}
        >
          <circle cx="0" cy="0" r="42" fill="#1E293B" stroke="#DC2626" strokeWidth="4" />
          {/* Warning Triangle */}
          <polygon
            points="0,-22 24,18 -24,18"
            fill="#DC2626"
            stroke="#FCA5A5"
            strokeWidth="2"
          />
          <text
            x="0"
            y="8"
            fill="#FFFFFF"
            fontSize="26"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            !
          </text>
          <text
            x="0"
            y="54"
            fill="#DC2626"
            fontSize="14"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            PANIC
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 10: Golden Shield/Basket Labeled "S&P 500" Holding Economy Skyline
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene10Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Golden glow pulse
  const goldPulse = 1.0 + Math.sin(frame / 12) * 0.05;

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
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))",
        }}
      >
        <defs>
          <linearGradient id="s10GoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="s10ShieldFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#064E3B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#022C22" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Ambient Gold Halo */}
        <circle
          cx="210"
          cy="210"
          r="160"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="2"
          opacity="0.3"
          transform={`scale(${goldPulse})`}
          style={{ transformOrigin: "210px 210px" }}
        />

        {/* Main Golden Shield */}
        <path
          d="M 210 50 L 330 90 C 330 220, 210 320, 210 360 C 210 320, 90 220, 90 90 Z"
          fill="url(#s10ShieldFill)"
          stroke="url(#s10GoldGrad)"
          strokeWidth="8"
          strokeLinejoin="round"
        />

        {/* Inner Shield Rim */}
        <path
          d="M 210 70 L 310 105 C 310 205, 210 295, 210 330 C 210 295, 110 205, 110 105 Z"
          fill="none"
          stroke="#FDE68A"
          strokeWidth="3"
          opacity="0.6"
        />

        {/* Clean Silhouette Grid of Economy: Skyscrapers & Factories inside */}
        <g transform="translate(130, 130)">
          {/* Factory with Sawtooth Roof & Chimney on Left */}
          <path
            d="M 10 90 L 10 50 L 25 35 L 25 50 L 40 35 L 40 50 L 55 35 L 55 90 Z"
            fill="#A7F3D0"
            opacity="0.75"
          />
          {/* Chimney smoke */}
          <circle cx="20" cy="20" r="5" fill="#E2E8F0" opacity="0.5" />
          <circle cx="24" cy="10" r="7" fill="#E2E8F0" opacity="0.3" />

          {/* High-Rise Office Tower Center */}
          <rect x="65" y="10" width="40" height="80" fill="#FFFFFF" rx="4" />
          {/* Windows grid */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(70, ${20 + row * 15})`}>
              <rect x="0" y="0" width="7" height="9" fill="#064E3B" rx="1" />
              <rect x="12" y="0" width="7" height="9" fill="#064E3B" rx="1" />
              <rect x="23" y="0" width="7" height="9" fill="#064E3B" rx="1" />
            </g>
          ))}
          {/* Tower Antenna */}
          <line x1="85" y1="10" x2="85" y2="-5" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="85" cy="-7" r="3" fill="#EF4444" />

          {/* Tech Center / Bank Right */}
          <rect x="115" y="35" width="35" height="55" fill="#A7F3D0" opacity="0.9" rx="3" />
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(120, ${45 + row * 14})`}>
              <rect x="0" y="0" width="8" height="8" fill="#064E3B" rx="1" />
              <rect x="16" y="0" width="8" height="8" fill="#064E3B" rx="1" />
            </g>
          ))}

          {/* Base Foundation Bar */}
          <rect x="0" y="90" width="160" height="8" fill="#FBBF24" rx="3" />
        </g>

        {/* Golden Ribbon Banner Labeled "S&P 500" */}
        <g transform="translate(210, 260)">
          <rect
            x="-85"
            y="-22"
            width="170"
            height="44"
            rx="22"
            fill="#FBBF24"
            stroke="#FFFFFF"
            strokeWidth="3"
            filter="drop-shadow(0 6px 12px rgba(0,0,0,0.3))"
          />
          <text
            x="0"
            y="9"
            fill="#064E3B"
            fontSize="26"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            S&amp;P 500
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 11: Single Horse Crossed Out (Left) vs 500-Slice Pie (Right)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Mint slice pops out and pulses
  const slicePop = interpolate(frame, [15, 35], [0, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Red X slam on horse
  const xSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  const xScale = interpolate(xSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.12))",
        }}
      >
        {/* Split Divider Line */}
        <line
          x1="210"
          y1="50"
          x2="210"
          y2="370"
          stroke="#E2E8F0"
          strokeWidth="3"
          strokeDasharray="6 6"
        />

        {/* ━━━━━━━━━━━ LEFT: ONE HORSE CROSSED OUT ━━━━━━━━━━━ */}
        <g transform="translate(100, 200)">
          {/* Horse Silhouette */}
          <path
            d="M -30 20 L -25 -10 L -45 -30 L -30 -35 L -10 -15 L 15 -10 L 25 -30 L 30 -10 L 35 20 L 25 20 L 20 5 L -15 5 L -20 20 Z"
            fill="#64748B"
            transform="scale(1.5) translate(0, -10)"
          />
          {/* Label: 1 STOCK */}
          <text
            x="0"
            y="80"
            fill="#64748B"
            fontSize="18"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            1 HORSE
          </text>

          {/* Big Red X Slammed Over Horse */}
          <g transform={`scale(${xScale})`}>
            <line
              x1="-50"
              y1="-60"
              x2="50"
              y2="40"
              stroke="#DC2626"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="50"
              y1="-60"
              x2="-50"
              y2="40"
              stroke="#DC2626"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* ━━━━━━━━━━━ RIGHT: 500-SLICE DIVERSIFIED PIE ━━━━━━━━━━━ */}
        <g transform="translate(310, 190)">
          {/* Outer Ring of 500 Companies */}
          <circle cx="0" cy="0" r="75" fill="#F1F5F9" stroke="#0F172A" strokeWidth="4" />

          {/* Radial Slices (Simulated 500 Slices) */}
          {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map(
            (deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2={Math.cos((deg * Math.PI) / 180) * 75}
                y2={Math.sin((deg * Math.PI) / 180) * 75}
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
            )
          )}

          {/* One Glowing Mint Green Slice Popping Out */}
          <g transform={`translate(${slicePop}, -${slicePop})`}>
            {/* 45-degree Wedge Slice */}
            <path
              d="M 0 0 L 68 -28 A 75 75 0 0 1 75 0 Z"
              fill="#059669"
              stroke="#34D399"
              strokeWidth="3"
            />
            <circle cx="50" cy="-12" r="5" fill="#FFFFFF" />
          </g>

          {/* Center Hub */}
          <circle cx="0" cy="0" r="24" fill="#0F172A" />
          <text
            x="0"
            y="6"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            500
          </text>

          {/* Label: 500 COMPANIES */}
          <text
            x="0"
            y="95"
            fill="#059669"
            fontSize="18"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            500 SLICES
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 12: Flipping Calendar Page (JAN->FEB->MAR) + Mint Autopilot Arrows + $500
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene12Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Month cycle: JAN -> FEB -> MAR
  let month = "JAN";
  if (frame > 75) {
    month = "MAR";
  } else if (frame > 35) {
    month = "FEB";
  }

  // Rotating Autopilot Circular Arrows
  const arrowRot = (frame * 1.5) % 360;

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
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
        }}
      >
        <defs>
          <linearGradient id="s12PillGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        {/* Outer Circular Autopilot Arrows (Rotating) */}
        <g transform={`translate(210, 200) rotate(${arrowRot})`}>
          {/* Circular Track */}
          <circle
            cx="0"
            cy="0"
            r="160"
            stroke="#10B981"
            strokeWidth="5"
            strokeDasharray="90 35"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Arrow Heads */}
          <polygon points="152,-15 168,0 152,15" fill="#10B981" />
          <polygon points="-152,15 -168,0 -152,-15" fill="#10B981" />
        </g>

        {/* Central Calendar Body */}
        <g transform="translate(130, 80)">
          {/* Shadow */}
          <rect
            x="0"
            y="0"
            width="160"
            height="180"
            rx="16"
            fill="#1E293B"
            stroke="#334155"
            strokeWidth="4"
          />

          {/* Calendar Header Bar (Crimson/Mint) */}
          <path
            d="M 0 16 C 0 7, 7 0, 16 0 L 144 0 C 153 0, 160 7, 160 16 L 160 50 L 0 50 Z"
            fill="#10B981"
          />

          {/* Spiral Rings at Top */}
          <rect x="30" y="-8" width="12" height="18" rx="6" fill="#F8FAFC" />
          <rect x="74" y="-8" width="12" height="18" rx="6" fill="#F8FAFC" />
          <rect x="118" y="-8" width="12" height="18" rx="6" fill="#F8FAFC" />

          {/* Month Text */}
          <text
            x="80"
            y="36"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            {month}
          </text>

          {/* Calendar Day Grid (Small Dots) */}
          <g transform="translate(25, 70)">
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 30}
                  y={r * 24}
                  width="18"
                  height="12"
                  rx="3"
                  fill="#475569"
                  opacity={r === 1 && c === 2 ? 0.9 : 0.4}
                />
              ))
            )}
          </g>
        </g>

        {/* Big Bold "$500" Pill Badge in the Center-Front */}
        <g transform="translate(210, 310)">
          <rect
            x="-100"
            y="-28"
            width="200"
            height="56"
            rx="28"
            fill="url(#s12PillGrad)"
            stroke="#6EE7B7"
            strokeWidth="4"
            filter="drop-shadow(0 10px 20px rgba(16,185,129,0.4))"
          />
          <text
            x="0"
            y="11"
            fill="#FFFFFF"
            fontSize="34"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="1"
          >
            $500 / MO
          </text>
        </g>
      </svg>
    </div>
  );
};

// Backwards compatibility aliases
export const ThermalReceiptProp = Scene09Hero;
export const ArchitecturalPrismProp = Scene10Hero;
export const KnightVsMosaicProp = Scene11Hero;
export const MechanicalMetronomeProp = Scene12Hero;
