import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Midground Accent: Crimson night alarm ring around bed photo.
 */
export const Scene01NightAlarmReticle: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.1);
  return (
    <svg width="860" height="440" viewBox="0 0 860 440">
      <circle
        cx="430"
        cy="220"
        r="165"
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="3"
        strokeDasharray="12 10"
        opacity={0.55 + 0.3 * pulse}
        transform={`rotate(${frame * 0.4} 430 220)`}
      />
    </svg>
  );
};

/**
 * S02 Pure SVG: 10 green checkmarks vs 1 shouting crimson open tab.
 */
const TenVsOneProp: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.8 + 0.2 * Math.sin(frame * 0.22);

  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      {/* Left: 10 completed checkmarks */}
      {Array.from({ length: 10 }).map((_, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 120 + col * 110;
        const y = 78 + row * 56;
        return (
          <g key={idx}>
            <rect x={x} y={y} width="92" height="40" rx="10" fill="#E6F4EE" stroke={COLORS.lightMint} strokeWidth="2" />
            <text x={x + 46} y={y + 27} textAnchor="middle" fill={COLORS.lightMint} fontSize="22" fontWeight="900" fontFamily="sans-serif">
              ✓ DONE
            </text>
          </g>
        );
      })}

      {/* Right: 1 giant crimson screaming box */}
      <g transform={`scale(${0.97 + 0.03 * pulse})`} style={{ transformOrigin: "545px 200px" }}>
        <rect x="435" y="95" width="225" height="210" rx="24" fill={COLORS.lightCrimson} />
        <text x="547" y="195" textAnchor="middle" fill="#FFFFFF" fontSize="68" fontWeight="900" fontFamily="sans-serif">
          1 !
        </text>
        <text x="547" y="252" textAnchor="middle" fill="#FEE2E2" fontSize="24" fontWeight="800" fontFamily="sans-serif">
          UNDONE
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Midground Accent: Open browser tabs accent bar over laptop card.
 */
export const Scene03TabsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg width="860" height="440" viewBox="0 0 860 440">
      <rect x="130" y="34" width="160" height="44" rx="10" fill={COLORS.darkCyan} opacity="0.92" />
      <rect x="305" y="34" width="160" height="44" rx="10" fill="#1E4E79" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="480" y="34" width="180" height="44" rx="10" fill={COLORS.darkCrimson} opacity={blink} />
      <text x="570" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="sans-serif">
        ! OPEN TAB
      </text>
    </svg>
  );
};

/**
 * S04 Pure SVG: Browser tab closing cleanly into quiet waves.
 */
const TabClosedProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const closeAnim = spring({ frame: Math.max(0, frame - 260), fps, config: { damping: 14, stiffness: 120 } });
  const width = interpolate(closeAnim, [0, 1], [380, 90]);

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <rect x="190" y="120" width={width} height="130" rx="22" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="5" />
      <circle cx="245" cy="185" r="24" fill={COLORS.lightMint} />
      <text x="245" y="195" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="sans-serif">
        ✓
      </text>
      <text x="380" y="310" textAnchor="middle" fill={COLORS.lightMint} fontSize="28" fontWeight="800" fontFamily="sans-serif">
        CLOSED · QUIET MIND
      </text>
    </svg>
  );
};

/**
 * S05 Pure SVG: Glowing Red Alarm Button pulsing when halfway done.
 */
const RedAlarmButtonProp: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.22);

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <circle cx="380" cy="200" r={150 + 18 * pulse} fill={COLORS.darkCrimson} opacity={0.18 * pulse} />
      <circle cx="380" cy="200" r="118" fill="#27272A" stroke="#52525B" strokeWidth="8" />
      <circle cx="380" cy="200" r="88" fill={COLORS.darkCrimson} />
      <text x="380" y="214" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900" fontFamily="sans-serif">
        ALARM
      </text>
    </svg>
  );
};

/**
 * S06 Pure SVG: 2x Loudness Comparison Meter (Finished 1x vs Unfinished 2x).
 */
