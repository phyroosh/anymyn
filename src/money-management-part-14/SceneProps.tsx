import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Midground Accent: Crimson bill-check radar ring around smartphone card.
 */
export const Scene01BillReticle: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  const lockSpring = spring({
    frame: Math.max(0, frame - 60),
    fps: 60,
    config: { damping: 14, stiffness: 120 },
  });
  const outerR = interpolate(lockSpring, [0, 1], [176, 152]);

  return (
    <svg width="860" height="440" viewBox="0 0 860 440">
      <defs>
        <radialGradient id="billRadar" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkCrimson} stopOpacity={0.25 * pulse} />
          <stop offset="100%" stopColor={COLORS.darkCrimson} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="430" cy="220" r="190" fill="url(#billRadar)" />
      <circle
        cx="430"
        cy="220"
        r={outerR}
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="3"
        strokeDasharray="14 10"
        opacity={0.6 + 0.25 * pulse}
        transform={`rotate(${frame * 0.35} 430 220)`}
      />
    </svg>
  );
};

/**
 * S02 Pure SVG: Guess $80 vs Real $219 ($200+) side-by-side meter bars.
 */
const GuessVsRealityProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: Math.max(0, frame - 190), fps, config: { damping: 14, stiffness: 120 } });
  const realHeight = interpolate(reveal, [0, 1], [95, 250]);
  const floatY = Math.sin(frame * 0.05) * 4;

  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      <g transform={`translate(0, ${floatY})`}>
        {/* Left: Guessed $80 */}
        <rect x="170" y="215" width="130" height="95" rx="16" fill="#D5D5D5" stroke="#999999" strokeWidth="3" />
        <text x="235" y="272" textAnchor="middle" fill="#191919" fontSize="38" fontWeight="800" fontFamily="sans-serif">
          $80
        </text>
        <text x="235" y="342" textAnchor="middle" fill="#525252" fontSize="22" fontWeight="700" fontFamily="sans-serif">
          GUESS
        </text>

        {/* Right: Real $219 ($200+) */}
        <rect
          x="470"
          y={310 - realHeight}
          width="145"
          height={realHeight}
          rx="16"
          fill={COLORS.lightCrimson}
        />
        <text
          x="542"
          y={310 - realHeight + 52}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="40"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          $219
        </text>
        <text x="542" y="342" textAnchor="middle" fill={COLORS.lightCrimson} fontSize="22" fontWeight="800" fontFamily="sans-serif">
          REAL BILL
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Hero SVG: Big Water Bucket representing your wallet.
 */
const WaterBucketProp: React.FC = () => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.055) * 5;
  const waveShift = Math.sin(frame * 0.08) * 6;

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <g transform={`translate(0, ${bob})`}>
        <ellipse cx="380" cy="348" rx="128" ry="16" fill="#032215" opacity="0.45" />
        {/* Handle */}
        <path d="M250,120 C250,35 510,35 510,120" fill="none" stroke="#C8E6D9" strokeWidth="8" strokeLinecap="round" />
        {/* Bucket Body */}
        <polygon points="245,118 515,118 475,335 285,335" fill="#E6F2EC" stroke="#FFFFFF" strokeWidth="4" />
        {/* Water Fill */}
        <path
          d={`M264,175 Q380,${162 + waveShift} 496,175 L470,326 L290,326 Z`}
          fill="#22A06B"
          opacity="0.88"
        />
        {/* Rim */}
        <ellipse cx="380" cy="118" rx="135" ry="22" fill="#FFFFFF" stroke="#C8E6D9" strokeWidth="4" />
        <ellipse cx="380" cy="118" rx="115" ry="14" fill="#0A6E47" opacity="0.55" />
        <text x="380" y="268" textAnchor="middle" fill="#FFFFFF" fontSize="48" fontWeight="900" fontFamily="sans-serif">
          $$$
        </text>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: Single $5 pinhole drip leaking from bottom corner of bucket.
 */
const SingleDripProp: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = (frame * 3.8) % 140;
  const dropOpacity = interpolate(dropY, [0, 20, 120, 140], [0.2, 1, 1, 0]);

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <polygon points="270,70 490,70 458,245 302,245" fill="#1F2937" stroke="#6B7280" strokeWidth="4" />
      <rect x="292" y="130" width="176" height="105" rx="6" fill="#22A06B" opacity="0.7" />
      {/* Single crimson pinhole */}
      <circle cx="448" cy="212" r="8" fill={COLORS.darkCrimson} />
      {/* Falling $5 drop */}
      <g transform={`translate(448, ${224 + dropY})`} opacity={dropOpacity}>
        <path d="M0,0 C12,18 16,32 0,42 C-16,32 -12,18 0,0 Z" fill={COLORS.darkCrimson} />
      </g>
      <rect x="498" y="200" width="96" height="48" rx="12" fill={COLORS.darkCrimson} />
      <text x="546" y="233" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="sans-serif">
        -$5
      </text>
    </svg>
  );
};

/**
 * S05 Midground Accent: Autopay moon/zzz badge over sleeping card.
 */
export const Scene05AutopayBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.78 + 0.22 * Math.sin(frame * 0.12);
  return (
    <svg width="860" height="440" viewBox="0 0 860 440">
      <rect x="595" y="42" width="215" height="64" rx="16" fill={COLORS.lightCrimson} opacity={pulse} />
      <text x="702" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="sans-serif">
        AUTO-PAY ON
      </text>
    </svg>
  );
};

/**
 * S06 Pure SVG: 5 stacking pinhole leaks pouring out simultaneously.
 */
