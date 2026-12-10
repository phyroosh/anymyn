import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Pure SVG: $3,000 Tax Refund Check Turning Into Crimson TRICKED Stamp.
 */
const TaxRefundHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: Math.max(0, frame - 434), fps, config: { damping: 11, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.05) * 4;
  const isTricked = frame >= 261;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${230 + floatY})`}>
        {/* Check Body */}
        <rect
          x="-280"
          y="-135"
          width="560"
          height="270"
          rx="22"
          fill="#0F261C"
          stroke={isTricked ? COLORS.darkCrimson : COLORS.darkMint}
          strokeWidth="5"
        />
        <rect x="-240" y="-95" width="180" height="28" rx="8" fill="rgba(255,255,255,0.12)" />
        <text x="-240" y="-42" fill={COLORS.darkSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="22">
          IRS TAX REFUND
        </text>
        <text
          x="0"
          y="40"
          textAnchor="middle"
          fill={isTricked ? "#FCA5A5" : COLORS.darkMint}
          fontFamily="sans-serif"
          fontWeight="900"
          fontSize="78"
        >
          $3,000
        </text>
        <line x1="-220" y1="86" x2="220" y2="86" stroke="rgba(255,255,255,0.22)" strokeWidth="3" />

        {/* TRICKED! Stamp */}
        <g
          transform={`rotate(-11) scale(${0.78 + 0.22 * stamp})`}
          opacity={frame >= 261 ? 0.25 + 0.75 * stamp : 0}
        >
          <rect x="-158" y="-46" width="316" height="92" rx="14" fill="rgba(211,47,47,0.94)" stroke="#FFFFFF" strokeWidth="5" />
          <text x="0" y="15" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="42">
            FREE LOAN!
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S02 Midground / Fallback: $60/Friday Coins + Halo Behind Piggy Bank Cutout.
 */
export const Scene02FridayCoinsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 235) scale(${pulse})`}>
        <circle cx="0" cy="0" r="185" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="12 10" />
        <ellipse cx="0" cy="155" rx="210" ry="20" fill="rgba(25,25,25,0.10)" />
      </g>
      {/* Left Weekly Coin Stack */}
      <g transform="translate(170, 225)">
        <circle cx="0" cy="0" r="48" fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="11" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="30">
          $60
        </text>
        <text x="0" y="80" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="800" fontSize="20">
          EVERY FRI
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: $3,000 Returned Flatly Beside Empty 0 COOKIES Jar.
 */
const ZeroCookiesTradeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const jarPop = spring({ frame: Math.max(0, frame - 195), fps, config: { damping: 12, stiffness: 130 } });
  const stamp = spring({ frame: Math.max(0, frame - 448), fps, config: { damping: 11, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.05) * 4;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left Cash Stack ($3,000) */}
      <g transform={`translate(275, ${175 + floatY * 0.5})`}>
        <rect x="-135" y="-82" width="270" height="164" rx="20" fill="#063F28" stroke={COLORS.darkMonitorGlow} strokeWidth="5" />
        <text x="0" y="-14" textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="22">
          YOUR OWN CASH
        </text>
        <text x="0" y="42" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="54">
          $3,000
        </text>
      </g>

      {/* Right Empty Cookie Jar */}
      <g transform={`translate(625, ${180 - floatY * 0.4}) scale(${0.86 + 0.14 * jarPop})`}>
        <rect x="-56" y="-118" width="112" height="26" rx="10" fill={COLORS.darkCrimson} />
        <rect x="-112" y="-88" width="224" height="186" rx="34" fill="rgba(255,255,255,0.08)" stroke="#FFFFFF" strokeWidth="5" />
        <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="60">
          0
        </text>
        <text x="0" y="54" textAnchor="middle" fill="#FCA5A5" fontFamily="sans-serif" fontWeight="900" fontSize="25">
          COOKIES
        </text>
      </g>

      {/* BAD TRADE Stamp cleanly positioned below both cards */}
      <g transform={`translate(450, 365) rotate(-5) scale(${0.84 + 0.16 * stamp})`} opacity={frame >= 318 ? 0.35 + 0.65 * stamp : 0}>
        <rect x="-152" y="-40" width="304" height="80" rx="14" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="13" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="36">
          BAD TRADE!
        </text>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: IRS $3,366 Avg Check Morphing Into Your Own Paycheck Coming Late.
 */
const PaycheckLateProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const latePop = spring({ frame: Math.max(0, frame - 180), fps, config: { damping: 12, stiffness: 125 } });
  const drift = interpolate(frame, [0, 340], [-14, 14]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(${450 + drift * 0.3}, 230)`}>
        <rect x="-270" y="-128" width="540" height="256" rx="24" fill="#0B1920" stroke={COLORS.darkCyan} strokeWidth="5" />
        <text x="0" y="-44" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="34">
          AVG US REFUND: $3,366
        </text>
        <line x1="-210" y1="-12" x2="210" y2="-12" stroke="rgba(0,229,255,0.28)" strokeWidth="3" />
        <g transform={`scale(${0.88 + 0.12 * latePop})`} opacity={0.45 + 0.55 * latePop}>
          <rect x="-185" y="18" width="370" height="72" rx="16" fill="#085B3A" stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="66" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="34">
            YOUR PAYCHECK: LATE
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S05 Foreground Overlay / Fallback: Paycheck Overshoot Slider Slicing +$280/MO.
 */
export const Scene05OvershootOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slide = spring({ frame: Math.max(0, frame - 160), fps, config: { damping: 13, stiffness: 95 } });
  const barW = interpolate(slide, [0, 1], [190, 410]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect x="190" y="55" width="520" height="330" rx="24" fill="rgba(255,255,255,0.08)" stroke="rgba(211,47,47,0.35)" strokeWidth="3" />

      {/* Tax Overshoot Bar */}
      <g transform="translate(450, 290)">
        <rect x="-230" y="-42" width="460" height="84" rx="18" fill="rgba(255,255,255,0.94)" stroke={COLORS.lightCrimson} strokeWidth="4" />
        <rect x="-212" y="-22" width={barW} height="44" rx="12" fill={COLORS.lightCrimson} />
        <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="24">
          OVER-TAKEN: +$280/MO
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: Giant Locked Steel Vault Reading $0 Earned vs Tight Monthly Bills.
 */
const VaultVsBillsProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zeroPop = spring({ frame: Math.max(0, frame - 160), fps, config: { damping: 12, stiffness: 120 } });
  const billPop = spring({ frame: Math.max(0, frame - 285), fps, config: { damping: 11, stiffness: 145 } });
  const spin = interpolate(frame, [0, 500], [0, 120]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left Tight Bills Stack */}
      <g transform={`translate(230, 240) scale(${0.85 + 0.15 * billPop})`} opacity={0.45 + 0.55 * billPop}>
        <rect x="-125" y="-92" width="250" height="184" rx="20" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="-14" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="34">
          BILLS DUE
        </text>
        <text x="0" y="38" textAnchor="middle" fill="#FFE4E6" fontFamily="sans-serif" fontWeight="800" fontSize="26">
          RIGHT NOW
        </text>
      </g>

      {/* Right Locked Vault ($0 Earned) */}
      <g transform="translate(615, 235)">
        <rect x="-155" y="-135" width="310" height="270" rx="28" fill="#063B25" stroke="#C8E6D9" strokeWidth="6" />
        <g transform={`translate(0, -25) rotate(${spin})`}>
          <circle cx="0" cy="0" r="64" fill="#032417" stroke="#FFFFFF" strokeWidth="5" />
          {[0, 60, 120].map((d) => (
            <line key={d} x1="-54" y1="0" x2="54" y2="0" stroke="#C8E6D9" strokeWidth="5" transform={`rotate(${d})`} />
          ))}
        </g>
        <g transform={`translate(0, 82) scale(${0.86 + 0.14 * zeroPop})`}>
          <rect x="-112" y="-30" width="224" height="60" rx="14" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="30">
            EARNED: $0
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S07 Pure SVG: Electric Cyan Cheat Code Key.
 */
const CheatCodeKeyProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame * 0.07) * 5;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, ${225 + floatY}) scale(${0.88 + 0.12 * pop})`}>
        <circle cx="0" cy="0" r="158" fill="#0B1920" stroke={COLORS.darkCyan} strokeWidth="6" />
        {/* Stylized Key Icon */}
        <circle cx="-48" cy="0" r="42" fill="none" stroke={COLORS.darkCyan} strokeWidth="14" />
        <line x1="-6" y1="0" x2="88" y2="0" stroke={COLORS.darkCyan} strokeWidth="14" strokeLinecap="round" />
        <line x1="50" y1="0" x2="50" y2="34" stroke={COLORS.darkCyan} strokeWidth="12" strokeLinecap="round" />
        <line x1="82" y1="0" x2="82" y2="26" stroke={COLORS.darkCyan} strokeWidth="12" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * S08 Midground / Fallback: Clean Timer Ring + 05:00 Badge Behind Stopwatch Cutout.
 */
export const Scene08FormW4Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 135 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform="translate(450, 235)">
        <circle cx="0" cy="0" r="180" fill="rgba(34,160,107,0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="10 10" />
      </g>
      <g transform={`translate(215, 225) scale(${0.86 + 0.14 * cardPop})`} opacity={0.55 + 0.45 * cardPop}>
        <rect x="-105" y="-44" width="210" height="88" rx="18" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        <text x="0" y="12" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="36">
          05:00
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Exact-Match Paycheck Feeding YOUR Own Growing Piggy Bank (+ Baby Dollars).
 */
const YourGrowingBankProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const coinsPop = spring({ frame: Math.max(0, frame - 264), fps, config: { damping: 12, stiffness: 115 } });
  const glowScale = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 205) scale(${glowScale})`}>
        <circle cx="0" cy="0" r="170" fill="rgba(56,225,229,0.08)" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
        <rect x="-185" y="-102" width="370" height="204" rx="26" fill="#0F1F24" stroke={COLORS.darkResolutionCyan} strokeWidth="5" />
        <text x="0" y="-32" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="48">
          +$280 / MO
        </text>
        <g transform={`scale(${0.88 + 0.12 * coinsPop})`}>
          <rect x="-136" y="6" width="272" height="58" rx="28" fill={COLORS.darkMint} />
          <text x="0" y="44" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="28">
            YOURS ALL YEAR
          </text>
        </g>
      </g>
      {/* Compliant Educational Disclaimer Inside Safe Action Box */}
      <text
        x="450"
        y="435"
        textAnchor="middle"
        fill="rgba(255,255,255,0.62)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="19"
      >
        Educational info only • Not individual tax or financial advice
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <TaxRefundHookProp />;
    case 2:
      return <Scene02FridayCoinsOverlay />;
    case 3:
      return <ZeroCookiesTradeProp />;
    case 4:
      return <PaycheckLateProp />;
    case 5:
      return <Scene05OvershootOverlay />;
    case 6:
      return <VaultVsBillsProp />;
    case 7:
      return <CheatCodeKeyProp />;
    case 8:
      return <Scene08FormW4Overlay />;
    case 9:
      return <YourGrowingBankProp />;
    default:
      return <TaxRefundHookProp />;
  }
};
