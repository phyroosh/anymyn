import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Pure SVG: Casino Slot Wheel (Crossed Out) vs. Tiny Mint Shop Silhouette.
 */
const CasinoMythHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spin = interpolate(frame, [0, 88], [0, 320], { extrapolateRight: "clamp" });
  const xPop = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 12, stiffness: 140 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Subtle dark stage ring */}
      <circle cx="450" cy="230" r="175" fill="#101315" stroke="rgba(211,47,47,0.35)" strokeWidth="3" strokeDasharray="10 8" />

      {/* Spinning Casino Wheel */}
      <g transform={`translate(450, 230) rotate(${spin})`}>
        <circle cx="0" cy="0" r="126" fill="#1D1114" stroke={COLORS.darkCrimson} strokeWidth="6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <line x1="0" y1="0" x2="0" y2="-124" stroke={idx % 2 === 0 ? COLORS.darkCrimson : "#444"} strokeWidth="3" />
            <circle cx="0" cy="-95" r="8" fill={idx % 2 === 0 ? COLORS.darkMonitorGlow : COLORS.darkCrimson} />
          </g>
        ))}
        <circle cx="0" cy="0" r="46" fill="#080808" stroke="#FFFFFF" strokeWidth="4" />
      </g>

      {/* Center Question / Roulette Hub */}
      <text x="450" y="246" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="48">
        ?
      </text>

      {/* Crimson X Strike at "CASINO?" */}
      <g opacity={0.18 + 0.82 * xPop} transform={`translate(450, 230) scale(${0.88 + 0.12 * xPop})`}>
        <line x1="-115" y1="-115" x2="115" y2="115" stroke={COLORS.darkCrimson} strokeWidth="16" strokeLinecap="round" />
        <line x1="115" y1="-115" x2="-115" y2="115" stroke={COLORS.darkCrimson} strokeWidth="16" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * S02 Midground / Fallback: Striped Ice Cream Awning Frame behind Ice Cream Cutout.
 */
export const Scene02IceCreamShopOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.06) * 5;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Striped Shop Awning Frame */}
      <g transform={`translate(450, ${102 + bounce * 0.4})`}>
        <rect x="-250" y="-44" width="500" height="58" rx="14" fill="#FFFFFF" stroke={COLORS.lightText} strokeWidth="4" />
        {[-210, -140, -70, 0, 70, 140, 210].map((xPos, idx) => (
          <rect
            key={xPos}
            x={xPos - 26}
            y="-40"
            width="52"
            height="50"
            rx="6"
            fill={idx % 2 === 0 ? COLORS.lightMint : COLORS.lightCrimson}
            opacity="0.88"
          />
        ))}
        <rect x="-258" y="14" width="516" height="296" rx="18" fill="rgba(255,255,255,0.42)" stroke="#C8C8C8" strokeWidth="2.5" />
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: 10-Slice Ice Cream Ownership Pie Wheel with Slice #1 ($10) Lifting Out.
 */
const TenSlicePieWheelProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sliceLift = spring({ frame: Math.max(0, frame - 335), fps, config: { damping: 12, stiffness: 120 } });
  const loanCross = spring({ frame: Math.max(0, frame - 195), fps, config: { damping: 13, stiffness: 130 } });

  const slices = Array.from({ length: 10 }, (_, i) => i);
  const radius = 148;

  const wedgePath = (idx: number, total: number, r: number) => {
    const a0 = ((idx * 360) / total - 90) * (Math.PI / 180);
    const a1 = (((idx + 1) * 360) / total - 90) * (Math.PI / 180);
    const x0 = Math.cos(a0) * r;
    const y0 = Math.sin(a0) * r;
    const x1 = Math.cos(a1) * r;
    const y1 = Math.sin(a1) * r;
    return `M 0 0 L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
  };

  const pullDx = interpolate(sliceLift, [0, 1], [6, 36]);
  const pullDy = interpolate(sliceLift, [0, 1], [-8, -32]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left mini badge: NO BANK LOAN */}
      <g transform="translate(155, 225)" opacity={interpolate(loanCross, [0, 1], [0.95, 0.45])}>
        <rect x="-78" y="-56" width="156" height="112" rx="16" fill="rgba(4, 40, 26, 0.78)" stroke={COLORS.accentSecondary} strokeWidth="3" />
        <text x="0" y="-8" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          BANK
        </text>
        <text x="0" y="22" textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="20">
          LOAN
        </text>
        <line x1="-60" y1="-42" x2="60" y2="42" stroke={COLORS.darkCrimson} strokeWidth="7" strokeLinecap="round" opacity={0.2 + 0.8 * loanCross} />
      </g>

      {/* Center-Right: 10-Slice Ownership Wheel */}
      <g transform="translate(540, 235)">
        {slices.map((i) => {
          const isHeroSlice = i === 0;
          const tx = isHeroSlice ? pullDx : 0;
          const ty = isHeroSlice ? pullDy : 0;
          return (
            <path
              key={i}
              d={wedgePath(i, 10, radius)}
              transform={`translate(${tx}, ${ty})`}
              fill={isHeroSlice ? COLORS.darkMonitorGlow : i % 2 === 0 ? "#128055" : "#0D6A46"}
              stroke="#085B3A"
              strokeWidth="4"
            />
          );
        })}
        <circle cx="0" cy="0" r="42" fill="#085B3A" stroke={COLORS.darkMonitorGlow} strokeWidth="4" />
        <text x="0" y="10" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="26">
          10
        </text>
        <g transform={`translate(${95 + pullDx}, ${-105 + pullDy})`}>
          <rect x="-46" y="-22" width="92" height="44" rx="10" fill={COLORS.darkMonitorGlow} stroke="#085B3A" strokeWidth="3" />
          <text x="0" y="8" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="24">
            $10
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: $10 Bill Clicking Into "1 STOCK" Ownership Slice Seal.
 */
const BoomOneStockProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const boom = spring({ frame: Math.max(0, frame - 118), fps, config: { damping: 11, stiffness: 150 } });
  const stamp = spring({ frame: Math.max(0, frame - 310), fps, config: { damping: 12, stiffness: 140 } });

  const billX = interpolate(boom, [0, 1], [190, 390]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="230" r="185" fill="rgba(0, 229, 255, 0.06)" stroke="rgba(0, 229, 255, 0.28)" strokeWidth="2.5" strokeDasharray="10 8" />

      {/* Left Moving $10 Bill */}
      <g transform={`translate(${billX}, 235) rotate(${interpolate(boom, [0, 1], [-10, 0])})`}>
        <rect x="-78" y="-42" width="156" height="84" rx="10" fill="#133827" stroke={COLORS.darkMint} strokeWidth="4" />
        <rect x="-66" y="-32" width="132" height="64" rx="6" fill="none" stroke={COLORS.darkMint} strokeWidth="2" />
        <text x="0" y="12" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="34">
          $10
        </text>
      </g>

      {/* Right Ownership Slice Badge -> "1 STOCK" */}
      <g transform={`translate(625, 225) scale(${0.92 + 0.08 * stamp})`}>
        <path d="M 0 0 L 0 -138 A 138 138 0 0 1 112 -80 Z" transform="translate(-32, 48)" fill={COLORS.darkCyan} stroke="#FFFFFF" strokeWidth="4" />
        <rect x="-86" y="40" width="172" height="58" rx="14" fill="#0B181B" stroke={COLORS.darkCyan} strokeWidth="4" />
        <text x="0" y="78" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="26">
          1 STOCK
        </text>
      </g>
    </svg>
  );
};

/**
 * S05 Pure SVG: Clear Glass Profit Jar Stuffed with Cash & Coins Dropping +$1 Cut.
 */
export const Scene05ProfitJarOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = interpolate(frame, [360, 485], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const coinY = interpolate(drop, [0, 1], [105, 315]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="230" r="185" fill="rgba(34, 160, 107, 0.08)" stroke={COLORS.lightMint} strokeWidth="2.5" strokeDasharray="10 10" />

      {/* Sun emblem top-left */}
      <g transform="translate(175, 115)">
        <circle cx="0" cy="0" r="42" fill="#FFF0BD" stroke="#E0A100" strokeWidth="4" />
        <text x="0" y="8" textAnchor="middle" fill="#8A5A00" fontFamily="sans-serif" fontWeight="900" fontSize="18">
          SUNNY
        </text>
      </g>

      {/* Center Clear Glass Profit Jar */}
      <g transform="translate(450, 245)">
        {/* Jar Lid Rim */}
        <rect x="-86" y="-128" width="172" height="24" rx="8" fill="#D5DEE3" stroke={COLORS.lightText} strokeWidth="4" />
        {/* Jar Glass Body */}
        <rect x="-112" y="-104" width="224" height="226" rx="28" fill="rgba(255,255,255,0.82)" stroke={COLORS.lightText} strokeWidth="4.5" />
        {/* Green Dollar Bills Inside Jar */}
        <rect x="-78" y="-30" width="90" height="54" rx="6" transform="rotate(-14 -30 0)" fill="#C6E7D4" stroke={COLORS.lightMint} strokeWidth="3" />
        <rect x="-12" y="-42" width="92" height="54" rx="6" transform="rotate(12 34 -15)" fill="#9CD9B8" stroke="#085B3A" strokeWidth="3" />
        {/* Shiny Coins Stacked at Bottom */}
        {[-55, -20, 18, 55].map((cx, i) => (
          <ellipse key={i} cx={cx} cy={88 - (i % 2) * 10} rx="26" ry="12" fill="#FFF0BD" stroke="#C88D00" strokeWidth="3" />
        ))}
        {/* Jar Label */}
        <rect x="-82" y="8" width="164" height="54" rx="10" fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="3" />
        <text x="0" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="20">
          PROFIT JAR
        </text>
        <text x="0" y="54" textAnchor="middle" fill="#E4F7ED" fontFamily="sans-serif" fontWeight="800" fontSize="13">
          SHARED CASH
        </text>
      </g>

      {/* +$1 Coin Dropping on Right */}
      <g transform={`translate(715, ${coinY})`}>
        <circle cx="0" cy="0" r="42" fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="28">
          +$1
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Midground / Fallback: Upward $10 -> $30 Growth Pill Over Ice Cream Truck Card.
 */
export const Scene06PriceJumpOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 338), fps, config: { damping: 12, stiffness: 130 } });
  const price = Math.round(interpolate(pop, [0, 1], [10, 30]));

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(730, 115) scale(${0.92 + 0.08 * pop})`}>
        <rect x="-86" y="-44" width="172" height="88" rx="18" fill={COLORS.darkMonitorGlow} stroke="#085B3A" strokeWidth="4" />
        <text x="0" y="-8" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="800" fontSize="15">
          SLICE VALUE
        </text>
        <text x="0" y="28" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="34">
          ${price}
        </text>
      </g>
    </svg>
  );
};

