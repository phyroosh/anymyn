import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

const ClockSleepProp: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.09);
  const minuteFlip = Math.min(52, 47 + Math.floor(frame / 55));

  return (
    <svg width="520" height="400" viewBox="0 0 520 400">
      <defs>
        <radialGradient id="clockHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkCrimson} stopOpacity={0.32 * pulse} />
          <stop offset="100%" stopColor={COLORS.darkCrimson} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="200" r="185" fill="url(#clockHalo)" />
      {/* Tension ring */}
      <circle
        cx="260"
        cy="200"
        r="150"
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="3"
        strokeDasharray="12 10"
        opacity={0.45 + 0.35 * pulse}
        transform={`rotate(${frame * 0.4} 260 200)`}
      />
      {/* Bedside clock body */}
      <rect x="110" y="128" width="300" height="144" rx="20" fill="#141418" stroke="#34343D" strokeWidth="3" />
      <rect x="128" y="146" width="264" height="108" rx="12" fill="#09090C" />
      <text
        x="260"
        y="214"
        textAnchor="middle"
        fill={COLORS.darkCrimson}
        fontFamily="monospace"
        fontWeight="700"
        fontSize="60"
        letterSpacing="4"
      >
        {`02:${String(minuteFlip).padStart(2, "0")}`}
      </text>
      <text
        x="260"
        y="242"
        textAnchor="middle"
        fill="#8E8E98"
        fontFamily="sans-serif"
        fontWeight="600"
        fontSize="14"
        letterSpacing="3"
      >
        TRYING TO SLEEP
      </text>
    </svg>
  );
};

const FingerTrapProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pull = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 90 } });
  const squeeze = interpolate(pull, [0, 1], [1, 0.68]);
  const stretch = interpolate(pull, [0, 1], [0, 26]);

  return (
    <svg width="640" height="400" viewBox="0 0 640 400">
      {/* Pull arrows left & right */}
      <g opacity={0.85}>
        <line x1={120 - stretch} y1="200" x2={48 - stretch} y2="200" stroke={COLORS.lightCrimson} strokeWidth="6" strokeLinecap="round" />
        <polygon points={`${42 - stretch},200 ${62 - stretch},188 ${62 - stretch},212`} fill={COLORS.lightCrimson} />
        <line x1={520 + stretch} y1="200" x2={592 + stretch} y2="200" stroke={COLORS.lightCrimson} strokeWidth="6" strokeLinecap="round" />
        <polygon points={`${598 + stretch},200 ${578 + stretch},188 ${578 + stretch},212`} fill={COLORS.lightCrimson} />
      </g>

      {/* Woven bamboo cylinder */}
      <g transform={`translate(320, 200) scale(1, ${squeeze}) translate(-320, -200)`}>
        <rect x="135" y="138" width="370" height="124" rx="22" fill="#D5B582" stroke="#8C6A3B" strokeWidth="4" />
        {/* Diagonal woven pattern */}
        {[-120, -80, -40, 0, 40, 80, 120, 160].map((dx, i) => (
          <g key={i} opacity="0.65">
            <line x1={270 + dx} y1="140" x2={340 + dx} y2="260" stroke="#78562A" strokeWidth="5" />
            <line x1={340 + dx} y1="140" x2={270 + dx} y2="260" stroke="#A67E46" strokeWidth="4" />
          </g>
        ))}
        {/* Compression pinch indicator */}
        <path d="M 270 116 L 320 136 L 370 116" fill="none" stroke={COLORS.lightCrimson} strokeWidth="5" strokeLinecap="round" />
        <path d="M 270 284 L 320 264 L 370 284" fill="none" stroke={COLORS.lightCrimson} strokeWidth="5" strokeLinecap="round" />
      </g>

      <text x="320" y="348" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="800" fontSize="22" letterSpacing="2">
        MORE PULL = TIGHTER LOCK
      </text>
    </svg>
  );
};

const InvertedUCurveProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bend = spring({ frame: Math.max(0, frame - 180), fps, config: { damping: 14, stiffness: 80 } });
  const cpY = interpolate(bend, [0, 1], [295, 55]);
  const endY = interpolate(bend, [0, 1], [95, 300]);

  return (
    <svg width="640" height="400" viewBox="0 0 640 400">
      {/* Axes */}
      <line x1="90" y1="320" x2="560" y2="320" stroke="#9B9B9B" strokeWidth="3" />
      <line x1="90" y1="60" x2="90" y2="320" stroke="#9B9B9B" strokeWidth="3" />
      {/* 1908 Badge */}
      <rect x="115" y="55" width="146" height="38" rx="19" fill="#1E4E79" />
      <text x="188" y="80" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="18">
        1908 STUDY
      </text>
      {/* Straight reference dashed line */}
      <line x1="115" y1="300" x2="530" y2="95" stroke="#B5B5B5" strokeWidth="3" strokeDasharray="8 8" />
      {/* Bending curve */}
      <path
        d={`M 115 300 Q 325 ${cpY} 530 ${endY}`}
        fill="none"
        stroke="#1E4E79"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="325" cy={interpolate(bend, [0, 1], [198, 177])} r="11" fill={COLORS.lightMint} opacity={bend} />
      <text x="325" y="362" textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="sans-serif" fontWeight="700" fontSize="20" letterSpacing="2">
        EFFORT / AROUSAL →
      </text>
    </svg>
  );
};

const PeakVsCrashProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sweep = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 16, stiffness: 65 } });
  const crash = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 14, stiffness: 80 } });

  const effortX = interpolate(sweep, [0, 1], [140, 340]) + interpolate(crash, [0, 1], [0, 165]);
  const normalized = (effortX - 340) / 180;
  const curveY = 120 + normalized * normalized * 170;

  return (
    <svg width="640" height="400" viewBox="0 0 640 400">
      <line x1="90" y1="320" x2="560" y2="320" stroke="rgba(255,255,255,0.28)" strokeWidth="3" />
      <path d="M 115 300 Q 340 40 535 300" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="6" />
      {/* Peak marker at 60% */}
      <line x1="340" y1="100" x2="340" y2="320" stroke={COLORS.darkResolutionCyan} strokeWidth="2.5" strokeDasharray="6 6" />
      <rect x="275" y="54" width="130" height="36" rx="18" fill={COLORS.darkMint} />
      <text x="340" y="78" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="18">
        60% PEAK
      </text>
      {/* Redline marker at 80%+ */}
      <text x="505" y="264" textAnchor="middle" fill="#FFB3B3" fontFamily="sans-serif" fontWeight="800" fontSize="18" opacity={crash}>
        CRASH
      </text>
      {/* Moving dot */}
      <circle
        cx={effortX}
        cy={curveY}
        r="15"
        fill={crash > 0.4 ? COLORS.darkCrimson : COLORS.darkResolutionCyan}
        stroke="#FFFFFF"
        strokeWidth="4"
      />
    </svg>
  );
};

const SplitBrainBeamProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const split = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 14, stiffness: 80 } });
  const spread = interpolate(split, [0, 1], [0, 92]);

  return (
    <svg width="640" height="400" viewBox="0 0 640 400">
      {/* Incoming unified beam */}
      <line x1="70" y1="200" x2="270" y2="200" stroke={COLORS.darkCyan} strokeWidth="10" strokeLinecap="round" />
      <circle cx="270" cy="200" r="14" fill="#FFFFFF" />
      {/* Split upper path (Perform) */}
      <path
        d={`M 270 200 Q 360 ${200 - spread * 0.6} 540 ${200 - spread}`}
        fill="none"
        stroke={COLORS.darkMint}
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Split lower path (Alarm) */}
      <path
        d={`M 270 200 Q 360 ${200 + spread * 0.6} 540 ${200 + spread}`}
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <text x="545" y={205 - spread} fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="700" fontSize="20" opacity={split}>
        PERFORM
      </text>
      <text x="545" y={205 + spread} fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="700" fontSize="20" opacity={split}>
        MONITOR
      </text>
    </svg>
  );
};

const DualProcessProp: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = (frame * 5) % 360;

  return (
    <svg width="660" height="400" viewBox="0 0 660 400">
      {/* Left Card: Operating Process */}
      <rect x="35" y="70" width="270" height="250" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
      <text x="170" y="114" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="800" fontSize="20">
        OPERATING
      </text>
      <path d="M 95 215 L 145 255 L 245 160" fill="none" stroke={COLORS.lightMint} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <text x="170" y="294" textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="sans-serif" fontWeight="600" fontSize="16">
        Calm Execution
      </text>

      {/* Right Card: Failure Scanner */}
      <rect x="355" y="70" width="270" height="250" rx="18" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="4" />
      <text x="490" y="114" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="800" fontSize="20">
        FAILURE ALARM
      </text>
      <circle cx="490" cy="205" r="56" fill="none" stroke={COLORS.lightCrimson} strokeWidth="3" opacity="0.35" />
      <circle cx="490" cy="205" r="30" fill="none" stroke={COLORS.lightCrimson} strokeWidth="2.5" opacity="0.55" />
      <line
        x1="490"
        y1="205"
        x2={490 + 54 * Math.cos((sweep * Math.PI) / 180)}
        y2={205 + 54 * Math.sin((sweep * Math.PI) / 180)}
        stroke={COLORS.lightCrimson}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <text x="490" y="294" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="700" fontSize="16">
        Scanning Mistakes
      </text>
    </svg>
  );
};

const CalmSliderProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relax = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 16, stiffness: 65 } });
  const pct = Math.round(interpolate(relax, [0, 1], [95, 60]));
  const sliderX = interpolate(relax, [0, 1], [520, 340]);

  return (
    <svg width="660" height="400" viewBox="0 0 660 400">
      <rect x="90" y="182" width="480" height="28" rx="14" fill="#D5D5D8" />
      <rect x="90" y="182" width="270" height="28" rx="14" fill={COLORS.lightMint} opacity="0.35" />
      <rect x="440" y="182" width="130" height="28" rx="14" fill={COLORS.lightCrimson} opacity="0.35" />
      <circle cx={sliderX} cy="196" r="24" fill={pct <= 70 ? COLORS.lightMint : COLORS.lightCrimson} stroke="#FFFFFF" strokeWidth="6" />
      <text x={sliderX} y="142" textAnchor="middle" fill={pct <= 70 ? COLORS.lightMint : COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="42">
        {`${pct}%`}
      </text>
      <text x="330" y="275" textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="sans-serif" fontWeight="700" fontSize="22">
        {pct <= 70 ? "ALARM SILENCED — FLOW UNLOCKED" : "OVER-EFFORT REDLINE"}
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
    case 3:
      return <ClockSleepProp />;
    case 2:
      return <FingerTrapProp />;
    case 4:
      return <InvertedUCurveProp />;
    case 5:
      return <PeakVsCrashProp />;
    case 6:
    case 8:
      return <SplitBrainBeamProp />;
    case 7:
      return <DualProcessProp />;
    case 9:
    case 10:
      return <CalmSliderProp />;
    default:
      return null;
  }
};
