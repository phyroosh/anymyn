import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Pure SVG: Two Identical Houses — Left Clean Mint Key vs Right +$100,000 Crimson Weight.
 */
const SameHouseHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 255), fps, config: { damping: 11, stiffness: 145 } });
  const scorePop = spring({ frame: Math.max(0, frame - 404), fps, config: { damping: 13, stiffness: 130 } });
  const floatY = Math.sin(frame * 0.05) * 4;

  const drawHouse = (x: number, y: number, strokeCol: string, badgeCol: string) => (
    <g transform={`translate(${x}, ${y})`}>
      <polygon points="0,-95 -115,0 115,0" fill="#14181A" stroke={strokeCol} strokeWidth="5" strokeLinejoin="round" />
      <rect x="-92" y="0" width="184" height="128" rx="10" fill="#101315" stroke={strokeCol} strokeWidth="4" />
      <rect x="-24" y="48" width="48" height="80" rx="6" fill={badgeCol} opacity="0.25" stroke={strokeCol} strokeWidth="3" />
      <rect x="-70" y="26" width="32" height="32" rx="4" fill={badgeCol} opacity="0.2" stroke={strokeCol} strokeWidth="2.5" />
      <rect x="38" y="26" width="32" height="32" rx="4" fill={badgeCol} opacity="0.2" stroke={strokeCol} strokeWidth="2.5" />
    </g>
  );

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <line x1="90" y1="392" x2="810" y2="392" stroke="#2D3338" strokeWidth="4" strokeLinecap="round" />

      {/* Left Neighbor House (High Trust) */}
      <g transform={`translate(0, ${floatY * 0.5})`}>
        {drawHouse(265, 255, COLORS.darkMint, COLORS.darkMint)}
        <g transform="translate(265, 110)">
          <rect x="-78" y="-26" width="156" height="52" rx="14" fill="#0B2E20" stroke={COLORS.darkMint} strokeWidth="3" />
          <text x="0" y="8" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="26">
            780 SCORE
          </text>
        </g>
      </g>

      {/* Right Neighbor House (Low Trust + $100K Weight) */}
      <g transform={`translate(0, ${-floatY * 0.4})`}>
        {drawHouse(635, 255, COLORS.darkCrimson, COLORS.darkCrimson)}
        <g
          transform={`translate(635, ${interpolate(slam, [0, 1], [65, 108])}) scale(${0.86 + 0.14 * slam})`}
          opacity={0.35 + 0.65 * slam}
        >
          <rect x="-108" y="-32" width="216" height="64" rx="14" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="29">
            +$100,000
          </text>
        </g>
      </g>

      {/* 3-Digit Question Badge */}
      <g transform={`translate(450, 74) scale(${0.88 + 0.12 * scorePop})`} opacity={0.45 + 0.55 * scorePop}>
        <rect x="-82" y="-24" width="164" height="48" rx="24" fill="#0D2028" stroke={COLORS.darkCyan} strokeWidth="3" />
        <text x="0" y="8" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="24">
          3 DIGITS: ???
        </text>
      </g>
    </svg>
  );
};

/**
 * S02 Midground / Fallback: Clean Pedestal Ring & Trust Halo Behind Shiny Bike Cutout.
 */
