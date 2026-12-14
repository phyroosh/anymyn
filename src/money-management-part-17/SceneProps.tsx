import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Pure SVG: Giant Red "50% OFF" Tag Flipping Into "-$50 LOST" Stamp.
 */
const FakeWinHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: Math.max(0, frame - 372), fps, config: { damping: 11, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.05) * 4;
  const isLost = frame >= 370;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${230 + floatY})`}>
        <rect
          x="-270"
          y="-130"
          width="540"
          height="260"
          rx="26"
          fill={isLost ? "#260B0E" : "#301014"}
          stroke={COLORS.darkCrimson}
          strokeWidth="5"
        />
        <circle cx="-215" cy="0" r="18" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
        <g opacity={isLost ? 0.14 : 1}>
          <text
            x="18"
            y="-22"
            textAnchor="middle"
            fill={COLORS.darkSecondary}
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="24"
          >
            BIG STORE DEAL
          </text>
          <text
            x="18"
            y="58"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="82"
          >
            50% OFF
          </text>
        </g>

        <g
          transform={`rotate(-10) scale(${0.8 + 0.2 * stamp})`}
          opacity={isLost ? 0.25 + 0.75 * stamp : 0}
        >
          <rect x="-175" y="-50" width="350" height="100" rx="16" fill="rgba(211,47,47,0.96)" stroke="#FFFFFF" strokeWidth="5" />
          <text x="0" y="16" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="46">
            -$50 GONE!
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S02 Midground / Fallback: Calm $50 Price Tag Badge Beside Jacket Cutout.
 */
export const Scene02JacketPriceOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgePop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 135 } });
  const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 235) scale(${pulse})`}>
        <circle cx="0" cy="0" r="185" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="12 10" />
        <ellipse cx="0" cy="175" rx="200" ry="18" fill="rgba(25,25,25,0.10)" />
      </g>
      <g transform={`translate(165, 215) scale(${0.88 + 0.12 * badgePop})`}>
        <rect x="-82" y="-56" width="164" height="112" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        <text x="0" y="-12" textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="18">
          REAL PRICE
        </text>
        <text x="0" y="34" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="44">
          $50
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: Fake $100 Sticker Slapped Over $50 & Crossed Out With Crimson X.
 */
const CrossedOutStickerProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tagSlap = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 12, stiffness: 140 } });
  const crossProgress = interpolate(frame, [245, 275], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const floatY = Math.sin(frame * 0.05) * 4;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${230 + floatY})`}>
        {/* Real $50 card on right */}
        <rect x="45" y="-110" width="245" height="220" rx="24" fill="#FFFFFF" stroke={COLORS.accentSecondary} strokeWidth="4" />
        <text x="167" y="-36" textAnchor="middle" fill="#525252" fontFamily="sans-serif" fontWeight="800" fontSize="22">
          SALE PRICE
        </text>
        <text x="167" y="45" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="82">
          $50
        </text>

        {/* Inflated $100 sticker on left */}
        <g transform={`translate(-165, 0) scale(${0.86 + 0.14 * tagSlap})`}>
          <rect x="-135" y="-110" width="270" height="220" rx="24" fill="#142920" stroke="#FCA5A5" strokeWidth="4" />
          <text x="0" y="-36" textAnchor="middle" fill="#FCA5A5" fontFamily="sans-serif" fontWeight="800" fontSize="22">
            FAKE "WAS"
          </text>
          <text x="0" y="45" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="82">
            $100
          </text>
          <line
            x1="-95"
            y1="-65"
            x2={-95 + 190 * crossProgress}
            y2={-65 + 130 * crossProgress}
            stroke={COLORS.darkCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            opacity={crossProgress > 0 ? 1 : 0}
          />
          <line
            x1="95"
            y1="-65"
            x2={95 - 190 * crossProgress}
            y2={-65 + 130 * crossProgress}
            stroke={COLORS.darkCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            opacity={crossProgress > 0 ? 1 : 0}
          />
        </g>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: Brain Illusion "+$50 SAVED?" Flipping to "$0 SAVED".
 */
const BrainIllusionProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flipPop = spring({ frame: Math.max(0, frame - 215), fps, config: { damping: 12, stiffness: 135 } });
  const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 230) scale(${pulse})`}>
        <circle cx="0" cy="0" r="165" fill="rgba(0,229,255,0.08)" stroke={COLORS.darkCyan} strokeWidth="3" />
        <rect x="-200" y="-96" width="400" height="192" rx="28" fill="#101820" stroke={COLORS.darkCyan} strokeWidth="5" />
        <text x="0" y="-20" textAnchor="middle" fill={COLORS.darkSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="24">
          BRAIN SCOREBOARD
        </text>
        <text x="0" y="54" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="72">
          +$50 WIN?
        </text>
        <g transform={`rotate(-7) scale(${0.84 + 0.16 * flipPop})`} opacity={frame >= 215 ? 0.3 + 0.7 * flipPop : 0}>
          <rect x="-150" y="-42" width="300" height="84" rx="14" fill="rgba(211,47,47,0.95)" stroke="#FFFFFF" strokeWidth="4" />
          <text x="0" y="14" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="38">
            ILLUSION!
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S05 Midground / Fallback: Falling -$50 Coin Badge Around Piggy Bank Cutout.
 */
export const Scene05PiggyLossOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = interpolate(frame, [280, 360], [0, 46], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform="translate(450, 235)">
        <circle cx="0" cy="0" r="185" fill="rgba(211,47,47,0.07)" stroke={COLORS.lightCrimson} strokeWidth="3" strokeDasharray="12 10" />
        <ellipse cx="0" cy="175" rx="210" ry="18" fill="rgba(25,25,25,0.10)" />
      </g>
      <g transform={`translate(175, ${200 + dropY})`}>
        <circle cx="0" cy="0" r="54" fill={COLORS.lightCrimson} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="12" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="30">
          -$50
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: Two Crossed Impulse Deals Turning Into $20,655 10-Year Curve.
 */
const TenYearSnowballProp: React.FC = () => {
  const frame = useCurrentFrame();
  const drawProgress = interpolate(frame, [260, 460], [0.22, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pathLen = 580;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect x="95" y="45" width="710" height="370" rx="28" fill="rgba(4,40,26,0.72)" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
      <text x="150" y="108" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="24">
        $100/MO INVESTED (10 YEARS)
      </text>
      <line x1="150" y1="350" x2="750" y2="350" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
      <path
        d="M 155 340 C 330 332, 515 276, 738 118"
        fill="none"
        stroke={COLORS.darkMonitorGlow}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - drawProgress)}
      />
      <circle cx="738" cy="118" r="14" fill={COLORS.darkResolutionCyan} />
      <text x="580" y="295" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="48">
        $20,655
      </text>
    </svg>
  );
};

/**
 * S07 Foreground Overlay: Clean Shield Card Covering the Red Tag.
 */
export const Scene07CoverTagOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slideIn = spring({ frame: Math.max(0, frame - 200), fps, config: { damping: 14, stiffness: 120 } });
  const shieldX = interpolate(slideIn, [0, 1], [180, 0]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(${450 + shieldX}, 225)`} opacity={frame >= 180 ? 0.2 + 0.8 * slideIn : 0}>
        <rect x="-150" y="-92" width="300" height="184" rx="24" fill="rgba(8,91,58,0.92)" stroke={COLORS.darkCyan} strokeWidth="4" />
        <text x="0" y="-14" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="800" fontSize="22">
          HIDE STICKER
        </text>
        <text x="0" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="40">
          NO SALE?
        </text>
      </g>
    </svg>
  );
};

/**
 * S08 Midground / Fallback: Clean 24-Hour Cool-Off Ring Behind Stopwatch Cutout.
 */
export const Scene08CoolOffOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 12, stiffness: 135 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform="translate(450, 235)">
        <circle cx="0" cy="0" r="185" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="10 10" />
      </g>
      <g transform={`translate(185, 220) scale(${0.86 + 0.14 * cardPop})`} opacity={0.55 + 0.45 * cardPop}>
        <rect x="-95" y="-44" width="190" height="88" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        <text x="0" y="12" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="34">
          24 HRS
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: $50 Safely Kept In Your Own Pocket + Educational Disclaimer.
 */
const BackOnShelfProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgePop = spring({ frame: Math.max(0, frame - 95), fps, config: { damping: 12, stiffness: 120 } });
  const glowScale = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 205) scale(${glowScale})`}>
        <circle cx="0" cy="0" r="168" fill="rgba(56,225,229,0.08)" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
        <rect x="-185" y="-102" width="370" height="204" rx="26" fill="#0F1F24" stroke={COLORS.darkResolutionCyan} strokeWidth="5" />
        <text x="0" y="-28" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="54">
          +$50 KEPT
        </text>
        <g transform={`scale(${0.88 + 0.12 * badgePop})`}>
          <rect x="-134" y="8" width="268" height="58" rx="28" fill={COLORS.darkMint} />
          <text x="0" y="46" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
            BACK ON SHELF
          </text>
        </g>
      </g>
      <text
        x="450"
        y="435"
        textAnchor="middle"
        fill="rgba(255,255,255,0.62)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="19"
      >
        Educational info only • Not individual financial or investment advice
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <FakeWinHookProp />;
    case 2:
      return <Scene02JacketPriceOverlay />;
    case 3:
      return <CrossedOutStickerProp />;
    case 4:
      return <BrainIllusionProp />;
    case 5:
      return <Scene05PiggyLossOverlay />;
    case 6:
      return <TenYearSnowballProp />;
    case 7:
      return <Scene07CoverTagOverlay />;
    case 8:
      return <Scene08CoolOffOverlay />;
    case 9:
      return <BackOnShelfProp />;
    default:
      return <FakeWinHookProp />;
  }
};
