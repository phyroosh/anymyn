import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dialRotation = interpolate(frame, [0, 312], [0, 180]);
  const scale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.8 },
  });

  // Negation crosses appear during Beat 1B (after frame 171)
  const negationOpacity = interpolate(frame, [171, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
        transform: `scale(${interpolate(scale, [0, 1], [0.92, 1.0])})`,
      }}
    >
      <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
        <defs>
          <radialGradient id="s01_vault_bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2A2A35" />
            <stop offset="70%" stopColor="#14141A" />
            <stop offset="100%" stopColor="#0A0A0E" />
          </radialGradient>
          <linearGradient id="s01_rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="s01_gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>

        {/* Outer Vault Door Rim */}
        <circle
          cx="210"
          cy="210"
          r="185"
          fill="url(#s01_vault_bg)"
          stroke="url(#s01_rim)"
          strokeWidth="10"
        />

        {/* 12 Vault Locking Bolts */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 360) / 12;
          const rad = (angle * Math.PI) / 180;
          const bx = 210 + Math.cos(rad) * 165;
          const by = 210 + Math.sin(rad) * 165;
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r="7"
              fill="#CBD5E1"
              stroke="#334155"
              strokeWidth="2"
            />
          );
        })}

        {/* Inner Combination Dial Ring */}
        <circle
          cx="210"
          cy="210"
          r="120"
          fill="#1E293B"
          stroke="#64748B"
          strokeWidth="6"
        />

        {/* Rotating Dial Marks & Spokes */}
        <g transform={`rotate(${dialRotation} 210 210)`}>
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 360) / 24;
            const isMajor = i % 4 === 0;
            const r1 = isMajor ? 98 : 106;
            const r2 = 116;
            const rad = (angle * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={210 + Math.cos(rad) * r1}
                y1={210 + Math.sin(rad) * r1}
                x2={210 + Math.cos(rad) * r2}
                y2={210 + Math.sin(rad) * r2}
                stroke={isMajor ? "#F8FAFC" : "#94A3B8"}
                strokeWidth={isMajor ? "3" : "1.5"}
              />
            );
          })}
          {/* Central Tri-Spoke Turn Handle */}
          {[0, 120, 240].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <line
                key={i}
                x1="210"
                y1="210"
                x2={210 + Math.cos(rad) * 75}
                y2={210 + Math.sin(rad) * 75}
                stroke="url(#s01_rim)"
                strokeWidth="12"
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Center Golden Dial Knob */}
        <circle
          cx="210"
          cy="210"
          r="38"
          fill="url(#s01_gold)"
          stroke="#FEF08A"
          strokeWidth="3"
        />
        <circle cx="210" cy="210" r="16" fill="#713F12" />

        {/* Struck-through Badges for Beat 1B */}
        <g opacity={negationOpacity}>
          {/* Stocks Negated Badge */}
          <rect
            x="35"
            y="70"
            width="120"
            height="38"
            rx="8"
            fill="#0F172A"
            stroke="#EF4444"
            strokeWidth="2"
          />
          <text
            x="95"
            y="94"
            fill="#EF4444"
            fontSize="15"
            fontWeight="700"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            STOCKS ✕
          </text>

          {/* Real Estate Negated Badge */}
          <rect
            x="265"
            y="70"
            width="130"
            height="38"
            rx="8"
            fill="#0F172A"
            stroke="#EF4444"
            strokeWidth="2"
          />
          <text
            x="330"
            y="94"
            fill="#EF4444"
            fontSize="14"
            fontWeight="700"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            REAL ESTATE ✕
          </text>
        </g>
      </svg>
    </div>
  );
};