export const Scene02BikeTrustOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 235) scale(${pulse})`}>
        <circle cx="0" cy="0" r="185" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="12 10" />
        <ellipse cx="0" cy="148" rx="220" ry="22" fill="rgba(25,25,25,0.10)" />
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: Clean Spotless Bike Wheel Morphing to Muddy Wheel with NO WAY Stamp.
 */
const SpotlessVsMuddyWheelProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: Math.max(0, frame - 260), fps, config: { damping: 12, stiffness: 120 } });
  const stamp = spring({ frame: Math.max(0, frame - 400), fps, config: { damping: 11, stiffness: 150 } });
  const spin = interpolate(frame, [0, 250], [0, 220], { extrapolateRight: "clamp" });

  const cleanOp = 1 - flip * 0.65;
  const mudOp = flip;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left Clean Wheel */}
      <g transform={`translate(${interpolate(flip, [0, 1], [450, 275])}, 235)`} opacity={cleanOp}>
        <g transform={`rotate(${spin})`}>
          <circle cx="0" cy="0" r="126" fill="rgba(255,255,255,0.12)" stroke={COLORS.darkMonitorGlow} strokeWidth="10" />
          {[0, 45, 90, 135].map((deg) => (
            <line key={deg} x1="-118" y1="0" x2="118" y2="0" stroke="#C8E6D9" strokeWidth="3" transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="22" fill={COLORS.darkMonitorGlow} />
        </g>
        <g transform="translate(0, -155)">
          <rect x="-78" y="-20" width="156" height="40" rx="12" fill={COLORS.darkMonitorGlow} />
          <text x="0" y="8" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="22">
            SPOTLESS
          </text>
        </g>
      </g>

      {/* Right Muddy Wheel */}
      <g transform={`translate(625, 235) scale(${0.75 + 0.25 * mudOp})`} opacity={0.18 + 0.82 * mudOp}>
        <circle cx="0" cy="0" r="126" fill="rgba(211,47,47,0.18)" stroke={COLORS.darkCrimson} strokeWidth="10" strokeDasharray="24 8" />
        <path d="M -90 40 Q -35 80 15 35 Q 55 95 95 45 L 70 110 L -75 110 Z" fill="#5D4037" opacity="0.9" />
        <circle cx="-40" cy="-35" r="18" fill="#5D4037" />
        <circle cx="48" cy="-15" r="14" fill="#5D4037" />
        <g transform={`rotate(-12) scale(${0.85 + 0.15 * stamp})`} opacity={0.25 + 0.75 * stamp}>
          <rect x="-94" y="-32" width="188" height="64" rx="12" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="4" />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="30">
            NO WAY!
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: 3-Digit Credit Score Dial (300 Crimson -> 780 Cyan).
 */
const CreditScoreDialProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sweep = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14, stiffness: 80 } });
  const needleDeg = interpolate(sweep, [0, 1], [-80, 62]);
  const scoreNum = Math.round(interpolate(sweep, [0, 1], [540, 780]));

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform="translate(450, 315)">
        {/* Gauge Arcs */}
        <path d="M -200 0 A 200 200 0 0 1 -70 -187" fill="none" stroke={COLORS.darkCrimson} strokeWidth="26" strokeLinecap="round" />
        <path d="M -52 -192 A 200 200 0 0 1 60 -190" fill="none" stroke={COLORS.darkMonitorGlow} strokeWidth="26" strokeLinecap="round" />
        <path d="M 78 -184 A 200 200 0 0 1 200 0" fill="none" stroke={COLORS.darkCyan} strokeWidth="26" strokeLinecap="round" />

        {/* Needle */}
        <g transform={`rotate(${needleDeg})`}>
          <polygon points="-10,0 10,0 0,-168" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="24" fill="#10181C" stroke={COLORS.darkCyan} strokeWidth="6" />
        </g>

        {/* Numeric Score Readout */}
        <text x="0" y="68" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="66">
          {scoreNum}
        </text>
      </g>
    </svg>
  );
};

/**
 * S05 Foreground Overlay / Fallback: Crimson LATE! Stamp & Mud Drop Over Calendar.
 */
export const Scene05LateBillOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampPop = spring({ frame: Math.max(0, frame - 175), fps, config: { damping: 10, stiffness: 165 } });
  const mudPop = spring({ frame: Math.max(0, frame - 275), fps, config: { damping: 12, stiffness: 120 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Fallback Calendar Card Frame when no photo */}
      <rect x="250" y="55" width="400" height="310" rx="20" fill="rgba(255,255,255,0.08)" stroke="rgba(211,47,47,0.35)" strokeWidth="3" />

      {/* LATE Stamp */}
      <g
        transform={`translate(450, 210) rotate(-14) scale(${0.75 + 0.25 * stampPop})`}
        opacity={0.35 + 0.65 * stampPop}
      >
        <rect x="-135" y="-44" width="270" height="88" rx="14" fill="rgba(211,47,47,0.92)" stroke="#FFFFFF" strokeWidth="5" />
        <text x="0" y="14" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="42">
          1 LATE BILL
        </text>
      </g>

      {/* Mud Splatter Drops */}
      <g opacity={mudPop}>
        <circle cx="290" cy="300" r="22" fill="#5D4037" />
        <circle cx="605" cy="145" r="18" fill="#5D4037" />
        <circle cx="570" cy="315" r="26" fill="#5D4037" />
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: $100 Card Limit Meter Racing Up to $95 Edge Warning.
 */
const HundredDollarEdgeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fillProg = spring({ frame: Math.max(0, frame - 210), fps, config: { damping: 14, stiffness: 75 } });
  const spendAmt = Math.round(interpolate(fillProg, [0, 1], [12, 95]));
  const barWidth = interpolate(fillProg, [0, 1], [68, 535]);
  const isDanger = spendAmt >= 50;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Bank Card Chassis */}
      <rect x="130" y="70" width="640" height="310" rx="28" fill="#063B25" stroke={isDanger ? COLORS.darkCrimson : COLORS.accentSecondary} strokeWidth="5" />
      <rect x="175" y="112" width="76" height="54" rx="10" fill={COLORS.darkMonitorGlow} opacity="0.88" />
      <text x="720" y="150" textAnchor="end" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="34">
        $100 LIMIT
      </text>

      {/* Usage Gauge */}
      <rect x="170" y="232" width="560" height="58" rx="29" fill="#032417" stroke="rgba(255,255,255,0.28)" strokeWidth="3" />
      <rect
        x="176"
        y="238"
        width={barWidth}
        height="46"
        rx="23"
        fill={isDanger ? COLORS.darkCrimson : COLORS.darkMint}
      />

      {/* Amount Callout */}
      <text x="450" y="344" textAnchor="middle" fill={isDanger ? "#FFD2D2" : COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="34">
        SPENT: ${spendAmt} / $100
      </text>
    </svg>
  );
};

/**
 * S07 Pure SVG: Electric Cyan Cheat Code Boost + 2 Habit Slots.
 */
const TwoHabitsBoostProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop1 = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 130 } });
  const pop2 = spring({ frame: Math.max(0, frame - 175), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame * 0.06) * 5;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${225 + floatY})`}>
        {/* Glowing Cyan Ring */}
        <circle cx="0" cy="0" r="155" fill="#0B1920" stroke={COLORS.darkCyan} strokeWidth="6" />
        <path
          d="M -65 35 L -15 -15 L 20 15 L 75 -55"
          fill="none"
          stroke={COLORS.darkCyan}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points="75,-55 44,-52 68,-26" fill={COLORS.darkCyan} />

        {/* Two Habit Pill Badges */}
        <g transform={`translate(-225, 0) scale(${0.8 + 0.2 * pop1})`} opacity={0.4 + 0.6 * pop1}>
          <circle cx="0" cy="0" r="46" fill="#0D2D20" stroke={COLORS.darkMint} strokeWidth="4" />
          <text x="0" y="13" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="38">
            1
          </text>
        </g>
        <g transform={`translate(225, 0) scale(${0.8 + 0.2 * pop2})`} opacity={0.3 + 0.7 * pop2}>
          <circle cx="0" cy="0" r="46" fill="#0D2D20" stroke={COLORS.darkMint} strokeWidth="4" />
          <text x="0" y="13" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="38">
            2
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S08 Foreground / Fallback: Notification Bell + Green < $10 Safe Bar Over Smartphone Cutout.
 */
