import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene13Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Cut happens at frame 149 of Scene 13 (52.48s)
  const isCut = frame >= 149;
  const cutSnap = interpolate(frame, [147, 151], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Jaws angle: open 24deg before cut, snaps shut to 0deg
  const jawAngle = interpolate(cutSnap, [0, 1], [22, 0]);

  // Severed rope recoil
  const recoilOffset = isCut
    ? interpolate(frame, [149, 165], [0, 24], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <filter id="s13_shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000000" floodOpacity="0.2" />
          </filter>
          <linearGradient id="s13_steel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#71717A" />
            <stop offset="50%" stopColor="#3F3F46" />
            <stop offset="100%" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id="s13_rope" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4A373" />
            <stop offset="50%" stopColor="#BC6C25" />
            <stop offset="100%" stopColor="#8C4E1A" />
          </linearGradient>
        </defs>

        {/* Background Defocused Flywheel (Upper Right blurred) */}
        <g opacity="0.3" filter="blur(6px)" transform="translate(360, 80)">
          <circle cx="0" cy="0" r="50" stroke="#94A3B8" strokeWidth="12" fill="none" />
          <circle cx="0" cy="0" r="20" fill="#64748B" />
        </g>

        {/* Braided Anchor Rope Running Horizontally Across Screen */}
        {!isCut ? (
          <path
            d="M 40 200 L 440 200"
            stroke="url(#s13_rope)"
            strokeWidth="20"
            strokeLinecap="round"
          />
        ) : (
          <g>
            {/* Left Severed Rope Half Recoils Left */}
            <path
              d={`M 40 200 L ${215 - recoilOffset} 200`}
              stroke="url(#s13_rope)"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Right Severed Rope Half Recoils Right */}
            <path
              d={`M ${265 + recoilOffset} 200 L 440 200`}
              stroke="url(#s13_rope)"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Cut Sparks / Fibers */}
            <circle cx="230" cy="190" r="4" fill="#F59E0B" />
            <circle cx="250" cy="210" r="3" fill="#FDE047" />
            <circle cx="240" cy="180" r="3.5" fill="#EF4444" />
          </g>
        )}

        {/* Hero Prop: Heavy Forged Steel Bolt Cutters */}
        <g filter="url(#s13_shadow)" transform="translate(240, 200)">
          {/* Top Cutting Jaw (Pivots Down) */}
          <g transform={`rotate(${jawAngle} -20 -15)`}>
            <polygon points="-50,-35 15,-10 -20,-10 -50,-20" fill="url(#s13_steel)" stroke="#E4E4E7" strokeWidth="1.5" />
            <line x1="-50" y1="-30" x2="-220" y2="-120" stroke="#DC2626" strokeWidth="16" strokeLinecap="round" />
            <line x1="-160" y1="-85" x2="-220" y2="-120" stroke="#18181B" strokeWidth="20" strokeLinecap="round" />
          </g>

          {/* Bottom Cutting Jaw (Pivots Up) */}
          <g transform={`rotate(-${jawAngle} -20 15)`}>
            <polygon points="-50,35 15,10 -20,10 -50,20" fill="url(#s13_steel)" stroke="#E4E4E7" strokeWidth="1.5" />
            <line x1="-50" y1="30" x2="-220" y2="120" stroke="#DC2626" strokeWidth="16" strokeLinecap="round" />
            <line x1="-160" y1="85" x2="-220" y2="120" stroke="#18181B" strokeWidth="20" strokeLinecap="round" />
          </g>

          {/* Central Pivot Bolts */}
          <circle cx="-20" cy="-15" r="9" fill="#E4E4E7" stroke="#27272A" strokeWidth="2" />
          <circle cx="-20" cy="15" r="9" fill="#E4E4E7" stroke="#27272A" strokeWidth="2" />
          <circle cx="10" cy="0" r="7" fill="#F59E0B" />
        </g>
      </svg>
    </div>
  );
};

export const Scene14Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.8 },
  });

  // Soaring wings / ascending energy arcs
  const wingLift = Math.sin((frame / 20) * Math.PI) * 8;
  const beamY = ((frame * 2.5) % 180);

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${interpolate(entrance, [0, 1], [0.92, 1.0])})`,
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <linearGradient id="s14_cyan_glow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#38E1E5" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="s14_wing_gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="60%" stopColor="#F5BA42" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Upward Ascending Light Stream */}
        <line x1="240" y1="360" x2="240" y2="40" stroke="url(#s14_cyan_glow)" strokeWidth="4" />
        <circle cx="240" cy={340 - beamY} r="5" fill="#38E1E5" opacity="0.8" />

        {/* Broken Anchor Shards on Floor */}
        <g opacity="0.45" transform="translate(180, 320)">
          <path d="M 0 0 L 25 -15 L 35 5 Z" fill="#3F3F46" />
          <path d="M 60 -10 L 85 -5 L 75 12 Z" fill="#27272A" />
          <path d="M 110 5 L 130 -10 L 125 15 Z" fill="#52525B" />
        </g>

        {/* Majestic Soaring Wings Emblem */}
        <g transform={`translate(240, ${180 + wingLift})`}>
          {/* Left Wing */}
          <path
            d="M -15 -10 C -60 -70 -140 -60 -190 -20 C -150 15 -80 0 -15 15 Z"
            fill="url(#s14_wing_gold)"
            stroke="#FEF08A"
            strokeWidth="2.5"
          />
          {/* Right Wing */}
          <path
            d="M 15 -10 C 60 -70 140 -60 190 -20 C 150 15 80 0 15 15 Z"
            fill="url(#s14_wing_gold)"
            stroke="#FEF08A"
            strokeWidth="2.5"
          />

          {/* Central Golden Diamond Crest */}
          <polygon points="0,-35 22,-5 0,25 -22,-5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="0" cy="-5" r="7" fill="#38E1E5" />
        </g>
      </svg>
    </div>
  );
};
