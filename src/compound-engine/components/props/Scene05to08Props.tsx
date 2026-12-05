import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 05: Price Tag ($) Shooting Upward on Red Arrow + Tilting Shopping Cart
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy entrance from frame 0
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

  // Continuous subtle alive float
  const floatY = Math.sin((frame / 18) * Math.PI) * 5;

  // Arrow & Price tag surge upward over time
  const surgeY = interpolate(frame, [0, 90], [0, -32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cart tilts downward as price soars
  const cartTilt = interpolate(frame, [0, 60], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cartY = interpolate(frame, [0, 60], [0, 20], {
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
          filter: "drop-shadow(0 16px 36px rgba(0,0,0,0.45))",
        }}
      >
        <defs>
          <linearGradient id="s5ArrowGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#EF4444" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F87171" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="s5TagGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <filter id="s5Glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Surge Arrow Path in Background */}
        <g transform={`translate(0, ${surgeY})`}>
          <path
            d="M 210 280 L 210 90"
            stroke="url(#s5ArrowGrad)"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <polygon
            points="170,110 210,50 250,110"
            fill="#EF4444"
            filter="url(#s5Glow)"
          />
          {/* Arrow speed lines */}
          <line
            x1="150"
            y1="160"
            x2="150"
            y2="100"
            stroke="#EF4444"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.6"
          />
          <line
            x1="270"
            y1="180"
            x2="270"
            y2="120"
            stroke="#EF4444"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>

        {/* The Price Tag */}
        <g
          transform={`translate(240, ${150 + surgeY * 1.1}) rotate(${12 + Math.sin(frame / 12) * 4})`}
        >
          {/* String to arrow */}
          <path
            d="M -30 -10 Q -50 -40 -30 -70"
            stroke="#94A3B8"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tag Body */}
          <path
            d="M -30 0 L 70 0 L 110 40 L 70 80 L -30 80 Z"
            fill="url(#s5TagGrad)"
            stroke="#FECACA"
            strokeWidth="4"
            strokeLinejoin="round"
            filter="url(#s5Glow)"
          />
          {/* Tag Hole */}
          <circle cx="85" cy="40" r="7" fill="#0A0A0E" stroke="#FECACA" strokeWidth="3" />
          {/* Currency text */}
          <text
            x="15"
            y="54"
            fill="#FFFFFF"
            fontSize="38"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            $$$
          </text>
        </g>

        {/* Inflation Percentage Indicator */}
        <g transform={`translate(100, ${130 + surgeY * 0.8})`}>
          <rect
            x="-40"
            y="-22"
            width="80"
            height="44"
            rx="10"
            fill="#EF4444"
            stroke="#FCA5A5"
            strokeWidth="3"
          />
          <text
            x="0"
            y="7"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            +9%
          </text>
        </g>

        {/* Tilting Shopping Cart at Bottom */}
        <g transform={`translate(130, ${250 + cartY}) rotate(${cartTilt})`}>
          {/* Cart Basket */}
          <path
            d="M 0 0 L 30 0 L 55 65 L 140 65 L 160 15 L 45 15"
            stroke="#E2E8F0"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Wireframe grids */}
          <line x1="60" y1="35" x2="150" y2="35" stroke="#94A3B8" strokeWidth="4" />
          <line x1="75" y1="50" x2="145" y2="50" stroke="#94A3B8" strokeWidth="4" />
          <line x1="75" y1="20" x2="70" y2="60" stroke="#94A3B8" strokeWidth="3" />
          <line x1="105" y1="20" x2="100" y2="60" stroke="#94A3B8" strokeWidth="3" />
          <line x1="135" y1="20" x2="130" y2="60" stroke="#94A3B8" strokeWidth="3" />
          {/* Cart Handle */}
          <path
            d="M 10 -15 L 25 0"
            stroke="#EF4444"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Cart Wheels */}
          <circle cx="65" cy="85" r="14" fill="#0A0A0E" stroke="#E2E8F0" strokeWidth="5" />
          <circle cx="130" cy="85" r="14" fill="#0A0A0E" stroke="#E2E8F0" strokeWidth="5" />
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 06: Yellow Sun + Translucent Melting Ice Block with $ Frozen Inside
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const enterScale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous subtle float
  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Ice block melting shrinkage (from 1.0 down to 0.80)
  const meltScale = interpolate(frame, [0, 180], [1.0, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sun rotation
  const sunRotation = (frame * 0.8) % 360;

  // Dripping water droplets cycle (every 30 frames)
  const dropCycle = frame % 35;
  const dropY = interpolate(dropCycle, [0, 35], [0, 110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropOpacity = interpolate(dropCycle, [0, 5, 28, 35], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Expanding water puddle
  const puddleScaleX = interpolate(frame, [0, 180], [0.7, 1.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${enterScale})`,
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
        <defs>
          <linearGradient id="s6SunGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="s6IceGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="s6PuddleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#0284C7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Glowing Sun in Upper Right */}
        <g transform="translate(330, 90)">
          {/* Rotating Sun Rays */}
          <g transform={`rotate(${sunRotation})`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="0"
                y1="-44"
                x2="0"
                y2="-58"
                stroke="#F59E0B"
                strokeWidth="6"
                strokeLinecap="round"
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
          {/* Central Sun Disc */}
          <circle cx="0" cy="0" r="32" fill="url(#s6SunGrad)" />
          <circle cx="0" cy="0" r="38" stroke="#FDE68A" strokeWidth="4" opacity="0.6" />
        </g>

        {/* Heatwave Rays pointing toward ice cube */}
        <g opacity="0.5">
          <line
            x1="290"
            y1="120"
            x2="230"
            y2="160"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeDasharray="8 6"
          />
          <line
            x1="300"
            y1="140"
            x2="250"
            y2="180"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeDasharray="8 6"
          />
        </g>

        {/* Water Puddle Below Ice */}
        <ellipse
          cx="210"
          cy="340"
          rx={85 * puddleScaleX}
          ry="18"
          fill="url(#s6PuddleGrad)"
        />
        {/* Ripple in puddle */}
        <ellipse
          cx="210"
          cy="340"
          rx={50 * puddleScaleX}
          ry="10"
          stroke="#BAE6FD"
          strokeWidth="3"
          fill="none"
          opacity="0.7"
        />

        {/* Melting Ice Cube (shrinking) */}
        <g
          transform={`translate(210, 235) scale(${meltScale}) translate(-210, -235)`}
        >
          {/* Ice Block Body (Isometric Rounded Hexagon / Box) */}
          <path
            d="M 140 180 L 210 140 L 280 180 L 280 270 L 210 310 L 140 270 Z"
            fill="url(#s6IceGrad)"
            stroke="#0284C7"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Top Facet */}
          <path
            d="M 140 180 L 210 140 L 280 180 L 210 220 Z"
            fill="#E0F2FE"
            opacity="0.8"
            stroke="#0284C7"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Left Vertical Divider */}
          <line
            x1="210"
            y1="220"
            x2="210"
            y2="310"
            stroke="#0284C7"
            strokeWidth="5"
          />

          {/* Frost Highlights / Cracks */}
          <path
            d="M 165 210 L 180 230 L 175 250"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 235 240 L 255 260"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Frozen Dollar Bill Inside (Translucent Green) */}
          <g transform="translate(175, 215) rotate(-6)">
            <rect
              x="0"
              y="0"
              width="70"
              height="40"
              rx="6"
              fill="#10B981"
              stroke="#047857"
              strokeWidth="3"
              opacity="0.85"
            />
            <circle cx="35" cy="20" r="12" fill="#047857" opacity="0.4" />
            <text
              x="35"
              y="28"
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="900"
              fontFamily="Arial, sans-serif"
              textAnchor="middle"
            >
              $
            </text>
          </g>
        </g>

        {/* Animated Dripping Droplets */}
        <g transform={`translate(210, ${270 + dropY})`} opacity={dropOpacity}>
          <path
            d="M 0 0 C -4 6, -6 12, 0 16 C 6 12, 4 6, 0 0 Z"
            fill="#0284C7"
          />
        </g>
        <g
          transform={`translate(170, ${260 + (dropY * 0.9) % 90})`}
          opacity={dropOpacity}
        >
          <path
            d="M 0 0 C -3 5, -5 9, 0 13 C 5 9, 3 5, 0 0 Z"
            fill="#0284C7"
          />
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 07: Human Silhouette + Candlestick Chart + Flame ("Hot") + ? Marks
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy entrance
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

  // Continuous subtle float
  const floatY = Math.sin((frame / 18) * Math.PI) * 5;

  // Head scratching wobble
  const armScratch = Math.sin((frame / 8) * Math.PI) * 6;

  // Flame flickering
  const flameScale = 1.0 + Math.sin(frame / 6) * 0.08;

  // Question mark floating bob
  const qFloat = Math.sin((frame / 14) * Math.PI) * 8;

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
          filter: "drop-shadow(0 16px 36px rgba(0,0,0,0.45))",
        }}
      >
        <defs>
          <linearGradient id="s7FlameGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="60%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>

        {/* Left Side: Volatile Stock Candlestick Chart */}
        <g transform="translate(45, 110)">
          {/* Candlestick 1: Green Up */}
          <line x1="20" y1="20" x2="20" y2="150" stroke="#10B981" strokeWidth="4" />
          <rect
            x="10"
            y="50"
            width="20"
            height="60"
            fill="#10B981"
            rx="3"
          />

          {/* Candlestick 2: Red Down Crash */}
          <line x1="50" y1="40" x2="50" y2="180" stroke="#EF4444" strokeWidth="4" />
          <rect
            x="40"
            y="70"
            width="20"
            height="85"
            fill="#EF4444"
            rx="3"
          />

          {/* Candlestick 3: Volatile Spike */}
          <line x1="80" y1="10" x2="80" y2="160" stroke="#10B981" strokeWidth="4" />
          <rect
            x="70"
            y="35"
            width="20"
            height="50"
            fill="#10B981"
            rx="3"
          />

          {/* Volatile zigzag dashed line connecting them */}
          <path
            d="M 20 80 L 50 120 L 80 60"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeDasharray="4 4"
            fill="none"
            opacity="0.7"
          />
        </g>

        {/* Center: Human Upper Body Silhouette Scratching Head */}
        <g transform="translate(160, 160)">
          {/* Head */}
          <circle cx="50" cy="40" r="32" fill="#E2E8F0" />

          {/* Torso */}
          <path
            d="M 10 160 C 10 100, 25 80, 50 80 C 75 80, 90 100, 90 160 Z"
            fill="#94A3B8"
          />

          {/* Arm scratching head (elbow bent, hand to temple) */}
          <path
            d={`M 85 100 Q 115 70, 75 ${30 + armScratch}`}
            stroke="#E2E8F0"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />

          {/* Left resting arm */}
          <path
            d="M 15 100 Q -5 130, 0 160"
            stroke="#94A3B8"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Floating Question Marks around Head */}
        <g transform={`translate(170, ${110 + qFloat})`}>
          <text
            x="0"
            y="0"
            fill="#F59E0B"
            fontSize="36"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
          >
            ?
          </text>
        </g>
        <g transform={`translate(265, ${100 - qFloat})`}>
          <text
            x="0"
            y="0"
            fill="#EF4444"
            fontSize="44"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
          >
            ?
          </text>
        </g>

        {/* Right Side: Bold Flame ("Hot") Icon */}
        <g transform={`translate(315, 140) scale(${flameScale}) translate(-30, -30)`}>
          {/* Outer Flame */}
          <path
            d="M 30 0 C 45 25, 60 45, 60 70 C 60 95, 45 110, 30 110 C 15 110, 0 95, 0 70 C 0 50, 15 35, 30 0 Z"
            fill="url(#s7FlameGrad)"
          />
          {/* Inner Flame Core */}
          <path
            d="M 30 35 C 38 50, 45 65, 45 80 C 45 95, 38 102, 30 102 C 22 102, 15 95, 15 80 C 15 65, 22 55, 30 35 Z"
            fill="#FEF08A"
          />
          {/* Label "HOT" */}
          <text
            x="30"
            y="135"
            fill="#F59E0B"
            fontSize="22"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            HOT
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 08: 10 Human Silhouettes (2x5 Grid) - 9 Turn Crimson, 10th Stays Mint
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene08Hero: React.FC = () => {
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

  // Alive float
  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Staggered transition of the 9 silhouettes to Crimson at frame 15
  const redProgress = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Down arrow drop
  const arrowDropY = interpolate(frame, [25, 45], [-12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arrowOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 10th person green glow pulse
  const greenPulse = 1.0 + Math.sin(frame / 10) * 0.08;

  // 10 silhouettes in 2 rows of 5
  // Row 0: indices 0 to 4
  // Row 1: indices 5 to 9 (index 9 is the 10th person!)
  const renderPerson = (index: number) => {
    const isWinner = index === 9;
    const col = index % 5;
    const row = Math.floor(index / 5);
    const posX = col * 75 + 35;
    const posY = row * 155 + 50;

    const personColor = isWinner
      ? "#059669"
      : redProgress === 0
      ? "#64748B"
      : redProgress === 1
      ? "#DC2626"
      : "#991B1B";

    return (
      <g
        key={index}
        transform={`translate(${posX}, ${posY}) ${isWinner ? `scale(${greenPulse})` : ""}`}
        style={{ transformOrigin: "25px 50px" }}
      >
        {/* Glow circle behind winner */}
        {isWinner && (
          <circle
            cx="25"
            cy="45"
            r="44"
            fill="#A7F3D0"
            opacity="0.45"
          />
        )}

        {/* Head */}
        <circle cx="25" cy="22" r="15" fill={personColor} />

        {/* Body & Arms */}
        <path
          d="M 5 80 C 5 50, 14 42, 25 42 C 36 42, 45 50, 45 80 Z"
          fill={personColor}
        />

        {/* Down Arrow for the 9 Losers */}
        {!isWinner && (
          <g
            transform={`translate(16, ${88 + arrowDropY})`}
            opacity={arrowOpacity}
          >
            <path
              d="M 9 0 L 9 20 M 3 14 L 9 20 L 15 14"
              stroke="#DC2626"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Upward Crown / Star for the 10th Winner */}
        {isWinner && (
          <g transform="translate(12, -2)">
            <polygon
              points="13,0 17,9 26,9 19,15 22,24 13,18 4,24 7,15 0,9 9,9"
              fill="#FBBF24"
              stroke="#D97706"
              strokeWidth="1.5"
            />
          </g>
        )}
      </g>
    );
  };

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
        {/* Border Box Container */}
        <rect
          x="15"
          y="25"
          width="390"
          height="350"
          rx="24"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="4"
        />

        {/* 10 Silhouettes Grid */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => renderPerson(idx))}

        {/* Statistic Label Tag */}
        <g transform="translate(210, 395)">
          <text
            x="0"
            y="0"
            fill={redProgress > 0.5 ? "#DC2626" : "#475569"}
            fontSize="18"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="1"
          >
            {redProgress > 0.5 ? "90% UNDERPERFORM" : "10 ACTIVE TRADERS"}
          </text>
        </g>
      </svg>
    </div>
  );
};

// Backwards compatibility aliases
export const BalanceScaleProp = Scene05Hero;
export const MeltingIceBlockProp = Scene06Hero;
export const TranslucentDieProp = Scene07Hero;
export const CeramicGridProp = Scene08Hero;