export const Scene08PhoneSafeOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bellPop = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 12, stiffness: 140 } });
  const barPop = spring({ frame: Math.max(0, frame - 230), fps, config: { damping: 13, stiffness: 130 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left Floating Card: Phone Reminder */}
      <g transform={`translate(215, 165) scale(${0.85 + 0.15 * bellPop})`} opacity={0.55 + 0.45 * bellPop}>
        <rect x="-125" y="-54" width="250" height="108" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        <circle cx="-78" cy="0" r="24" fill={COLORS.lightMint} />
        <text x="-78" y="8" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="24">
          1
        </text>
        <text x="26" y="-6" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="21">
          BILL PAID
        </text>
        <text x="26" y="22" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="800" fontSize="18">
          ON TIME
        </text>
      </g>

      {/* Bottom Right Floating Card: < $10 / $100 Safe Gauge */}
      <g transform={`translate(685, 295) scale(${0.82 + 0.18 * barPop})`} opacity={0.3 + 0.7 * barPop}>
        <rect x="-130" y="-56" width="260" height="112" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        <text x="0" y="-14" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="24">
          $9 / $100
        </text>
        <rect x="-95" y="10" width="190" height="24" rx="12" fill="#E0E0E0" />
        <rect x="-95" y="10" width="26" height="24" rx="12" fill={COLORS.lightMint} />
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Glowing A+ Trust Card Shield Unlocking $100,000 Saved.
 */
const GlowingDealsResolutionProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 100 } });
  const glowScale = 1 + Math.sin(frame * 0.08) * 0.035;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 230) scale(${glowScale * (0.9 + 0.1 * pop)})`}>
        <circle cx="0" cy="0" r="175" fill="rgba(56,225,229,0.08)" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
        <rect x="-175" y="-108" width="350" height="216" rx="26" fill="#0F1F24" stroke={COLORS.darkResolutionCyan} strokeWidth="5" />
        <text x="0" y="-26" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="54">
          TRUST: A+
        </text>
        <rect x="-122" y="16" width="244" height="52" rx="26" fill={COLORS.darkMint} />
        <text x="0" y="50" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          $100,000 SAVED
        </text>
      </g>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <SameHouseHookProp />;
    case 2:
      return <Scene02BikeTrustOverlay />;
    case 3:
      return <SpotlessVsMuddyWheelProp />;
    case 4:
      return <CreditScoreDialProp />;
    case 5:
      return <Scene05LateBillOverlay />;
    case 6:
      return <HundredDollarEdgeProp />;
    case 7:
      return <TwoHabitsBoostProp />;
    case 8:
      return <Scene08PhoneSafeOverlay />;
    case 9:
      return <GlowingDealsResolutionProp />;
    default:
      return <SameHouseHookProp />;
  }
};
