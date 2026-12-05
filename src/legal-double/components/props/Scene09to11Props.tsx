import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// =============================================================================
// SCENE 09 HERO: Cash on the Boss's Desk ($3,000 Left Behind)
// Oiled American walnut executive desk corner with thick banded $3,000
// currency brick dropping onto the hardwood, brushed-brass nameplate,
// and foreground lacquered fountain pen.
// =============================================================================
export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cash brick drops onto desk at frame 46 (global f2451 - f2405)
  const dropSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 20, stiffness: 220, mass: 0.8 },
  });
  const brickDropY = interpolate(dropSpring, [0, 1], [-70, 0]);
  const brickShadow = interpolate(dropSpring, [0, 1], [0.1, 0.65]);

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
          <filter id="penBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="lampBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <linearGradient id="walnutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A2F1D" />
            <stop offset="35%" stopColor="#3D2413" />
            <stop offset="70%" stopColor="#2E1B0E" />
            <stop offset="100%" stopColor="#1C1008" />
          </linearGradient>
          <linearGradient id="brassNameplate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A050" />
            <stop offset="45%" stopColor="#EED98A" />
            <stop offset="100%" stopColor="#9E7628" />
          </linearGradient>
          <linearGradient id="brickGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6C9E4E" />
            <stop offset="100%" stopColor="#436F2C" />
          </linearGradient>
        </defs>

        {/* BACKGROUND: Defocused Desk Lamp Stem (Upper Right) */}
        <g filter="url(#lampBlur)" opacity="0.35" transform="translate(560, 40)">
          <path d="M 20 180 L 20 80 Q 20 20 70 20 L 100 20" stroke="#CBD5E1" strokeWidth="8" fill="none" />
          <polygon points="90,10 130,20 90,30" fill="#94A3B8" />
        </g>

        {/* MIDGROUND: Heavy Oiled American Walnut Desk Corner */}
        <g transform="translate(180, 100)">
          {/* Walnut Top Chamfer Surface */}
          <polygon
            points="0,120 180,40 440,80 340,250 80,240"
            fill="url(#walnutGrad)"
            stroke="#1C1008"
            strokeWidth="2"
            style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }}
          />

          {/* Walnut Edge Bevel */}
          <polygon points="80,240 340,250 340,268 80,258" fill="#1A0E06" />

          {/* Wood Grain Lines */}
          <path d="M 40 110 Q 180 50 400 84" stroke="#5C3B24" strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M 60 140 Q 200 70 380 120" stroke="#5C3B24" strokeWidth="1.2" fill="none" opacity="0.5" />
          <path d="M 80 170 Q 220 100 360 160" stroke="#5C3B24" strokeWidth="1.2" fill="none" opacity="0.4" />

          {/* Brushed Brass Executive Nameplate */}
          <g transform="translate(240, 75) rotate(-10)">
            <polygon points="0,0 70,0 80,24 10,24" fill="url(#brassNameplate)" stroke="#7A5A18" strokeWidth="1" />
            <line x1="14" y1="12" x2="66" y2="12" stroke="#4A3408" strokeWidth="2" strokeDasharray="3 2" />
          </g>

          {/* Hero $3,000 Currency Brick Dropping onto Desk */}
          <g transform={`translate(130, ${110 + brickDropY})`}>
            {/* Contact Shadow onto Walnut */}
            <ellipse cx="65" cy="85" rx="75" ry="18" fill="#000000" opacity={brickShadow} />

            {/* Triple Thickness Bill Stack */}
            <rect x="0" y="24" width="130" height="60" rx="4" fill="#365824" />
            <rect x="0" y="12" width="130" height="60" rx="4" fill="#4B7733" />
            <rect x="0" y="0" width="130" height="60" rx="4" fill="url(#brickGreen)" stroke="#264117" strokeWidth="1" />

            {/* Banknote Inset Pattern */}
            <rect x="6" y="5" width="118" height="50" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 2" />

            {/* Thick Heavy Kraft Currency Strap */}
            <rect x="42" y="-1" width="46" height="62" fill="#FDF6E2" stroke="#CBB988" strokeWidth="1" />
            <text
              x="65"
              y="32"
              textAnchor="middle"
              fill="#D32F2F"
              fontSize="16"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
            >
              $3,000
            </text>
            <text
              x="65"
              y="45"
              textAnchor="middle"
              fill="#555555"
              fontSize="8"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              letterSpacing="1px"
            >
              ANNUAL LOSS
            </text>
          </g>
        </g>

        {/* FOREGROUND: Defocused Black Lacquered Fountain Pen (Bottom Left) */}
        <g filter="url(#penBlur)" opacity="0.6" transform="translate(60, 270) rotate(-32)">
          <rect x="0" y="12" width="150" height="14" rx="7" fill="#0F172A" stroke="#334155" strokeWidth="1" />
          {/* Gold Center Band */}
          <rect x="70" y="11" width="8" height="16" fill="#F59E0B" />
          {/* Gold Nib */}
          <polygon points="150,14 175,19 150,24" fill="#F59E0B" stroke="#D97706" strokeWidth="0.5" />
          <line x1="150" y1="19" x2="168" y2="19" stroke="#78350F" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 10 HERO: The Compounding Engine (Five Ascending Architectural Pillars)
