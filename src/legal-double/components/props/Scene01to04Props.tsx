import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// =============================================================================
// SCENE 01 HERO: The Legal Double (Hook)
// Minimalist, restrained dark void schematic: glowing concentric geometric
// orbit rings with micro Z-push and floating currency/math vector glyphs.
// =============================================================================
export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro Z-push (+0.08% scale/frame)
  const scale = 1.0 + frame * 0.0008;
  const rot = (frame / fps) * 8; // slow 8 deg/sec rotation
  const pulse = 0.85 + Math.sin((frame / 24) * Math.PI) * 0.15;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scale})`,
      }}
    >
      <svg width="440" height="400" viewBox="0 0 440 400" fill="none">
        <defs>
          <radialGradient id="s01Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s01RingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#888888" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Central Ambient Glow */}
        <circle cx="220" cy="200" r="160" fill="url(#s01Glow)" />

        {/* Outer Orbit Ring */}
        <circle
          cx="220"
          cy="200"
          r="135"
          stroke="url(#s01RingGrad)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
          transform={`rotate(${rot} 220 200)`}
        />

        {/* Inner Solid Ring */}
        <circle
          cx="220"
          cy="200"
          r="95"
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />

        {/* Orbiting Alignment Markers */}
        <g transform={`rotate(${-rot * 1.5} 220 200)`}>
          <circle cx="220" cy="65" r="4" fill="#FFFFFF" opacity={pulse} />
          <circle cx="220" cy="335" r="4" fill="#FFFFFF" opacity={pulse} />
          <circle cx="85" cy="200" r="3" fill="#9E9E9E" />
          <circle cx="355" cy="200" r="3" fill="#9E9E9E" />
        </g>

        {/* Central Geometric Doubler Monogram / 2x Multiplier */}
        <g transform="translate(180, 160)">
          <rect
            x="0"
            y="0"
            width="80"
            height="80"
            rx="12"
            fill="#121212"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.3"
          />
          <text
            x="40"
            y="52"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="34"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            letterSpacing="-1px"
          >
            2×
          </text>
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 02 HERO: The Waiting Game (Hourglass + Newsprint)
// Brushed-brass laboratory hourglass with trickling quartz sand + folded
// broadsheet financial newspaper with stock table columns + coffee mug.
// =============================================================================
export const Scene02Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hourglass drop-in from Y-40px over 14 frames
  const dropSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200, mass: 0.8 },
  });
  const dropY = interpolate(dropSpring, [0, 1], [-35, 0]);
  const shadowOpacity = interpolate(dropSpring, [0, 1], [0.1, 0.45]);

  // Trickling sand animation
  const sandStreamY = (frame % 16) * 5;
  const topSandDepletion = Math.min(22, frame * 0.06);
  const bottomSandAccum = Math.min(26, frame * 0.08);

  // Parallax camera track
  const trackX = frame * 0.25;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateX(${trackX}px)`,
      }}
    >
      <svg width="680" height="420" viewBox="0 0 680 420" fill="none">
        <defs>
          <filter id="fgBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="bgBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <linearGradient id="brassPlate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C8A050" />
            <stop offset="35%" stopColor="#EED98A" />
            <stop offset="70%" stopColor="#AF8432" />
            <stop offset="100%" stopColor="#D8B868" />
          </linearGradient>
          <linearGradient id="glassReflection" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="tableContactShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* BACKGROUND: Defocused Ceramic Coffee Mug (Far Right) */}
        <g filter="url(#bgBlur)" opacity="0.45" transform="translate(520, 90)">
          <rect x="0" y="20" width="75" height="100" rx="14" fill="#242424" />
          <path
            d="M 75 40 C 95 40, 95 80, 75 80"
            stroke="#242424"
            strokeWidth="10"
            fill="none"
          />
        </g>

        {/* FOREGROUND: Folded Broadsheet Newspaper with stock tables (Far Left, blurred) */}
        <g filter="url(#fgBlur)" opacity="0.65" transform="translate(40, 240) rotate(-12)">
          <rect x="0" y="0" width="160" height="120" rx="4" fill="#E8E4DA" stroke="#C2BDB0" strokeWidth="2" />
          {/* Newspaper Masthead */}
          <rect x="12" y="14" width="136" height="8" fill="#1A1A1A" />
          {/* Stock Table Columns */}
          <line x1="12" y1="32" x2="148" y2="32" stroke="#666666" strokeWidth="1.5" />
          <line x1="12" y1="42" x2="148" y2="42" stroke="#999999" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="12" y1="52" x2="148" y2="52" stroke="#999999" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="12" y1="62" x2="148" y2="62" stroke="#999999" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="12" y1="72" x2="148" y2="72" stroke="#999999" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="12" y1="82" x2="148" y2="82" stroke="#999999" strokeWidth="1" strokeDasharray="3 2" />
          <text x="14" y="105" fill="#1A1A1A" fontSize="11" fontFamily="sans-serif" fontWeight="700">
            FINANCIAL DAILY
          </text>
        </g>

        {/* MIDGROUND: Hero Brushed-Brass Hourglass (Sharp, Centered Right) */}
        <g transform={`translate(360, ${110 + dropY})`}>
          {/* Contact Shadow onto tabletop */}
          <ellipse
            cx="75"
            cy="275"
            rx="85"
            ry="22"
            fill="url(#tableContactShadow)"
            opacity={shadowOpacity}
          />

          {/* Bottom Brass Plate */}
          <rect x="10" y="245" width="130" height="16" rx="6" fill="url(#brassPlate)" stroke="#8C661E" strokeWidth="1.5" />
          <rect x="25" y="240" width="100" height="6" rx="2" fill="url(#brassPlate)" />

          {/* Three Turned Brass Pillars */}
          <line x1="22" y1="30" x2="22" y2="245" stroke="url(#brassPlate)" strokeWidth="6" strokeLinecap="round" />
          <line x1="75" y1="30" x2="75" y2="245" stroke="url(#brassPlate)" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <line x1="128" y1="30" x2="128" y2="245" stroke="url(#brassPlate)" strokeWidth="6" strokeLinecap="round" />

          {/* Clear Blown Borosilicate Glass Bulb */}
          <path
            d="M 35 34 C 35 110, 70 125, 70 138 C 70 150, 35 165, 35 241 L 115 241 C 115 165, 80 150, 80 138 C 80 125, 115 110, 115 34 Z"
            fill="url(#glassReflection)"
            stroke="#B5D7E8"
            strokeWidth="2.5"
          />

          {/* Fine White Quartz Sand - Top Bulb */}
          <path
            d={`M 40 ${46 + topSandDepletion} C 40 100, 70 125, 75 136 C 80 125, 110 100, 110 ${46 + topSandDepletion} Z`}
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1"
          />

          {/* Active Trickling Sand Stream */}
          <line
            x1="75"
            y1="136"
            x2="75"
            y2="215"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            strokeDashoffset={-sandStreamY}
          />

          {/* Fine White Quartz Sand - Bottom Bulb Mound */}
          <path
            d={`M 42 238 C 48 238, 62 ${230 - bottomSandAccum}, 75 ${220 - bottomSandAccum} C 88 ${230 - bottomSandAccum}, 102 238, 108 238 Z`}
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1"
          />

          {/* Top Brass Plate */}
          <rect x="25" y="24" width="100" height="6" rx="2" fill="url(#brassPlate)" />
          <rect x="10" y="10" width="130" height="16" rx="6" fill="url(#brassPlate)" stroke="#8C661E" strokeWidth="1.5" />

          {/* Brass Highlights & Screws */}
          <circle cx="22" cy="18" r="3" fill="#FFEAA7" />
          <circle cx="128" cy="18" r="3" fill="#FFEAA7" />
          <circle cx="22" cy="253" r="3" fill="#FFEAA7" />
          <circle cx="128" cy="253" r="3" fill="#FFEAA7" />
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 03 HERO: The Day-One Multiplier (Jewel-Tone Emerald Radiance)
// Saturated Emerald Canvas with luminous concentric growth geometry,
// 100% guarantee seal emblem, and radiant particle rays.
// =============================================================================
export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = 1.0 + Math.sin((frame / 20) * Math.PI) * 0.04;
  const rot = frame * 0.4;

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
      <svg width="460" height="420" viewBox="0 0 460 420" fill="none">
        <defs>
          <radialGradient id="emeraldHeroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#059669" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Emerald Energy Field */}
        <circle cx="230" cy="210" r="180" fill="url(#emeraldHeroGlow)" />

        {/* Rotating Geometric Crest */}
        <g transform={`rotate(${rot} 230 210)`}>
          <polygon
            points="230,70 340,140 340,280 230,350 120,280 120,140"
            stroke="#C8E6D7"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            fill="none"
            opacity="0.45"
          />
        </g>

        {/* Counter-rotating Ring */}
        <g transform={`rotate(${-rot * 0.7} 230 210)`}>
          <circle
            cx="230"
            cy="210"
            r="115"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeDasharray="12 8"
            opacity="0.5"
          />
        </g>

        {/* Central Luminous Guaranteed Seal Badge */}
        <g transform={`scale(${pulse}) translate(${230 * (1 - pulse)}, ${210 * (1 - pulse)})`}>
          <circle
            cx="230"
            cy="210"
            r="82"
            fill="#064E3B"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.45))" }}
          />
          <circle
            cx="230"
            cy="210"
            r="72"
            stroke="#C8E6D7"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.7"
          />
          {/* Checkmark + Day 1 Star */}
          <path
            d="M 205 210 L 222 227 L 260 188"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="230"
            y="256"
            textAnchor="middle"
            fill="#C8E6D7"
            fontSize="14"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            letterSpacing="2px"
          >
            GUARANTEED
          </text>
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 04 HERO: Naming the Mechanism (Employer 401(k) Match)
// Electric Cyan schematic blueprint brackets expanding outward horizontally,
// framing the institutional mechanism spotlight.
// =============================================================================
export const Scene04Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Expanding bracket animation starting at frame 10
  const expandSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.8 },
  });
  const spreadX = interpolate(expandSpring, [0, 1], [40, 160]);
  const glowOpacity = interpolate(expandSpring, [0, 1], [0.3, 0.85]);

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
      <svg width="600" height="400" viewBox="0 0 600 400" fill="none">
        <defs>
          <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Central Emissive Pulse */}
        <circle cx="300" cy="200" r="140" fill="rgba(0, 229, 255, 0.08)" />

        {/* Institutional Building / Mechanism Schematic Silhouette */}
        <g transform="translate(230, 110)" opacity="0.85">
          {/* Classical Pediment Header */}
          <polygon points="70,20 10,50 130,50" fill="#141414" stroke="#00E5FF" strokeWidth="2" />
          {/* Fluted Pillars */}
          <rect x="22" y="55" width="14" height="75" rx="2" fill="#1A1A1A" stroke="#00E5FF" strokeWidth="1.5" />
          <rect x="48" y="55" width="14" height="75" rx="2" fill="#1A1A1A" stroke="#00E5FF" strokeWidth="1.5" />
          <rect x="78" y="55" width="14" height="75" rx="2" fill="#1A1A1A" stroke="#00E5FF" strokeWidth="1.5" />
          <rect x="104" y="55" width="14" height="75" rx="2" fill="#1A1A1A" stroke="#00E5FF" strokeWidth="1.5" />
          {/* Base */}
          <rect x="5" y="132" width="130" height="14" rx="3" fill="#141414" stroke="#00E5FF" strokeWidth="2" />
          {/* Central 401(k) Badge */}
          <circle cx="70" cy="92" r="16" fill="#00E5FF" opacity="0.2" />
          <text x="70" y="97" textAnchor="middle" fill="#00E5FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="800">
            401k
          </text>
        </g>

        {/* Expanding Hairline Corner Brackets in Electric Cyan (#00E5FF) */}
        <g filter="url(#cyanGlow)" opacity={glowOpacity}>
          {/* Left Bracket */}
          <path
            d={`M ${300 - spreadX} 140 L ${280 - spreadX} 140 L ${280 - spreadX} 260 L ${300 - spreadX} 260`}
            stroke="#00E5FF"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right Bracket */}
          <path
            d={`M ${300 + spreadX} 140 L ${320 + spreadX} 140 L ${320 + spreadX} 260 L ${300 + spreadX} 260`}
            stroke="#00E5FF"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Alignment Crosshairs */}
          <line x1={270 - spreadX} y1="200" x2={260 - spreadX} y2="200" stroke="#00E5FF" strokeWidth="1.5" />
          <line x1={330 + spreadX} y1="200" x2={340 + spreadX} y2="200" stroke="#00E5FF" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};