/**
 * S07 Pure SVG: Cold Storm Cloud & Rain Slashing One Isolated Shop Value ($100 -> $20).
 */
const StormLoneShopProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const crash = spring({ frame: Math.max(0, frame - 245), fps, config: { damping: 13, stiffness: 120 } });
  const dropVal = Math.round(interpolate(crash, [0, 1], [100, 20]));
  const rainShift = (frame * 5) % 40;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Storm Cloud */}
      <g transform="translate(450, 115)">
        <ellipse cx="-65" cy="12" rx="68" ry="38" fill="#2A3138" stroke="#53606E" strokeWidth="3" />
        <ellipse cx="45" cy="14" rx="74" ry="42" fill="#2A3138" stroke="#53606E" strokeWidth="3" />
        <ellipse cx="-5" cy="-12" rx="80" ry="46" fill="#323A42" stroke="#627180" strokeWidth="3" />
        {/* Lightning Bolt */}
        <polygon points="10,20 -18,75 8,75 -12,135 42,60 12,60" fill={COLORS.darkCrimson} />
      </g>

      {/* Animated Rain Streaks */}
      {[-120, -60, 60, 120].map((dx, i) => (
        <line
          key={i}
          x1={450 + dx}
          y1={170 + ((rainShift + i * 11) % 40)}
          x2={438 + dx}
          y2={205 + ((rainShift + i * 11) % 40)}
          stroke="#5C7A99"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}

      {/* Lone Shaken Shop Box */}
      <g transform={`translate(450, 345) rotate(${interpolate(crash, [0, 1], [0, -7])})`}>
        <rect x="-125" y="-54" width="250" height="108" rx="16" fill="#181214" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <text x="0" y="-12" textAnchor="middle" fill="#B8B8B8" fontFamily="sans-serif" fontWeight="800" fontSize="18">
          1 LONE SHOP
        </text>
        <text x="0" y="32" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="42">
          ${dropVal}
        </text>
      </g>
    </svg>
  );
};

/**
 * S08 Midground: Orbiting SHOP Badges Around the Real Wicker Picnic Basket Cutout.
 */
export const Scene08BasketDotsMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.78 + 0.22 * Math.sin(frame * 0.08);
  const dots = [
    { x: 185, y: 155 },
    { x: 220, y: 245 },
    { x: 170, y: 335 },
    { x: 740, y: 245 },
    { x: 695, y: 335 },
  ];

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="235" r="192" fill="rgba(8, 91, 58, 0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="10 8" opacity={pulse} />
      {dots.map((pt, i) => (
        <g key={i} transform={`translate(${pt.x}, ${pt.y + Math.sin(frame * 0.06 + i) * 6})`}>
          <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="13">
            SHOP
          </text>
        </g>
      ))}
    </svg>
  );
};

/**
 * S08 Fallback: Woven Picnic Basket + 500 Mini Shop Badges Floating Inside.
 */