export const Scene02Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const translateY = interpolate(entrance, [0, 1], [-40, 0]);
  const opacity = interpolate(entrance, [0, 1], [0.4, 1]);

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
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <svg width="500" height="380" viewBox="0 0 500 380" fill="none">
        <defs>
          <filter id="s02_shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow
              dx="0"
              dy="18"
              stdDeviation="16"
              floodColor="#000000"
              floodOpacity="0.22"
            />
          </filter>
          <linearGradient id="s02_card_metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262626" />
            <stop offset="50%" stopColor="#141414" />
            <stop offset="100%" stopColor="#080808" />
          </linearGradient>
          <linearGradient id="s02_chip_gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="s02_envelope" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8C3A5" />
            <stop offset="100%" stopColor="#BFA588" />
          </linearGradient>
        </defs>

        {/* Background Defocused Kraft Billing Envelope (Top Right) */}
        <g opacity="0.45" filter="blur(4px)" transform="rotate(12 390 120)">
          <rect
            x="300"
            y="60"
            width="170"
            height="110"
            rx="6"
            fill="url(#s02_envelope)"
            stroke="#8C7051"
            strokeWidth="1.5"
          />
          <path d="M 300 60 L 385 115 L 470 60" stroke="#8C7051" strokeWidth="2" fill="none" />
        </g>

        {/* Foreground Defocused Brass Scissors (Lower Left) */}
        <g opacity="0.4" filter="blur(5px)" transform="rotate(-25 90 320)">
          <path d="M 40 280 L 140 330" stroke="#B45309" strokeWidth="14" strokeLinecap="round" />
          <path d="M 50 340 L 140 300" stroke="#D97706" strokeWidth="14" strokeLinecap="round" />
          <circle cx="40" cy="275" r="22" stroke="#B45309" strokeWidth="7" fill="none" />
          <circle cx="50" cy="345" r="22" stroke="#D97706" strokeWidth="7" fill="none" />
        </g>

        {/* Hero Prop: Matte Obsidian Titanium Credit Card (Angled 12°) */}
        <g
          transform="rotate(-8 250 190)"
          filter="url(#s02_shadow)"
        >
          {/* Card Body */}
          <rect
            x="90"
            y="95"
            width="320"
            height="195"
            rx="16"
            fill="url(#s02_card_metal)"
            stroke="#404040"
            strokeWidth="2"
          />

          {/* Debossed Glossy Diagonal Accent Band */}
          <path
            d="M 90 170 L 250 95 L 290 95 L 90 190 Z"
            fill="rgba(255,255,255,0.06)"
          />

          {/* EMV Smart Chip */}
          <rect
            x="130"
            y="135"
            width="46"
            height="36"
            rx="6"
            fill="url(#s02_chip_gold)"
            stroke="#F59E0B"
            strokeWidth="1.5"
          />
          <line x1="145" y1="135" x2="145" y2="171" stroke="#92400E" strokeWidth="1.2" />
          <line x1="161" y1="135" x2="161" y2="171" stroke="#92400E" strokeWidth="1.2" />
          <line x1="130" y1="153" x2="176" y2="153" stroke="#92400E" strokeWidth="1.2" />

          {/* Contactless Waves */}
          <path
            d="M 195 142 A 8 8 0 0 1 195 162"
            stroke="#737373"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 202 136 A 14 14 0 0 1 202 168"
            stroke="#737373"
            strokeWidth="2"
            fill="none"
          />

          {/* Debossed Cardholder Details & 16-Digit Emboss Dots */}
          <circle cx="132" cy="210" r="3.5" fill="#A3A3A3" />
          <circle cx="142" cy="210" r="3.5" fill="#A3A3A3" />
          <circle cx="152" cy="210" r="3.5" fill="#A3A3A3" />
          <circle cx="162" cy="210" r="3.5" fill="#A3A3A3" />

          <circle cx="182" cy="210" r="3.5" fill="#A3A3A3" />
          <circle cx="192" cy="210" r="3.5" fill="#A3A3A3" />
          <circle cx="202" cy="210" r="3.5" fill="#A3A3A3" />
          <circle cx="212" cy="210" r="3.5" fill="#A3A3A3" />

          <text
            x="130"
            y="255"
            fill="#D4D4D4"
            fontSize="14"
            fontFamily="monospace"
            letterSpacing="2"
            fontWeight="600"
          >
            TITANIUM CARD
          </text>

          {/* Platinum / Visa Dual Logo Circles */}
          <circle cx="355" cy="250" r="14" fill="#EF4444" fillOpacity="0.85" />
          <circle cx="372" cy="250" r="14" fill="#F59E0B" fillOpacity="0.85" />
        </g>
      </svg>
    </div>
  );
};

