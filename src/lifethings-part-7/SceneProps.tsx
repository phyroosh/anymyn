import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Pure SVG: Lumpy Folded Frog vs Shiny Factory Toy Tilting 5x.
 */
const LumpyFrogHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tilt = spring({ frame: Math.max(0, frame - 205), fps, config: { damping: 12, stiffness: 120 } });
  const angle = interpolate(tilt, [0, 1], [-4, -14]);
  const floatY = Math.sin(frame * 0.05) * 4;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${255 + floatY})`}>
        {/* Scale Beam */}
        <polygon points="0,45 -32,125 32,125" fill="#1F2937" stroke={COLORS.darkCyan} strokeWidth="4" />
        <g transform={`rotate(${angle})`}>
          <line x1="-220" y1="0" x2="220" y2="0" stroke={COLORS.darkCyan} strokeWidth="8" strokeLinecap="round" />

          {/* Left: Lumpy DIY Frog Badge (Heavier / 5x) */}
          <g transform="translate(-195, -80)">
            <rect x="-105" y="-58" width="210" height="116" rx="20" fill="#0B2E20" stroke={COLORS.darkMint} strokeWidth="5" />
            <polygon points="-28,16 0,-28 28,16" fill={COLORS.darkMint} />
            <polygon points="-42,26 -14,-10 12,26" fill="#34D399" opacity="0.85" />
            <text x="0" y="48" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
              5× VALUE
            </text>
          </g>

          {/* Right: Neat Store Toy */}
          <g transform="translate(195, -70)">
            <rect x="-95" y="-52" width="190" height="104" rx="18" fill="#18181B" stroke={COLORS.darkSecondary} strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" fill={COLORS.darkSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="22">
              STORE TOY
            </text>
            <text x="0" y="28" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
              1×
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
};

/**
 * S02 Midground / Fallback: Halo & Group Counter Behind Origami Frog Cutout.
 */
export const Scene02OrigamiOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 235) scale(${pulse})`}>
        <circle cx="0" cy="0" r="185" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="12 10" />
        <ellipse cx="0" cy="148" rx="210" ry="20" fill="rgba(25,25,25,0.10)" />
      </g>
      <g transform="translate(175, 225)">
        <rect x="-82" y="-42" width="164" height="84" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="24">
          2 GROUPS
        </text>
        <text x="0" y="26" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="800" fontSize="19">
          FOLDING TEST
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: Outside Judges ($0.05) vs Builders (5x = $0.27!).
 */
const FiveCentsVsFiveXProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const jump = spring({ frame: Math.max(0, frame - 578), fps, config: { damping: 11, stiffness: 130 } });
  const barH = interpolate(jump, [0, 1], [34, 210]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <line x1="150" y1="360" x2="750" y2="360" stroke="rgba(255,255,255,0.28)" strokeWidth="4" />

      {/* Left Bar: Outside Judges $0.05 */}
      <g transform="translate(300, 360)">
        <rect x="-78" y="-38" width="156" height="38" rx="10" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3" />
        <text x="0" y="-58" textAnchor="middle" fill="#FCA5A5" fontFamily="sans-serif" fontWeight="900" fontSize="34">
          $0.05
        </text>
        <text x="0" y="38" textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="22">
          OUTSIDERS
        </text>
      </g>

      {/* Right Bar: Builders 5x Higher ($0.27) */}
      <g transform="translate(600, 360)">
        <rect x="-78" y={-barH} width="156" height={barH} rx="12" fill={COLORS.darkMint} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y={-barH - 22} textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="42">
          5× ($0.27)
        </text>
        <text x="0" y="38" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          BUILDERS
        </text>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: Effort Spark Connecting Brain Gear to Heart + Crooked Outline.
 */
const BrainLovesEffortProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const heartPop = spring({ frame: Math.max(0, frame - 290), fps, config: { damping: 11, stiffness: 140 } });
  const floatY = Math.sin(frame * 0.06) * 5;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${225 + floatY})`}>
        <circle cx="-170" cy="0" r="95" fill="#0B1920" stroke={COLORS.darkCyan} strokeWidth="5" />
        <text x="-170" y="10" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="28">
          YOUR SWEAT
        </text>

        <line x1="-65" y1="0" x2="65" y2="0" stroke={COLORS.darkMonitorGlow} strokeWidth="8" strokeDasharray="14 10" />

        <g transform={`translate(170, 0) scale(${0.86 + 0.14 * heartPop})`}>
          <circle cx="0" cy="0" r="95" fill="#0F261C" stroke={COLORS.darkMint} strokeWidth="5" />
          <path
            d="M 0 38 C -45 8 -58 -24 -32 -42 C -14 -54 0 -36 0 -24 C 0 -36 14 -54 32 -42 C 58 -24 45 8 0 38 Z"
            fill={COLORS.darkMint}
          />
        </g>
      </g>
    </svg>
  );
};

/**
 * S05 Midground / Fallback: Giant Gold Star Badge Behind Block Castle Cutout.
 */
export const Scene05GoldStarOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const starPop = spring({ frame: Math.max(0, frame - 480), fps, config: { damping: 10, stiffness: 155 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform="translate(450, 235)">
        <circle cx="0" cy="0" r="185" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="10 10" />
      </g>
      <g transform={`translate(185, 195) scale(${0.82 + 0.18 * starPop})`} opacity={0.45 + 0.55 * starPop}>
        <polygon
          points="0,-64 18,-20 66,-18 28,12 42,58 0,32 -42,58 -28,12 -66,-18 -18,-20"
          fill="#F59E0B"
          stroke="#191919"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: Glowing Superpower Medallion (2 Real Rules).
 */
const SuperpowerPivotProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 130 } });
  const pulse = 1 + Math.sin(frame * 0.08) * 0.04;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 225) scale(${pulse * (0.88 + 0.12 * pop)})`}>
        <circle cx="0" cy="0" r="158" fill="#0F2A44" stroke={COLORS.darkCyan} strokeWidth="6" />
        <polygon points="10,-72 -38,10 2,10 -12,74 42,-12 0,-12" fill={COLORS.darkMonitorGlow} />
      </g>
    </svg>
  );
};