export const Scene08PicnicBasketOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.78 + 0.22 * Math.sin(frame * 0.08);
  const dots = [
    { x: 185, y: 145 },
    { x: 220, y: 245 },
    { x: 170, y: 335 },
    { x: 710, y: 145 },
    { x: 745, y: 245 },
    { x: 695, y: 335 },
  ];

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="235" r="192" fill="rgba(8, 91, 58, 0.08)" stroke={COLORS.lightMint} strokeWidth="3" strokeDasharray="10 8" opacity={pulse} />

      {/* Center Woven Picnic Basket Illustration */}
      <g transform="translate(450, 245)">
        {/* Basket Handle */}
        <path d="M -95 -35 A 95 95 0 0 1 95 -35" fill="none" stroke="#8C5A2B" strokeWidth="14" strokeLinecap="round" />
        {/* Basket Rim */}
        <rect x="-145" y="-42" width="290" height="28" rx="10" fill="#B97D42" stroke="#6E431C" strokeWidth="4" />
        {/* Basket Body */}
        <path d="M -130 -14 L 130 -14 L 106 112 Q 100 130 82 130 L -82 130 Q -100 130 -106 112 Z" fill="#D49B5E" stroke="#6E431C" strokeWidth="4" />
        {/* Woven Crosshatch Texture */}
        {[-70, -25, 25, 70].map((x) => (
          <line key={x} x1={x} y1="-10" x2={x * 0.84} y2="126" stroke="#8C5A2B" strokeWidth="3" opacity="0.55" />
        ))}
        {[24, 62, 96].map((y) => (
          <line key={y} x1="-114" y1={y} x2="114" y2={y} stroke="#8C5A2B" strokeWidth="3" opacity="0.55" />
        ))}
        {/* Center Emerald 500 SHOPS Emblem */}
        <rect x="-82" y="20" width="164" height="66" rx="14" fill="#085B3A" stroke="#FFFFFF" strokeWidth="3.5" />
        <text x="0" y="48" textAnchor="middle" fill="#FFF0BD" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          500 SHOPS
        </text>
        <text x="0" y="72" textAnchor="middle" fill="#C8E6D9" fontFamily="sans-serif" fontWeight="800" fontSize="14">
          INDEX BASKET
        </text>
      </g>

      {dots.map((pt, i) => (
        <g key={i} transform={`translate(${pt.x}, ${pt.y + Math.sin(frame * 0.06 + i) * 6})`}>
          <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="13">
            SHOP
          </text>
        </g>
      ))}
    </svg>
  );
};

/**
 * S09 Pure SVG: Torn Lottery Ticket -> Glowing "OWN + GIANT BASKET" Medallion + Compliant Footer.
 */
const PocketRuleBasketMedallionProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: Math.max(0, frame - 125), fps, config: { damping: 14, stiffness: 110 } });
  const glow = 0.75 + 0.25 * Math.sin(frame * 0.08);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="210" r="205" fill="rgba(56, 225, 229, 0.08)" opacity={glow} />

      {/* Left: Lottery Ticket (Crossed Out) */}
      <g transform="translate(215, 210)" opacity={interpolate(flip, [0, 1], [1, 0.38])}>
        <rect x="-82" y="-50" width="164" height="100" rx="12" fill="#2A1618" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          LOTTERY
        </text>
        <text x="0" y="24" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="800" fontSize="18">
          TICKET
        </text>
        <line x1="-68" y1="-38" x2="68" y2="38" stroke={COLORS.darkCrimson} strokeWidth="8" strokeLinecap="round" opacity={flip} />
      </g>

      {/* Right: 500-Shop Basket Seal */}
      <g transform="translate(610, 210)">
        <circle cx="0" cy="0" r="108" fill="#0B2226" stroke={COLORS.darkResolutionCyan} strokeWidth="5" />
        <circle cx="0" cy="0" r="82" fill="none" stroke={COLORS.darkMint} strokeWidth="3" strokeDasharray="8 6" />
        <text x="0" y="-12" textAnchor="middle" fill={COLORS.darkResolutionCyan} fontFamily="sans-serif" fontWeight="900" fontSize="34">
          500
        </text>
        <text x="0" y="20" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="18">
          REAL SHOPS
        </text>
      </g>

      {/* Compliant Educational Footer inside Golden Action Box */}
      <text
        x="450"
        y="442"
        textAnchor="middle"
        fill="rgba(255,255,255,0.52)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="16"
      >
        Educational finance explainer · Sources: SEC Investor.gov &amp; Federal Reserve
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <CasinoMythHookProp />;
    case 2:
      return <Scene02IceCreamShopOverlay />;
    case 3:
      return <TenSlicePieWheelProp />;
    case 4:
      return <BoomOneStockProp />;
    case 5:
      return <Scene05ProfitJarOverlay />;
    case 6:
      return <Scene06PriceJumpOverlay />;
    case 7:
      return <StormLoneShopProp />;
    case 8:
      return <Scene08PicnicBasketOverlay />;
    case 9:
      return <PocketRuleBasketMedallionProp />;
    default:
      return null;
  }
};