export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProgress = interpolate(frame, [0, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.6 },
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
      }}
    >
      <svg width="480" height="380" viewBox="0 0 480 380" fill="none">
        <defs>
          <linearGradient id="s03_line_grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A7F3D0" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="s03_fill_grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="100%" stopColor="rgba(8,91,58,0)" />
          </linearGradient>
        </defs>

        {/* Faint Background Coordinate Grid Hairlines */}
        <line x1="40" y1="80" x2="440" y2="80" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="40" y1="150" x2="440" y2="150" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="40" y1="220" x2="440" y2="220" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="40" y1="290" x2="440" y2="290" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

        {/* Animated Drawing Path: S&P 500 Bull Market Stepped Trajectory */}
        <path
          d="M 50 280 L 120 250 L 180 260 L 250 190 L 310 205 L 390 110 L 430 90"
          stroke="url(#s03_line_grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="600"
          strokeDashoffset={interpolate(drawProgress, [0, 1], [600, 0])}
        />

        {/* Fill under chart */}
        <path
          d="M 50 280 L 120 250 L 180 260 L 250 190 L 310 205 L 390 110 L 430 90 L 430 290 L 50 290 Z"
          fill="url(#s03_fill_grad)"
          opacity={drawProgress}
        />

        {/* Data Points */}
        {drawProgress > 0.25 && <circle cx="120" cy="250" r="5" fill="#FFFFFF" />}
        {drawProgress > 0.45 && <circle cx="180" cy="260" r="5" fill="#FFFFFF" />}
        {drawProgress > 0.65 && <circle cx="250" cy="190" r="6" fill="#A7F3D0" />}
        {drawProgress > 0.85 && <circle cx="310" cy="205" r="6" fill="#A7F3D0" />}
        {drawProgress > 0.95 && (
          <circle
            cx="430"
            cy="90"
            r="8"
            fill="#FFFFFF"
            stroke="#22A06B"
            strokeWidth="3"
          />
        )}

        {/* S&P 500 / +10% Gain Floating Badge */}
        <g
          transform={`scale(${badgeSpring}) translate(290, 45)`}
          style={{ transformOrigin: "340px 65px" }}
        >
          <rect
            x="0"
            y="0"
            width="135"
            height="46"
            rx="12"
            fill="#FFFFFF"
            stroke="#10B981"
            strokeWidth="2"
          />
          <text
            x="67"
            y="29"
            fill="#065F46"
            fontSize="18"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            S&P 500 +10%
          </text>
        </g>
      </svg>
    </div>
  );
};

export const Scene04Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Crimson pulse on frame >= 169 ("24%" vocal onset)
  const isBleedOnset = frame >= 169;
  const pulseScale = isBleedOnset
    ? 1 + Math.sin(((frame - 169) / 8) * Math.PI) * 0.04
    : 1.0;

  const springIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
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
        transform: `scale(${interpolate(springIn, [0, 1], [0.94, 1.0]) * pulseScale})`,
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <radialGradient id="s04_crimson_glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s04_card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1E24" />
            <stop offset="100%" stopColor="#0F0F14" />
          </linearGradient>
        </defs>

        {/* Ambient Crimson Bleed Glow */}
        {isBleedOnset && (
          <circle cx="240" cy="200" r="180" fill="url(#s04_crimson_glow)" />
        )}

        {/* Heavy Fractured Credit Card with Crimson Border */}
        <rect
          x="75"
          y="85"
          width="330"
          height="200"
          rx="18"
          fill="url(#s04_card)"
          stroke={isBleedOnset ? "#DC2626" : "#4B5563"}
          strokeWidth="3.5"
        />

        {/* Lightning / Fracture Crack through card */}
        <path
          d="M 210 85 L 240 145 L 225 185 L 265 240 L 250 285"
          stroke={isBleedOnset ? "#FCA5A5" : "#6B7280"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* APR Warning Gauge / Badge */}
        <g transform="translate(145, 120)">
          <rect
            x="0"
            y="0"
            width="190"
            height="110"
            rx="16"
            fill="#7F1D1D"
            stroke="#EF4444"
            strokeWidth="3"
          />
          <text
            x="95"
            y="32"
            fill="#FECACA"
            fontSize="16"
            fontWeight="700"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            ANNUAL INTEREST
          </text>
          <text
            x="95"
            y="85"
            fill="#FFFFFF"
            fontSize="54"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="sans-serif"
            letterSpacing="2"
          >
            24%
          </text>
        </g>

        {/* Leaking Red Bleed Drop Icons */}
        {isBleedOnset && (
          <g>
            <path
              d="M 235 295 C 235 295 245 315 245 325 A 10 10 0 1 1 225 325 C 225 315 235 295 235 295 Z"
              fill="#EF4444"
            />
            <path
              d="M 270 310 C 270 310 278 326 278 334 A 8 8 0 1 1 262 334 C 262 326 270 310 270 310 Z"
              fill="#DC2626"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