/**
 * S07 Midground / Fallback: Build 1 Tiny Piece Pill Over Cooking Photo Card.
 */
export const Scene07CookingCardOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgePop = spring({ frame: Math.max(0, frame - 320), fps, config: { damping: 12, stiffness: 130 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect x="190" y="55" width="520" height="330" rx="24" fill="rgba(255,255,255,0.06)" stroke="rgba(34,160,107,0.40)" strokeWidth="3" />
      <g transform={`translate(450, 315) scale(${0.86 + 0.14 * badgePop})`} opacity={0.65 + 0.35 * badgePop}>
        <rect x="-185" y="-36" width="370" height="72" rx="18" fill={COLORS.darkMint} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          DIY 1 TINY PIECE = CARE
        </text>
      </g>
    </svg>
  );
};

/**
 * S08 Pure SVG: Crimson Warning Card (Effort ≠ Great Idea).
 */
const EffortTrapWarningProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: Math.max(0, frame - 260), fps, config: { damping: 11, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.06) * 4;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${230 + floatY})`}>
        <rect x="-250" y="-128" width="500" height="256" rx="24" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="6" />
        <text x="0" y="-32" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="42">
          HARD WORK
        </text>
        <g transform={`scale(${0.86 + 0.14 * stamp})`}>
          <rect x="-155" y="12" width="310" height="72" rx="16" fill={COLORS.lightCrimson} />
          <text x="0" y="59" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="34">
            ≠ GREAT IDEA
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Balanced Pocket Rule Medallion + Educational Disclaimer.
 */
const LumpyFrogPocketRuleProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 140), fps, config: { damping: 13, stiffness: 110 } });
  const glowScale = 1 + Math.sin(frame * 0.07) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 200) scale(${glowScale})`}>
        <circle cx="0" cy="0" r="168" fill="rgba(56,225,229,0.08)" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
        <rect x="-195" y="-96" width="390" height="192" rx="26" fill="#0F1F24" stroke={COLORS.darkResolutionCyan} strokeWidth="5" />
        <text x="0" y="-22" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="32">
          1. BUILD A LITTLE
        </text>
        <g transform={`scale(${0.9 + 0.1 * pop})`}>
          <rect x="-155" y="14" width="310" height="54" rx="26" fill={COLORS.darkMint} />
          <text x="0" y="50" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="27">
            2. ASK A FRIEND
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
        Educational content only • Psychology & self-improvement insights
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <LumpyFrogHookProp />;
    case 2:
      return <Scene02OrigamiOverlay />;
    case 3:
      return <FiveCentsVsFiveXProp />;
    case 4:
      return <BrainLovesEffortProp />;
    case 5:
      return <Scene05GoldStarOverlay />;
    case 6:
      return <SuperpowerPivotProp />;
    case 7:
      return <Scene07CookingCardOverlay />;
    case 8:
      return <EffortTrapWarningProp />;
    case 9:
      return <LumpyFrogPocketRuleProp />;
    default:
      return <LumpyFrogHookProp />;
  }
};
