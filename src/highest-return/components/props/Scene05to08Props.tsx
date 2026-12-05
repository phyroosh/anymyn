import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.9 },
  });
  const translateY = interpolate(entrance, [0, 1], [-45, 0]);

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
        transform: `translateY(${translateY}px)`,
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <filter id="s05_anchor_shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="16"
              stdDeviation="14"
              floodColor="#000000"
              floodOpacity="0.25"
            />
          </filter>
          <linearGradient id="s05_cast_iron" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3F3F46" />
            <stop offset="50%" stopColor="#27272A" />
            <stop offset="100%" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id="s05_rope" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4A373" />
            <stop offset="50%" stopColor="#BC6C25" />
            <stop offset="100%" stopColor="#8C4E1A" />
          </linearGradient>
        </defs>

        {/* Background Defocused Heavy Steel Chain Links */}
        <g opacity="0.35" filter="blur(5px)" transform="translate(320, 40) rotate(35)">
          <ellipse cx="60" cy="30" rx="40" ry="18" stroke="#52525B" strokeWidth="12" fill="none" />
          <ellipse cx="110" cy="30" rx="40" ry="18" stroke="#71717A" strokeWidth="12" fill="none" />
        </g>

        {/* Foreground Defocused Running Shoe Heel (Lower Left) */}
        <g opacity="0.35" filter="blur(6px)" transform="translate(30, 290)">
          <path
            d="M 10 70 C 40 40 100 45 140 70 L 130 90 L 10 90 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="3"
          />
          <path d="M 10 90 L 130 90 L 125 105 L 15 105 Z" fill="#DC2626" />
        </g>

        {/* Hero Prop: Weathered Cast-Iron Maritime Anchor */}
        <g filter="url(#s05_anchor_shadow)" transform="translate(240, 200)">
          {/* Top Shackle Ring */}
          <circle cx="0" cy="-125" r="28" stroke="url(#s05_cast_iron)" strokeWidth="16" fill="none" />

          {/* Crossbar (Stock) */}
          <rect x="-85" y="-95" width="170" height="20" rx="5" fill="url(#s05_cast_iron)" />
          <circle cx="-85" cy="-85" r="14" fill="#27272A" />
          <circle cx="85" cy="-85" r="14" fill="#27272A" />

          {/* Main Vertical Shank */}
          <rect x="-14" y="-90" width="28" height="185" rx="6" fill="url(#s05_cast_iron)" />

          {/* Curved Lower Arms (Crown & Flukes) */}
          <path
            d="M -125 45 C -105 135 105 135 125 45"
            stroke="url(#s05_cast_iron)"
            strokeWidth="30"
            strokeLinecap="round"
            fill="none"
          />

          {/* Sharp Triangular Fluke Palms */}
          <polygon points="-140,40 -110,45 -128,15" fill="#18181B" />
          <polygon points="140,40 110,45 128,15" fill="#18181B" />

          {/* Crown Base Weight */}
          <circle cx="0" cy="100" r="22" fill="#18181B" />

          {/* Braided Hemp Rope Knotted through Ring */}
          <path
            d="M 0 -125 C -30 -160 -80 -140 -120 -180"
            stroke="url(#s05_rope)"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="0" cy="-125" rx="14" ry="10" fill="#92400E" />
        </g>
      </svg>
    </div>
  );
};

export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.6 },
  });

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
      <svg width="460" height="360" viewBox="0 0 460 360" fill="none">
        <defs>
          <linearGradient id="s06_gold_beam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#F5BA42" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Minimalist Financial Calculation Matrix */}
        <line x1="60" y1="180" x2="400" y2="180" stroke="url(#s06_gold_beam)" strokeWidth="4" />

        {/* Floating Mathematical Ledger Operators */}
        <g opacity="0.85">
          <circle cx="120" cy="120" r="32" fill="#1E1E24" stroke="#475569" strokeWidth="2" />
          <text x="120" y="130" fill="#F8FAFC" fontSize="28" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
            +
          </text>

          <circle cx="230" cy="100" r="36" fill="#1E1E24" stroke="#F5BA42" strokeWidth="2.5" />
          <text x="230" y="112" fill="#F5BA42" fontSize="34" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            %
          </text>

          <circle cx="340" cy="120" r="32" fill="#1E1E24" stroke="#EF4444" strokeWidth="2" />
          <text x="340" y="130" fill="#EF4444" fontSize="32" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
            −
          </text>

          <circle cx="230" cy="250" r="36" fill="#1E1E24" stroke="#00E5FF" strokeWidth="2.5" />
          <text x="230" y="262" fill="#00E5FF" fontSize="36" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            =
          </text>
        </g>
      </svg>
    </div>
  );
};