const TwiceAsLoudProp: React.FC = () => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame * 0.16) * 8;

  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      {/* Finished 1x */}
      <rect x="155" y="210" width="150" height="100" rx="16" fill="#D4D4D8" />
      <text x="230" y="268" textAnchor="middle" fill="#18181B" fontSize="34" fontWeight="800" fontFamily="sans-serif">
        1X
      </text>
      <text x="230" y="344" textAnchor="middle" fill="#525252" fontSize="20" fontWeight="700" fontFamily="sans-serif">
        FINISHED
      </text>

      {/* Unfinished 2x */}
      <rect x="445" y={100 + wave} width="180" height={210 - wave} rx="18" fill={COLORS.lightCrimson} />
      <text x="535" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="54" fontWeight="900" fontFamily="sans-serif">
        ~2X
      </text>
      <text x="535" y="344" textAnchor="middle" fill={COLORS.lightCrimson} fontSize="20" fontWeight="800" fontFamily="sans-serif">
        UNFINISHED
      </text>
    </svg>
  );
};

/**
 * S07 Pure SVG: Flashing open browser tab pinned to front of mind.
 */
const FlashingTabProp: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = 0.55 + 0.45 * Math.sin(frame * 0.25);
  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <rect x="170" y="88" width="420" height="225" rx="22" fill="#18181B" stroke={COLORS.darkCrimson} strokeWidth="5" opacity={flash} />
      <rect x="170" y="88" width="420" height="54" rx="16" fill={COLORS.darkCrimson} />
      <text x="380" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="sans-serif">
        PINNED: DON&apos;T FORGET!
      </text>
      <rect x="215" y="178" width="330" height="22" rx="8" fill="#3F3F46" />
      <rect x="215" y="220" width="240" height="22" rx="8" fill="#3F3F46" />
    </svg>
  );
};

/**
 * S08 Midground Accent: Movie night interrupted badge over messy desk photo.
 */
export const Scene08MovieInterruptBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.8 + 0.2 * Math.sin(frame * 0.14);
  return (
    <svg width="860" height="440" viewBox="0 0 860 440">
      <rect x="565" y="42" width="245" height="62" rx="16" fill={COLORS.lightCrimson} opacity={pulse} />
      <text x="687" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="sans-serif">
        TAB STILL OPEN
      </text>
    </svg>
  );
};

/**
 * S09 Hero SVG: Sticky note with concrete WHEN + WHERE plan.
 */
const StickyNotePlanProp: React.FC = () => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.05) * 4;
  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <g transform={`translate(0, ${bob})`}>
        <rect x="215" y="65" width="330" height="270" rx="16" fill="#FEF08A" stroke="#FACC15" strokeWidth="5" />
        <text x="380" y="138" textAnchor="middle" fill="#1E293B" fontSize="28" fontWeight="900" fontFamily="sans-serif">
          TOMORROW · 9:00 AM
        </text>
        <line x1="255" y1="168" x2="505" y2="168" stroke="#CA8A04" strokeWidth="3" />
        <text x="380" y="218" textAnchor="middle" fill="#1E293B" fontSize="26" fontWeight="800" fontFamily="sans-serif">
          AT MY DESK
        </text>
        <rect x="285" y="256" width="190" height="44" rx="12" fill={COLORS.lightMint} />
        <text x="380" y="286" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="sans-serif">
          10 SEC PLAN ✓
        </text>
      </g>
    </svg>
  );
};

/**
 * S10 Pure SVG: All open tabs closed cleanly with cyan glow.
 */
const TabClosedFinalProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 200), fps, config: { damping: 14, stiffness: 120 } });
  const ringScale = interpolate(pop, [0, 1], [0.85, 1]);

  return (
    <svg width="760" height="400" viewBox="0 0 760 400">
      <g transform={`scale(${ringScale})`} style={{ transformOrigin: "380px 200px" }}>
        <circle cx="380" cy="190" r="115" fill="none" stroke={COLORS.darkResolutionCyan} strokeWidth="6" />
        <path
          d="M332,192 L366,226 L432,154"
          fill="none"
          stroke={COLORS.darkResolutionCyan}
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="380" y="346" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontSize="26" fontWeight="800" fontFamily="sans-serif">
          TAB CLOSED · REST EASY
        </text>
      </g>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01NightAlarmReticle />;
    case 2:
      return <TenVsOneProp />;
    case 3:
      return <Scene03TabsOverlay />;
    case 4:
      return <TabClosedProp />;
    case 5:
      return <RedAlarmButtonProp />;
    case 6:
      return <TwiceAsLoudProp />;
    case 7:
      return <FlashingTabProp />;
    case 8:
      return <Scene08MovieInterruptBadge />;
    case 9:
      return <StickyNotePlanProp />;
    case 10:
      return <TabClosedFinalProp />;
    default:
      return <TabClosedFinalProp />;
  }
};
