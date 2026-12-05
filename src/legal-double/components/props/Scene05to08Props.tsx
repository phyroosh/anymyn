import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// =============================================================================
// SCENE 05 HERO: Your Monthly Stake (Slate Valet Tray & $250 Stack)
// Honed charcoal slate valet tray with crisp paper-banded $250 currency strap
// dropping onto the left half, leaving right half open for the employer match.
// =============================================================================
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Drop animation for the $250 stack at frame 150 (offset corresponding to f1512 in global)
  // Scene 05 starts at global 1246, so local frame = 1512 - 1246 = 266
  const dropSpring = spring({
    frame: Math.max(0, frame - 120), // Starts settling in nicely during "you put in $250"
    fps,
    config: { damping: 20, stiffness: 220, mass: 0.8 },
  });
  const dropY = interpolate(dropSpring, [0, 1], [-80, 0]);
  const strapShadow = interpolate(dropSpring, [0, 1], [0.0, 0.55]);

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
      <svg width="680" height="420" viewBox="0 0 680 420" fill="none">
        <defs>
          <filter id="walletBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="rulerBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <linearGradient id="slateTrayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3A3A3A" />
            <stop offset="50%" stopColor="#2B2B2B" />
            <stop offset="100%" stopColor="#1E1E1E" />
          </linearGradient>
          <linearGradient id="moneyGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#85BB65" />
            <stop offset="100%" stopColor="#5E9441" />
          </linearGradient>
          <radialGradient id="slateContactShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* BACKGROUND: Defocused Stainless Steel Architectural Ruler (Upper Right) */}
        <g filter="url(#rulerBlur)" opacity="0.4" transform="translate(480, 60) rotate(35)">
          <rect x="0" y="0" width="220" height="32" rx="3" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1" />
          {/* Tick marks */}
          {Array.from({ length: 22 }).map((_, i) => (
            <line
              key={i}
              x1={10 + i * 9.5}
              y1="0"
              x2={10 + i * 9.5}
              y2={i % 5 === 0 ? "14" : "7"}
              stroke="#4B5563"
              strokeWidth="1.5"
            />
          ))}
        </g>

        {/* FOREGROUND: Defocused Matte Black Leather Wallet Edge (Bottom Left) */}
        <g filter="url(#walletBlur)" opacity="0.55" transform="translate(20, 260) rotate(-18)">
          <rect x="0" y="0" width="180" height="130" rx="16" fill="#18181B" stroke="#27272A" strokeWidth="2" />
          <path d="M 0 65 L 180 65" stroke="#27272A" strokeWidth="3" strokeDasharray="6 4" />
        </g>

        {/* MIDGROUND: Honed Charcoal Slate Valet Tray */}
        <g transform="translate(160, 120)">
          {/* Shadow on Light Studio Cyc */}
          <ellipse cx="180" cy="225" rx="210" ry="32" fill="url(#slateContactShadow)" />

          {/* Slate Tray Body with Chamfered Rim */}
          <rect x="0" y="30" width="360" height="180" rx="14" fill="url(#slateTrayGrad)" stroke="#4A4A4A" strokeWidth="2" />
          <rect x="12" y="42" width="336" height="156" rx="8" fill="#202020" stroke="#181818" strokeWidth="1.5" />

          {/* Right side empty placeholder marker (Foreshadowing the $250 Match!) */}
          <rect
            x="185"
            y="65"
            width="145"
            height="110"
            rx="6"
            fill="none"
            stroke="#22A06B"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.45"
          />
          <text
            x="257"
            y="126"
            textAnchor="middle"
            fill="#22A06B"
            fontSize="14"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            opacity="0.6"
          >
            + MATCH (5%)
          </text>

          {/* Hero $250 Currency Stack Dropping into Left Half */}
          <g transform={`translate(28, ${65 + dropY})`}>
            {/* Contact shadow on slate */}
            <ellipse cx="72" cy="115" rx="68" ry="14" fill="#000000" opacity={strapShadow} />

            {/* Bill Stack Layers */}
            <rect x="4" y="8" width="136" height="96" rx="6" fill="#4D7C3B" />
            <rect x="2" y="4" width="140" height="96" rx="6" fill="#588B42" />
            <rect x="0" y="0" width="144" height="96" rx="6" fill="url(#moneyGreen)" stroke="#386624" strokeWidth="1" />

            {/* Banknote Border Pattern */}
            <rect x="6" y="6" width="132" height="84" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="4 2" />

            {/* Currency Strap (Cream Kraft Paper Band) */}
            <rect x="48" y="-1" width="48" height="98" fill="#FDF6E2" stroke="#D3C7A2" strokeWidth="1" />
            <text
              x="72"
              y="54"
              textAnchor="middle"
              fill="#191919"
              fontSize="16"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
            >
              $250
            </text>
            <text
              x="72"
              y="70"
              textAnchor="middle"
              fill="#7A6F54"
              fontSize="9"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              letterSpacing="1px"
            >
              MONTHLY
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 06 HERO: The Automatic Mirror (Twin Monolithic Ledger Blocks)
// Left block (Your $250, white specular rim) + Right block (+ $250 Match)
// dropping from above frame and locking flush beside it with a 12px gap.
// =============================================================================
export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Left block settles immediately
  const leftSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200, mass: 0.8 },
  });
  const leftDropY = interpolate(leftSpring, [0, 1], [-20, 0]);

  // Right emerald block drops at frame 60 (offset corresponding to "employer drops")
  const dropSpring = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 22, stiffness: 240, mass: 0.8 },
  });
  const rightDropY = interpolate(dropSpring, [0, 1], [-220, 0]);
  const rightShadow = interpolate(dropSpring, [0, 1], [0.0, 0.7]);
  const emeraldGlow = interpolate(dropSpring, [0.8, 1], [0.0, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      <svg width="640" height="420" viewBox="0 0 640 420" fill="none">
        <defs>
          <filter id="emeraldGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="obsidianGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2A2A2A" />
            <stop offset="40%" stopColor="#181818" />
            <stop offset="100%" stopColor="#0E0E0E" />
          </linearGradient>
          <linearGradient id="emeraldRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        {/* Ambient Dark Floor Reflection */}
        <ellipse cx="320" cy="340" rx="260" ry="24" fill="rgba(255,255,255,0.03)" />

        {/* ================= LEFT BLOCK: YOUR $250 ================= */}
        <g transform={`translate(130, ${150 + leftDropY})`}>
          {/* Shadow */}
          <ellipse cx="85" cy="180" rx="85" ry="18" fill="#000000" opacity="0.75" />

          {/* Monolith Slab */}
          <rect
            x="0"
            y="0"
            width="170"
            height="170"
            rx="12"
            fill="url(#obsidianGrad)"
            stroke="#3F3F46"
            strokeWidth="1.5"
          />

          {/* Top Specular Rim */}
          <line x1="8" y1="2" x2="162" y2="2" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />

          {/* Label & Amount */}
          <text x="85" y="70" textAnchor="middle" fill="#9CA3AF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1px">
            YOUR STAKE
          </text>
          <text x="85" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontFamily="Inter, sans-serif" fontWeight="900">
            $250
          </text>
          <circle cx="85" cy="142" r="4" fill="#9CA3AF" />
        </g>

        {/* ================= RIGHT BLOCK: +$250 MATCH ================= */}
        <g transform={`translate(340, ${150 + rightDropY})`}>
          {/* Shadow */}
          <ellipse cx="85" cy="180" rx="85" ry="18" fill="#000000" opacity={rightShadow} />

          {/* Emerald Underglow */}
          <circle
            cx="85"
            cy="150"
            r="100"
            fill="rgba(34, 160, 107, 0.22)"
            opacity={emeraldGlow}
          />

          {/* Monolith Slab */}
          <rect
            x="0"
            y="0"
            width="170"
            height="170"
            rx="12"
            fill="url(#obsidianGrad)"
            stroke={emeraldGlow > 0.5 ? "url(#emeraldRim)" : "#3F3F46"}
            strokeWidth="2.5"
            filter={emeraldGlow > 0.5 ? "url(#emeraldGlowFilter)" : "none"}
          />

          {/* Top Specular Emerald Rim */}
          <line x1="8" y1="2" x2="162" y2="2" stroke="#34D399" strokeWidth="3" strokeLinecap="round" opacity={emeraldGlow} />

          {/* Label & Amount */}
          <text x="85" y="70" textAnchor="middle" fill="#34D399" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1px">
            MATCH (100%)
          </text>
          <text x="85" y="115" textAnchor="middle" fill="#22A06B" fontSize="36" fontFamily="Inter, sans-serif" fontWeight="900">
            +$250
          </text>
          <circle cx="85" cy="142" r="4" fill="#34D399" opacity={emeraldGlow} />
        </g>

        {/* Perfect Architectural Gap (12px) Alignment Indicator */}
        <line x1="318" y1="170" x2="318" y2="300" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 07 HERO: The Instant Double ($250 into $500 Payoff Peak)
// Emerald Jewel-Tone canvas with energetic 2x multiplication burst,
// dual banknote icons fusing into a bold doubled wealth emblem.
// =============================================================================
export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = 1.0 + Math.sin((frame / 16) * Math.PI) * 0.05;
  const rayRot = frame * 0.8;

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
          <radialGradient id="s07Bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#34D399" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Bloom */}
        <circle cx="240" cy="210" r="170" fill="url(#s07Bloom)" />

        {/* Radiating Energy Rays */}
        <g transform={`rotate(${rayRot} 240 210)`} opacity="0.4">
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="240"
              y1="90"
              x2="240"
              y2="60"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${i * 30} 240 210)`}
            />
          ))}
        </g>

        {/* Fusing Monoliths: Left $250 + Right $250 */}
        <g transform={`scale(${pulse}) translate(${240 * (1 - pulse)}, ${210 * (1 - pulse)})`}>
          {/* Master 2x Pill Emblem */}
          <rect
            x="140"
            y="140"
            width="200"
            height="140"
            rx="18"
            fill="#053D26"
            stroke="#FFFFFF"
            strokeWidth="3"
            style={{ filter: "drop-shadow(0 14px 30px rgba(0,0,0,0.5))" }}
          />

          {/* Badge Interior */}
          <rect x="152" y="152" width="176" height="116" rx="10" fill="none" stroke="#C8E6D7" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.8" />

          <text
            x="240"
            y="205"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="44"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            letterSpacing="-1px"
          >
            2× RETURN
          </text>

          <text
            x="240"
            y="242"
            textAnchor="middle"
            fill="#C8E6D7"
            fontSize="15"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            letterSpacing="2px"
          >
            DAY ONE
          </text>
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 08 HERO: The Illusion of Saving (Tension)
// Stark minimal dark void composition with clinical Crimson Red warning
// icon and harsh geometric bracket framing the financial error.
// =============================================================================
export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = 1.0 + Math.sin((frame / 14) * Math.PI) * 0.04;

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
      <svg width="440" height="400" viewBox="0 0 440 400" fill="none">
        <defs>
          <radialGradient id="crimsonHeroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#7F1D1D" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Crimson Halo */}
        <circle cx="220" cy="200" r="160" fill="url(#crimsonHeroGlow)" />

        {/* Stark Geometric Octagon Frame */}
        <polygon
          points="160,80 280,80 340,140 340,260 280,320 160,320 100,260 100,140"
          stroke="#D32F2F"
          strokeWidth="2"
          fill="#120A0A"
          strokeOpacity="0.6"
        />

        {/* Pulsing Warning Triangle Emblem */}
        <g transform={`scale(${pulse}) translate(${220 * (1 - pulse)}, ${200 * (1 - pulse)})`}>
          <path
            d="M 220 120 L 290 240 L 150 240 Z"
            fill="#D32F2F"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            style={{ filter: "drop-shadow(0 8px 24px rgba(211,47,47,0.5))" }}
          />
          {/* Exclamation Point */}
          <line x1="220" y1="155" x2="220" y2="195" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <circle cx="220" cy="218" r="3.5" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
};