export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const translateY = interpolate(entrance, [0, 1], [-35, 0]);

  // Floating Mint Gain Badge
  const badgeFloat = Math.sin((frame / 16) * Math.PI) * 4;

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
        transform: `translateY(${translateY}px)`,
      }}
    >
      <svg width="480" height="380" viewBox="0 0 480 380" fill="none">
        <defs>
          <filter id="s07_shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#000000" floodOpacity="0.18" />
          </filter>
          <linearGradient id="s07_bill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECFDF5" />
            <stop offset="100%" stopColor="#D1FAE5" />
          </linearGradient>
          <linearGradient id="s07_brass_clip" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
        </defs>

        {/* Foreground Frosted Glass Cube (Lower Left blurred) */}
        <g opacity="0.45" filter="blur(6px)" transform="translate(40, 270)">
          <rect x="0" y="0" width="70" height="70" rx="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
        </g>

        {/* Hero Prop: Crisp Stack of Linen Banknotes with Brushed Brass Money Clip */}
        <g filter="url(#s07_shadow)" transform="translate(140, 110)">
          {/* Bottom Bills Layer */}
          <rect x="0" y="30" width="260" height="140" rx="10" fill="#A7F3D0" stroke="#059669" strokeWidth="2" transform="rotate(-3 130 100)" />
          <rect x="0" y="15" width="260" height="140" rx="10" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" transform="rotate(2 130 85)" />

          {/* Top Hero Bill */}
          <rect x="0" y="0" width="260" height="140" rx="10" fill="url(#s07_bill)" stroke="#059669" strokeWidth="2.5" />

          {/* Bill Engraving Details */}
          <rect x="12" y="12" width="236" height="116" rx="6" stroke="#059669" strokeWidth="1.5" strokeDasharray="6 4" fill="none" />
          <circle cx="130" cy="70" r="34" stroke="#059669" strokeWidth="2" fill="none" />
          <text x="130" y="80" fill="#065F46" fontSize="28" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            $5,000
          </text>
          <text x="32" y="36" fill="#047857" fontSize="16" fontWeight="700" fontFamily="sans-serif">
            5000
          </text>
          <text x="228" y="118" fill="#047857" fontSize="16" fontWeight="700" textAnchor="end" fontFamily="sans-serif">
            5000
          </text>

          {/* Brushed Brass Money Clip */}
          <rect x="100" y="-12" width="60" height="164" rx="12" fill="url(#s07_brass_clip)" stroke="#FEF08A" strokeWidth="2" />
          <line x1="130" y1="0" x2="130" y2="140" stroke="#78350F" strokeWidth="2" />
        </g>

        {/* Floating Green Gain Badge (+$500 / yr) */}
        <g transform={`translate(290, ${70 + badgeFloat})`}>
          <rect x="0" y="0" width="145" height="52" rx="14" fill="#059669" stroke="#34D399" strokeWidth="2.5" />
          <text x="72" y="34" fill="#FFFFFF" fontSize="22" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            +$500 / YR
          </text>
        </g>
      </svg>
    </div>
  );
};

export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const translateY = interpolate(entrance, [0, 1], [-35, 0]);

  // Falling currency bills into crimson vortex
  const billDropY1 = (frame * 3.5) % 180;
  const billDropY2 = ((frame + 40) * 3.5) % 180;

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
        transform: `translateY(${translateY}px)`,
      }}
    >
      <svg width="480" height="380" viewBox="0 0 480 380" fill="none">
        <defs>
          <filter id="s08_red_glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#DC2626" floodOpacity="0.35" />
          </filter>
          <linearGradient id="s08_card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#27272A" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>

        {/* Credit Card in Position Identical to Scene 07 */}
        <g filter="url(#s08_red_glow)" transform="translate(130, 95)">
          <rect x="0" y="0" width="260" height="140" rx="14" fill="url(#s08_card)" stroke="#DC2626" strokeWidth="3" />
          <rect x="25" y="30" width="38" height="30" rx="6" fill="#F59E0B" />
          <text x="130" y="78" fill="#FFFFFF" fontSize="26" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            $5,000 DEBT
          </text>
          <text x="25" y="118" fill="#EF4444" fontSize="15" fontWeight="700" fontFamily="sans-serif">
            24% APR BLEED
          </text>
        </g>

        {/* Crimson Debt Drain Vortex */}
        <ellipse cx="260" cy="310" rx="140" ry="24" fill="#450A0A" stroke="#DC2626" strokeWidth="2.5" />

        {/* Falling Currency Bills Being Drained */}
        <g transform={`translate(220, ${180 + billDropY1}) rotate(15)`} opacity={1 - billDropY1 / 180}>
          <rect x="0" y="0" width="55" height="28" rx="4" fill="#F87171" stroke="#DC2626" strokeWidth="1.5" />
          <text x="27" y="19" fill="#7F1D1D" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            -$
          </text>
        </g>
        <g transform={`translate(280, ${180 + billDropY2}) rotate(-18)`} opacity={1 - billDropY2 / 180}>
          <rect x="0" y="0" width="55" height="28" rx="4" fill="#F87171" stroke="#DC2626" strokeWidth="1.5" />
          <text x="27" y="19" fill="#7F1D1D" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            -$
          </text>
        </g>

        {/* Deficit Badge (-$1,200 / YR) */}
        <g transform="translate(290, 70)">
          <rect x="0" y="0" width="155" height="52" rx="14" fill="#7F1D1D" stroke="#EF4444" strokeWidth="2.5" />
          <text x="77" y="34" fill="#FEE2E2" fontSize="22" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            -$1,200 / YR
          </text>
        </g>
      </svg>
    </div>
  );
};