const StackingHolesProp: React.FC = () => {
  const frame = useCurrentFrame();
  const labels = ["MUSIC", "TRIAL", "CLOUD", "GAMES", "PASS"];
  const xSpots = [265, 320, 380, 440, 495];

  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      <polygon points="230,65 550,65 510,235 270,235" fill="#18181B" stroke="#52525B" strokeWidth="4" />
      <rect x="256" y="128" width="268" height="96" rx="6" fill="#D32F2F" opacity="0.35" />
      {labels.map((lbl, idx) => {
        const appear = interpolate(frame, [idx * 70, idx * 70 + 18], [0.25, 1], { extrapolateRight: "clamp" });
        const dropOffset = ((frame + idx * 17) * 4.2) % 105;
        const x = xSpots[idx];
        return (
          <g key={lbl} opacity={appear}>
            <circle cx={x} cy={210 - (idx % 2) * 18} r="7" fill={COLORS.darkCrimson} />
            <line
              x1={x}
              y1={216 - (idx % 2) * 18}
              x2={x}
              y2={216 - (idx % 2) * 18 + dropOffset}
              stroke={COLORS.darkCrimson}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x={x - 36} y="325" width="72" height="36" rx="8" fill="#27272A" stroke={COLORS.darkCrimson} strokeWidth="2" />
            <text x={x} y="349" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="sans-serif">
              {lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * S07 Pure SVG: Empty bucket + draining -$1,600/yr meter.
 */
const AnnualDrainProp: React.FC = () => {
  const frame = useCurrentFrame();
  const drainPct = interpolate(frame, [0, 220], [0.85, 0.08], { extrapolateRight: "clamp" });

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <rect x="150" y="95" width="460" height="220" rx="26" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="4" />
      <rect x="195" y="210" width="370" height="34" rx="17" fill="#F4F4F5" />
      <rect x="195" y="210" width={370 * drainPct} height="34" rx="17" fill={COLORS.lightCrimson} />
      <text x="380" y="172" textAnchor="middle" fill={COLORS.lightCrimson} fontSize="64" fontWeight="900" fontFamily="sans-serif">
        -$1,600 / YR
      </text>
      <text x="380" y="282" textAnchor="middle" fill="#525252" fontSize="24" fontWeight="700" fontFamily="sans-serif">
        DRAINED BY TINY DRIPS
      </text>
    </svg>
  );
};

/**
 * S08 Pure SVG: Cancel button trapped inside a dark-pattern maze.
 */
const CancelMazeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.25) * 2.5;
  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <g transform={`translate(${shake}, 0)`}>
        <rect x="190" y="65" width="380" height="270" rx="22" fill="#141414" stroke="#3F3F46" strokeWidth="4" />
        {/* Maze walls */}
        <path
          d="M235,115 H525 M235,115 V285 M525,115 V235 M290,170 H470 M290,225 H415 M350,285 H525"
          fill="none"
          stroke="#71717A"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Tiny hidden cancel button */}
        <rect x="335" y="182" width="112" height="34" rx="8" fill={COLORS.darkCrimson} />
        <text x="391" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="sans-serif">
          CANCEL?
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Hero SVG: Scissors snipping unused subscription tags on Emerald Accent.
 */
const ScissorsCutProp: React.FC = () => {
  const frame = useCurrentFrame();
  const snipAngle = Math.sin(frame * 0.14) * 14;

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      {/* Bill strip */}
      <rect x="215" y="95" width="330" height="215" rx="20" fill="#FFFFFF" opacity="0.96" />
      <rect x="255" y="135" width="190" height="22" rx="6" fill="#E5E7EB" />
      <rect x="255" y="180" width="230" height="28" rx="8" fill="#FEE2E2" stroke={COLORS.lightCrimson} strokeWidth="2" />
      <line x1="250" y1="194" x2="495" y2="194" stroke={COLORS.lightCrimson} strokeWidth="5" strokeDasharray="10 8" />
      <rect x="255" y="232" width="170" height="22" rx="6" fill="#D1FAE5" />
      {/* Animated scissors blades */}
      <g transform="translate(520, 194)">
        <line x1="0" y1="0" x2="-95" y2={-22 - snipAngle} stroke="#111827" strokeWidth="10" strokeLinecap="round" />
        <line x1="0" y1="0" x2="-95" y2={22 + snipAngle} stroke="#374151" strokeWidth="10" strokeLinecap="round" />
        <circle cx="28" cy="-24" r="18" fill="none" stroke="#FFFFFF" strokeWidth="7" />
        <circle cx="28" cy="24" r="18" fill="none" stroke="#FFFFFF" strokeWidth="7" />
      </g>
    </svg>
  );
};

/**
 * S10 Pure SVG: Free Trial Toggle Switch flipped to CANCELLED (Plugged!).
 */
const CancelSwitchProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 14, stiffness: 140 } });
  const knobX = interpolate(flip, [0, 1], [295, 465]);

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <rect x="220" y="120" width="320" height="128" rx="64" fill="#18181B" stroke={COLORS.darkCyan} strokeWidth="5" />
      <circle cx={knobX} cy="184" r="46" fill={COLORS.darkResolutionCyan} />
      <text x="380" y="305" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="800" fontFamily="sans-serif">
        AUTO-RENEW: OFF · FREE WEEK KEPT
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01BillReticle />;
    case 2:
      return <GuessVsRealityProp />;
    case 3:
      return <WaterBucketProp />;
    case 4:
      return <SingleDripProp />;
    case 5:
      return <Scene05AutopayBadge />;
    case 6:
      return <StackingHolesProp />;
    case 7:
      return <AnnualDrainProp />;
    case 8:
      return <CancelMazeProp />;
    case 9:
      return <ScissorsCutProp />;
    case 10:
      return <CancelSwitchProp />;
    default:
      return <WaterBucketProp />;
  }
};
