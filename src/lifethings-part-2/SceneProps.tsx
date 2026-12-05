import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Midground Accent / Fallback: Crimson targeting rings locking onto the coffee stain.
 */
export const Scene01TargetRings: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  const lockSpring = spring({
    frame: Math.max(0, frame - 260),
    fps: 60,
    config: { damping: 14, stiffness: 120 },
  });
  const outerR = interpolate(lockSpring, [0, 1], [176, 152]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="stainRadar" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkCrimson} stopOpacity={0.28 * pulse} />
          <stop offset="100%" stopColor={COLORS.darkCrimson} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="230" r="195" fill="url(#stainRadar)" />
      <circle
        cx="450"
        cy="230"
        r={outerR}
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="3"
        strokeDasharray="14 10"
        opacity={0.55 + 0.3 * pulse}
        transform={`rotate(${frame * 0.35} 450 230)`}
      />
      <circle
        cx="450"
        cy="230"
        r="116"
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="2"
        opacity={0.4 + 0.45 * lockSpring}
      />
      {/* Corner reticle ticks */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 450 230)`}>
          <line x1="450" y1="68" x2="450" y2="96" stroke={COLORS.darkCrimson} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

/**
 * S02 Pure SVG: 50% Brain Alarm Arc vs Calm Unblinking Eyes.
 */
const DidntBlinkProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 15, stiffness: 90 } });
  const calmOpacity = interpolate(flip, [0, 1], [0.28, 1]);
  const alarmOpacity = interpolate(flip, [0, 1], [1, 0.35]);

  return (
    <svg width="720" height="400" viewBox="0 0 720 400">
      {/* Left side: 50% Alarm Semi-Circle */}
      <g opacity={alarmOpacity}>
        <circle cx="215" cy="200" r="118" fill="none" stroke="#D2D2D2" strokeWidth="18" />
        <path
          d="M 215 82 A 118 118 0 0 1 215 318"
          fill="none"
          stroke={COLORS.lightCrimson}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <text
          x="215"
          y="214"
          textAnchor="middle"
          fill={COLORS.lightCrimson}
          fontFamily="sans-serif"
          fontWeight="900"
          fontSize="52"
        >
          50%
        </text>
        <text
          x="215"
          y="246"
          textAnchor="middle"
          fill={COLORS.lightSecondary}
          fontFamily="sans-serif"
          fontWeight="700"
          fontSize="16"
          letterSpacing="2"
        >
          PERCEIVED
        </text>
      </g>

      {/* Center divider arrow */}
      <line x1="360" y1="95" x2="360" y2="305" stroke="#CCCCCC" strokeWidth="2" strokeDasharray="6 8" />

      {/* Right side: Calm unblinking minimalist eyes looking straight ahead */}
      <g opacity={calmOpacity}>
        {[0, 1, 2].map((row) =>
          [0, 1].map((col) => {
            const cx = 468 + col * 116;
            const cy = 115 + row * 85;
            const driftX = Math.sin(frame * 0.03 + row + col) * 2;
            return (
              <g key={`${row}-${col}`} transform={`translate(${driftX}, 0)`}>
                <path
                  d={`M ${cx - 38} ${cy} Q ${cx} ${cy - 24} ${cx + 38} ${cy} Q ${cx} ${cy + 24} ${cx - 38} ${cy} Z`}
                  fill="#FFFFFF"
                  stroke={COLORS.lightMint}
                  strokeWidth="3.5"
                />
                <circle cx={cx} cy={cy} r="10" fill="#1E4E79" />
                <circle cx={cx + 3} cy={cy - 3} r="3" fill="#FFFFFF" />
              </g>
            );
          })
        )}
        <text
          x="526"
          y="344"
          textAnchor="middle"
          fill={COLORS.lightMint}
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="2"
        >
          DIDN'T BLINK
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Midground Accent over Cornell Classroom Photo: Clean warm corner framing.
 */
export const Scene03CornellBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.68 + 0.32 * Math.sin(frame * 0.06);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect
        x="68"
        y="18"
        width="764"
        height="424"
        rx="20"
        fill="none"
        stroke={COLORS.darkMonitorGlow}
        strokeWidth="2.5"
        strokeOpacity={0.35 * pulse}
      />
    </svg>
  );
};

/**
 * S04 Pure SVG: 20-figure room grid, spotlight lighting 10 figures (50% guess).
 */
const FiftyPercentRoomProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fillProgress = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 16, stiffness: 75 } });
  const litCount = Math.round(interpolate(fillProgress, [0, 1], [3, 10]));

  return (
    <svg width="680" height="400" viewBox="0 0 680 400">
      <defs>
        <linearGradient id="guessBeam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={COLORS.darkCrimson} stopOpacity="0.34" />
          <stop offset="100%" stopColor={COLORS.darkCrimson} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Left half spotlight cone */}
      <polygon points="180,25 45,350 350,350" fill="url(#guessBeam)" opacity={0.6 + 0.4 * fillProgress} />

      {/* 5x4 grid of 20 people silhouettes */}
      {Array.from({ length: 20 }).map((_, idx) => {
        const col = idx % 5;
        const row = Math.floor(idx / 5);
        const cx = 130 + col * 105;
        const cy = 96 + row * 70;
        // Light the left-most / first `litCount` figures cleanly
        const isLit = col * 4 + row < litCount;
        const color = isLit ? COLORS.darkCrimson : "rgba(255,255,255,0.22)";
        return (
          <g key={idx} transform={`translate(${cx}, ${cy})`}>
            <circle cx="0" cy="-12" r="11" fill={color} />
            <path d="M -18 18 C -18 2, 18 2, 18 18 Z" fill={color} />
          </g>
        );
      })}

      <text
        x="340"
        y="382"
        textAnchor="middle"
        fill={COLORS.darkCrimson}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="20"
        letterSpacing="2.5"
      >
        GUESSED: 10 OF 20 PEOPLE (50%)
      </text>
    </svg>
  );
};

/**
 * S05 Pure SVG: 50% dashed bar dropping down to 23% emerald reality + 4 of 5 missed.
 */
const TwentyThreeDropProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: Math.max(0, frame - 75), fps, config: { damping: 14, stiffness: 95 } });
  const barPct = interpolate(drop, [0, 1], [50, 23]);
  const barWidth = (barPct / 60) * 500;

  return (
    <svg width="680" height="400" viewBox="0 0 680 400">
      {/* Ghost 50% reference */}
      <rect
        x="90"
        y="84"
        width={(50 / 60) * 500}
        height="58"
        rx="12"
        fill="rgba(211,47,47,0.08)"
        stroke={COLORS.lightCrimson}
        strokeWidth="2.5"
        strokeDasharray="8 8"
      />
      <text
        x="525"
        y="120"
        fill={COLORS.lightCrimson}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="20"
      >
        50% GUESSED
      </text>

      {/* Active Reality Bar dropping from 50% to 23% */}
      <rect x="90" y="164" width={barWidth} height="68" rx="14" fill={COLORS.lightMint} />
      <text
        x={90 + barWidth + 18}
        y="209"
        fill={COLORS.lightMint}
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="36"
      >
        {`${Math.round(barPct)}% ACTUAL`}
      </text>

      {/* 5 Person Icons: 1 noticed (mint), 4 missed (muted grey) */}
      <g transform="translate(150, 305)">
        {[0, 1, 2, 3, 4].map((i) => {
          const x = i * 95;
          const isNoticed = i === 0;
          const color = isNoticed ? COLORS.lightMint : "#BDBDBD";
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              <circle cx="0" cy="-16" r="14" fill={color} />
              <path d="M -22 22 C -22 2, 22 2, 22 22 Z" fill={color} />
            </g>
          );
        })}
      </g>
      <text
        x="340"
        y="368"
        textAnchor="middle"
        fill="#1E4E79"
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="2"
      >
        77% NEVER EVEN REGISTERED IT
      </text>
    </svg>
  );
};

/**
 * S06 Pure SVG: 2.17x Optical Magnifying Comparison (23% -> 50%).
 */
const DoubleLensProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const expand = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 90 } });
  const outerR = interpolate(expand, [0, 1], [62, 134]);

  return (
    <svg width="640" height="400" viewBox="0 0 640 400">
      <circle
        cx="320"
        cy="185"
        r={outerR}
        fill="rgba(0,229,255,0.08)"
        stroke={COLORS.darkCyan}
        strokeWidth="4"
        strokeDasharray="10 8"
      />
      <circle cx="320" cy="185" r="56" fill="#1E4E79" stroke="#FFFFFF" strokeWidth="3" />
      <text x="320" y="195" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="30">
        23%
      </text>
      <text
        x="320"
        y="355"
        textAnchor="middle"
        fill={COLORS.darkCyan}
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="26"
        letterSpacing="2"
      >
        2.17× OVERESTIMATION
      </text>
    </svg>
  );
};

/**
 * S07 Pure SVG: Minimalist architectural head profile with 24/7 internal loop orbit.
 */
const InsideHeadProp: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 1.4;

  return (
    <svg width="640" height="400" viewBox="0 0 640 400">
      {/* Clean geometric head silhouette */}
      <path
        d="M 245 315 L 245 268 C 215 246, 200 205, 204 162 C 210 96, 265 56, 330 60 C 392 64, 434 112, 436 168 L 452 204 L 430 218 L 428 258 C 426 276, 405 282, 376 282 L 376 315 Z"
        fill="#FFFFFF"
        stroke="#1E4E79"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* 24/7 spinning inner focus loop */}
      <circle
        cx="322"
        cy="170"
        r="68"
        fill="none"
        stroke="#1E4E79"
        strokeWidth="4"
        strokeDasharray="18 10"
        transform={`rotate(${rot} 322 170)`}
      />
      <circle
        cx="322"
        cy="170"
        r="40"
        fill="#1E4E79"
        fillOpacity="0.12"
        stroke="#1E4E79"
        strokeWidth="2.5"
      />
      <text x="322" y="180" textAnchor="middle" fill="#1E4E79" fontFamily="sans-serif" fontWeight="900" fontSize="28">
        24/7
      </text>
      <text
        x="322"
        y="362"
        textAnchor="middle"
        fill={COLORS.lightSecondary}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="18"
        letterSpacing="2"
      >
        YOUR CAMERA NEVER LEAVES YOU
      </text>
    </svg>
  );
};

/**
 * S08 Foreground Overlay over Theater Spotlight Cutout:
 * SubBeat 1 (0..414f): Single blinding beam projecting onto center.
 * SubBeat 2 (>= 414f): Pulls out smoothly to reveal everyone else standing under their own spotlights!
 */
export const Scene08SpotlightOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pullOut = spring({
    frame: Math.max(0, frame - 414),
    fps,
    config: { damping: 16, stiffness: 70 },
  });

  const soloBeamOpacity = interpolate(pullOut, [0, 0.7], [0.92, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const peerSpots = [
    { x: 155, label: "HAIR", delay: 0 },
    { x: 300, label: "TEXT", delay: 12 },
    { x: 450, label: "YOU", delay: 4, isYou: true },
    { x: 600, label: "5m AGO", delay: 18 },
    { x: 745, label: "WORK", delay: 26 },
  ];

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <linearGradient id="warmBeam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={COLORS.darkMonitorGlow} stopOpacity="0.48" />
          <stop offset="100%" stopColor={COLORS.darkMonitorGlow} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* SubBeat 1 solo blinding beam */}
      <polygon points="450,155 240,450 660,450" fill="url(#warmBeam)" opacity={soloBeamOpacity} />

      {/* SubBeat 2 crowd multi-spotlight reveal */}
      {pullOut > 0.02 && (
        <g opacity={pullOut}>
          <rect x="30" y="30" width="840" height="410" rx="22" fill="#080808" fillOpacity="0.88" />
          {peerSpots.map((spot, idx) => {
            const localP = spring({
              frame: Math.max(0, frame - 414 - spot.delay),
              fps,
              config: { damping: 14, stiffness: 100 },
            });
            const beamColor = spot.isYou ? COLORS.darkResolutionCyan : COLORS.darkMonitorGlow;
            return (
              <g key={idx} opacity={localP}>
                <polygon
                  points={`${spot.x},55 ${spot.x - 58},360 ${spot.x + 58},360`}
                  fill={beamColor}
                  fillOpacity={0.22}
                />
                <circle cx={spot.x} cy="55" r="9" fill={beamColor} />
                <circle cx={spot.x} cy="306" r="14" fill={beamColor} />
                <path d={`M ${spot.x - 22} 348 C ${spot.x - 22} 325, ${spot.x + 22} 325, ${spot.x + 22} 348 Z`} fill={beamColor} />
                <rect
                  x={spot.x - 46}
                  y="366"
                  width="92"
                  height="28"
                  rx="14"
                  fill={spot.isYou ? COLORS.darkResolutionCyan : "#222226"}
                />
                <text
                  x={spot.x}
                  y="385"
                  textAnchor="middle"
                  fill={spot.isYou ? "#080808" : beamColor}
                  fontFamily="sans-serif"
                  fontWeight="800"
                  fontSize="13"
                >
                  {spot.label}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};

/**
 * S09 Midground Accent over Warm Friends Photo: Emerald reassurance seal.
 */
export const Scene09KindnessOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.06);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect
        x="68"
        y="18"
        width="764"
        height="424"
        rx="28"
        fill="none"
        stroke={COLORS.lightMint}
        strokeWidth="3"
        strokeOpacity={0.35 * pulse}
      />
    </svg>
  );
};

/**
 * S10 Midground Accent behind Warm Coffee Cup Cutout: Gentle calm halo + dimming spotlight.
 */
export const Scene10CalmGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.65 + 0.35 * Math.sin(frame * 0.05);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="calmCupGlow" cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkMonitorGlow} stopOpacity={0.28 * glow} />
          <stop offset="65%" stopColor={COLORS.darkResolutionCyan} stopOpacity={0.08 * glow} />
          <stop offset="100%" stopColor="#080808" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="230" r="205" fill="url(#calmCupGlow)" />
      <circle
        cx="450"
        cy="230"
        r="165"
        fill="none"
        stroke={COLORS.darkResolutionCyan}
        strokeOpacity="0.24"
        strokeWidth="2"
      />
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01TargetRings />;
    case 2:
      return <DidntBlinkProp />;
    case 3:
      return <Scene03CornellBadge />;
    case 4:
      return <FiftyPercentRoomProp />;
    case 5:
      return <TwentyThreeDropProp />;
    case 6:
      return <DoubleLensProp />;
    case 7:
      return <InsideHeadProp />;
    case 8:
      return <Scene08SpotlightOverlay />;
    case 9:
      return <Scene09KindnessOverlay />;
    case 10:
      return <Scene10CalmGlow />;
    default:
      return null;
  }
};