// Five matte-charcoal architectural pillars with glowing Amber Gold (#F5BA42)
// top edges rising sequentially in exponential height progression (1x to 5.2x).
// =============================================================================
export const Scene10Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exponential heights for the 5 pillars
  const pillarHeights = [60, 85, 125, 195, 290];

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
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="pillarCharcoal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D2D2D" />
            <stop offset="60%" stopColor="#1A1A1A" />
            <stop offset="100%" stopColor="#0B0B0B" />
          </linearGradient>
        </defs>

        {/* Ambient Dark Floor Horizon Line */}
        <line x1="80" y1="340" x2="560" y2="340" stroke="#27272A" strokeWidth="2" />

        {/* Five Exponential Ascending Architectural Pillars */}
        {pillarHeights.map((targetH, idx) => {
          // Staggered rise animation: each pillar starts rising 8 frames apart
          const stagger = idx * 8;
          const pSpring = spring({
            frame: Math.max(0, frame - stagger),
            fps,
            config: { damping: 18, stiffness: 180, mass: 0.8 },
          });

          // Baseline visible on frame 0, then grows to targetH
          const curH = interpolate(pSpring, [0, 1], [targetH * 0.25, targetH]);
          const x = 120 + idx * 85;
          const y = 340 - curH;

          const isTallest = idx === 4;

          return (
            <g key={idx}>
              {/* Ground Shadow */}
              <ellipse cx={x + 30} cy="344" rx="34" ry="8" fill="#000000" opacity="0.6" />

              {/* Pillar Body */}
              <rect
                x={x}
                y={y}
                width="60"
                height={curH}
                rx="6"
                fill="url(#pillarCharcoal)"
                stroke="#3F3F46"
                strokeWidth="1.2"
              />

              {/* Glowing Amber Gold (#F5BA42) Top Rim Edge */}
              <line
                x1={x + 4}
                y1={y + 1}
                x2={x + 56}
                y2={y + 1}
                stroke="#F5BA42"
                strokeWidth={isTallest ? "3.5" : "2.5"}
                strokeLinecap="round"
                filter={isTallest ? "url(#goldGlow)" : "none"}
              />

              {/* Multiplier / Step Metric */}
              <text
                x={x + 30}
                y={y - 12}
                textAnchor="middle"
                fill={isTallest ? "#F5BA42" : "#9CA3AF"}
                fontSize={isTallest ? "14" : "12"}
                fontFamily="Inter, sans-serif"
                fontWeight="800"
              >
                {`${(curH / 60).toFixed(1)}×`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// =============================================================================
// SCENE 11 HERO: The $370,000 Monument (Proliferating Currency Grid)
// Proliferating architectural grid of 18+ currency brick towers arrayed
// across the light studio floor in cascading staggered drops under depth of field.
// =============================================================================
export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Multi-tier currency brick towers
  // Positions: [x, yBase, stackHeight, tier (0=mid, 1=bg, -1=fg)]
  const towers = [
    // Background row (blurred)
    { x: 140, y: 150, h: 4, blur: 5 },
    { x: 230, y: 140, h: 5, blur: 5 },
    { x: 320, y: 135, h: 6, blur: 5 },
    { x: 410, y: 140, h: 5, blur: 5 },
    { x: 500, y: 150, h: 4, blur: 5 },

    // Midground row (sharp focus)
    { x: 100, y: 220, h: 5, blur: 0 },
    { x: 180, y: 210, h: 7, blur: 0 },
    { x: 260, y: 195, h: 9, blur: 0 },
    { x: 340, y: 195, h: 9, blur: 0 },
    { x: 420, y: 210, h: 7, blur: 0 },
    { x: 500, y: 220, h: 5, blur: 0 },

    // Foreground flanking towers (blurred)
    { x: 50, y: 280, h: 6, blur: 8 },
    { x: 550, y: 280, h: 6, blur: 8 },
  ];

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
          <filter id="fgStackBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="bgStackBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <linearGradient id="monumentGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6DA04F" />
            <stop offset="100%" stopColor="#43702D" />
          </linearGradient>
        </defs>

        {/* Ambient Floor Shadow */}
        <ellipse cx="340" cy="350" rx="280" ry="30" fill="rgba(0,0,0,0.18)" />

        {/* Render Towers */}
        {towers.map((tower, idx) => {
          // Staggered arrival
          const s = spring({
            frame: Math.max(0, frame - idx * 2),
            fps,
            config: { damping: 20, stiffness: 220, mass: 0.8 },
          });
          const dropY = interpolate(s, [0, 1], [-40, 0]);

          const filterAttr =
            tower.blur >= 6
              ? "url(#fgStackBlur)"
              : tower.blur >= 3
                ? "url(#bgStackBlur)"
                : undefined;

          return (
            <g
              key={idx}
              filter={filterAttr}
              opacity={tower.blur > 0 ? 0.65 : 1.0}
              transform={`translate(${tower.x}, ${tower.y + dropY})`}
            >
              {/* Stack of Currency Bricks */}
              {Array.from({ length: tower.h }).map((_, bIdx) => (
                <g key={bIdx} transform={`translate(0, ${-bIdx * 14})`}>
                  {/* Brick Body */}
                  <rect
                    x="0"
                    y="0"
                    width="65"
                    height="18"
                    rx="3"
                    fill="url(#monumentGreen)"
                    stroke="#2D4D1D"
                    strokeWidth="0.8"
                  />
                  {/* Kraft Strap */}
                  <rect x="22" y="0" width="20" height="18" fill="#FDF6E2" opacity="0.9" />
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
