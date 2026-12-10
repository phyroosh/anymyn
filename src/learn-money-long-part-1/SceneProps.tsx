import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * S01 Overlay: Translucent Glass Box + Lock -> Smash Cracks around $100 Bill Cutout.
 */
export const Scene01GlassBoxOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lockSettle = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const yearsProg = interpolate(frame, [450, 580], [0, 25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const smashOp = interpolate(frame, [646, 665], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      {/* Glass Vault Box */}
      <rect
        x={120}
        y={105}
        width={660}
        height={470}
        rx={28}
        fill="rgba(0, 229, 255, 0.04)"
        stroke={COLORS.darkCyan}
        strokeOpacity={0.55}
        strokeWidth={3}
      />
      <rect
        x={142}
        y={127}
        width={616}
        height={426}
        rx={20}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth={1.5}
      />

      {/* Top Glass Padlock */}
      <g transform={`translate(450, ${84 + (1 - lockSettle) * -14})`}>
        <rect x={-96} y={-28} width={192} height={54} rx={27} fill="#101820" stroke={COLORS.darkCyan} strokeWidth={2.5} />
        <text x={0} y={7} textAnchor="middle" fill={COLORS.darkCyan} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={22}>
          {yearsProg >= 1 ? `${Math.round(yearsProg)} YEARS` : "LOCKED"}
        </text>
      </g>

      {/* Smash Fracture Lines at f650 */}
      {smashOp > 0.01 && (
        <g opacity={smashOp} stroke={COLORS.darkCrimson} strokeWidth={4} strokeLinecap="round">
          <path d="M 450 340 L 320 210 M 450 340 L 605 225 M 450 340 L 285 450 M 450 340 L 620 465" />
          <path d="M 380 270 L 365 180 M 530 280 L 650 300" strokeWidth={2.5} />
        </g>
      )}
    </svg>
  );
};

/**
 * S02 Overlay: Day 1 Full Cart vs Half-Gone Gauge below Grocery Cart Cutout.
 */
export const Scene02ShrinkingCartOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const fillPct = interpolate(frame, [280, 365], [1.0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const isHalf = frame >= 310;
  const barColor = isHalf ? COLORS.lightCrimson : COLORS.lightMint;

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <g transform="translate(170, 565)">
        <rect x={0} y={0} width={560} height={86} rx={18} fill="#FFFFFF" stroke="rgba(25,25,25,0.14)" strokeWidth={2} />
        <rect x={22} y={44} width={516} height={22} rx={11} fill="#E5E7EB" />
        <rect x={22} y={44} width={Math.round(516 * fillPct)} height={22} rx={11} fill={barColor} />
        <text x={24} y={32} fill={COLORS.lightText} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={20}>
          {isHalf ? "PURCHASING POWER: HALF" : "DAY 1: FULL CART"}
        </text>
        <text x={536} y={32} textAnchor="end" fill={barColor} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={22}>
          {`${Math.round(fillPct * 100)}%`}
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: Invisible Mouse + Melting Ice Cube ($100 -> $47.76) on Accent Canvas.
 */
const InvisibleMouseProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const melt = interpolate(frame, [620, 820], [1.0, 0.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const mouseX = 210 + Math.sin(frame / 28) * 18;
  const tagFloat = Math.sin(frame / 26) * 8;

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      {/* Main Dark Emerald Card */}
      <rect
        x={90}
        y={90}
        width={720}
        height={540}
        rx={32}
        fill="rgba(4, 34, 22, 0.72)"
        stroke="rgba(56, 225, 229, 0.35)"
        strokeWidth={2.5}
        transform={`scale(${0.92 + 0.08 * settle})`}
        style={{ transformOrigin: "450px 360px" }}
      />

      {/* Rising Price Tags (Pizza, Shoes, Rent) */}
      <g transform={`translate(0, ${tagFloat})`}>
        {[
          { x: 165, y: 155, label: "PIZZA ↑" },
          { x: 370, y: 135, label: "SHOES ↑" },
          { x: 575, y: 155, label: "RENT ↑" },
        ].map((t, i) => (
          <g key={i} transform={`translate(${t.x}, ${t.y})`}>
            <rect x={0} y={0} width={158} height={54} rx={14} fill="rgba(211,47,47,0.22)" stroke={COLORS.darkCrimson} strokeWidth={2} />
            <text x={79} y={35} textAnchor="middle" fill="#FFD6D6" fontFamily="Inter, sans-serif" fontWeight="800" fontSize={21}>
              {t.label}
            </text>
          </g>
        ))}
      </g>

      {/* Melting Ice Cube ($100 -> $47.76) */}
      <g transform="translate(495, 360)">
        {/* Melt Puddle */}
        <ellipse cx={0} cy={132} rx={150} ry={22} fill="rgba(56, 225, 229, 0.25)" />
        {/* Ice Cube Scaling Down */}
        <g transform={`translate(0, ${(1 - melt) * 95}) scale(${melt})`}>
          <rect x={-110} y={-110} width={220} height={220} rx={28} fill="rgba(56, 225, 229, 0.24)" stroke={COLORS.darkResolutionCyan} strokeWidth={3.5} />
          <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={54}>
            {melt < 0.7 ? "$48" : "$100"}
          </text>
        </g>
      </g>

      {/* Dashed Invisible Mouse Silhouette Nibbling */}
      <g transform={`translate(${mouseX}, 450)`}>
        <ellipse cx={0} cy={0} rx={58} ry={34} fill="rgba(255,240,189,0.12)" stroke={COLORS.darkMonitorGlow} strokeWidth={3} strokeDasharray="8 6" />
        <circle cx={42} cy={-24} r={16} fill="rgba(255,240,189,0.16)" stroke={COLORS.darkMonitorGlow} strokeWidth={2.5} strokeDasharray="5 4" />
        <circle cx={44} cy={-4} r={4} fill={COLORS.darkMonitorGlow} />
        <path d="M -56 4 Q -105 -24 -128 8" stroke={COLORS.darkMonitorGlow} strokeWidth={3} strokeDasharray="6 5" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * S04 Overlay: Tiny 40-Cent Drip vs Jumping Store Prices over Piggy Bank Cutout.
 */
export const Scene04NormalBankOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const dripY = ((frame % 64) / 64) * 95;
  const priceRise = interpolate(frame, [840, 1020], [0.42, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      {/* Tiny Bank Drip Badge */}
      <g transform="translate(115, 110)">
        <rect x={0} y={0} width={230} height={82} rx={18} fill="#16181D" stroke={COLORS.darkCrimson} strokeWidth={2.5} />
        <text x={115} y={36} textAnchor="middle" fill={COLORS.darkSecondary} fontFamily="Inter, sans-serif" fontWeight="700" fontSize={18}>
          NORMAL BANK
        </text>
        <text x={115} y={66} textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={28}>
          +$0.40 / YR
        </text>
        <circle cx={115} cy={95 + dripY} r={7} fill={COLORS.darkCrimson} opacity={1 - dripY / 100} />
      </g>

      {/* Store Prices Bar Jumping Faster */}
      <g transform="translate(590, 105)">
        <rect x={0} y={0} width={220} height={470} rx={20} fill="#14161A" stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
        <text x={110} y={44} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="800" fontSize={20}>
          PRICES
        </text>
        <rect x={68} y={416 - Math.round(priceRise * 320)} width={84} height={Math.round(priceRise * 320)} rx={12} fill={COLORS.darkCrimson} />
      </g>
    </svg>
  );
};

/**
 * S05 Overlay: Radiant Emerald Shield Aura Ring around Glass Jar Cutout.
 */
export const Scene05ShieldJarOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 18) * 0.035;
  const badgePop = interpolate(frame, [444, 480], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <circle
        cx={450}
        cy={360}
        r={248 * pulse}
        stroke={COLORS.lightMint}
        strokeWidth={4}
        strokeDasharray="14 10"
        strokeOpacity={0.55}
      />
      <circle
        cx={450}
        cy={360}
        r={205}
        fill={COLORS.lightMint}
        fillOpacity={0.07}
      />
      {/* 10x Shield Pill */}
      <g transform="translate(450, 628)" opacity={0.45 + 0.55 * badgePop}>
        <rect x={-175} y={-32} width={350} height={64} rx={32} fill={COLORS.lightMint} />
        <text x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={26}>
          SHIELD JAR · $4.00 / YR
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG (stacked_cinema 1200x480): $407 vs $4,802 (12x Extra Cash).
 */
const TenKGapProp: React.FC = () => {
  const frame = useCurrentFrame();
  const bankFill = interpolate(frame, [348, 490], [0.06, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const shieldFill = interpolate(frame, [584, 820], [0.18, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={1200} height={480} viewBox="0 0 1200 480" fill="none">
      <rect x={60} y={24} width={1080} height={432} rx={30} fill="rgba(4,36,24,0.72)" stroke="rgba(56,225,229,0.28)" strokeWidth={2.5} />

      {/* Left: Sleepy Bank */}
      <g transform="translate(140, 80)">
        <rect x={0} y={0} width={410} height={320} rx={22} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
        <text x={205} y={48} textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={24}>
          SLEEPY BANK (10 YR)
        </text>
        <rect x={95} y={258 - Math.round(145 * bankFill)} width={220} height={Math.round(145 * bankFill)} rx={10} fill={COLORS.darkCrimson} />
        <text x={205} y={295} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={36}>
          $407
        </text>
      </g>

      {/* Center Multiplier */}
      <text x={600} y={248} textAnchor="middle" fill={COLORS.darkResolutionCyan} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={44}>
        12×
      </text>

      {/* Right: Shield Jar */}
      <g transform="translate(650, 80)">
        <rect x={0} y={0} width={410} height={320} rx={22} fill="rgba(56,225,229,0.08)" stroke={COLORS.darkResolutionCyan} strokeWidth={3} />
        <text x={205} y={48} textAnchor="middle" fill={COLORS.darkResolutionCyan} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={24}>
          SHIELD JAR (10 YR)
        </text>
        <rect x={95} y={258 - Math.round(165 * shieldFill)} width={220} height={Math.round(165 * shieldFill)} rx={12} fill={COLORS.darkResolutionCyan} />
        <text x={205} y={295} textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={38}>
          $4,802
        </text>
      </g>
    </svg>
  );
};

/**
 * S07 Overlay: Bank Interest Spread Callout over Bank Columns Photo.
 */
export const Scene07BankFlipOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const flipP = interpolate(frame, [280, 340], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <g transform="translate(80, 560)">
        <rect x={0} y={0} width={330} height={92} rx={18} fill="rgba(8,8,8,0.9)" stroke={COLORS.darkCyan} strokeWidth={2.5} />
        <text x={165} y={36} textAnchor="middle" fill={COLORS.darkSecondary} fontFamily="Inter, sans-serif" fontWeight="700" fontSize={18}>
          PAYS YOU
        </text>
        <text x={165} y={70} textAnchor="middle" fill={COLORS.darkCyan} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={32}>
          $4 / YR
        </text>
      </g>

      <g transform="translate(490, 560)" opacity={0.45 + 0.55 * flipP}>
        <rect x={0} y={0} width={330} height={92} rx={18} fill="rgba(8,8,8,0.92)" stroke={COLORS.darkCrimson} strokeWidth={3} />
        <text x={165} y={36} textAnchor="middle" fill={COLORS.darkSecondary} fontFamily="Inter, sans-serif" fontWeight="700" fontSize={18}>
          LENDS OUT AT
        </text>
        <text x={165} y={70} textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={32}>
          WAY MORE ↑
        </text>
      </g>
    </svg>
  );
};

/**
 * S08 Overlay: $1,000 Gaming Setup + Credit Card & Tiny Spoon over Controller Cutout.
 */
export const Scene08CreditCardSpoonOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const spoonShow = interpolate(frame, [790, 860], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      {/* Top $1,000 Setup Tag */}
      <g transform="translate(290, 82)">
        <rect x={0} y={0} width={320} height={64} rx={32} fill={COLORS.lightText} />
        <text x={160} y={41} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={26}>
          SETUP: $1,000
        </text>
      </g>

      {/* Bottom Credit Card + Tiny Spoon */}
      <g transform="translate(185, 545)" opacity={0.35 + 0.65 * spoonShow}>
        <rect x={0} y={0} width={530} height={96} rx={20} fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth={3} />
        <rect x={26} y={24} width={78} height={48} rx={10} fill={COLORS.lightCrimson} />
        <circle cx={65} cy={48} r={10} fill="#FFF0BD" />
        <text x={128} y={43} fill={COLORS.lightSecondary} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={19}>
          TINY MINIMUM SPOON
        </text>
        <text x={128} y={75} fill={COLORS.lightCrimson} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={30}>
          JUST $25 / MONTH
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Steep Crimson Uphill Debt Snowball.
 */
const UphillSnowballProp: React.FC = () => {
  const frame = useCurrentFrame();
  const digLoop = Math.sin(frame / 18) * 14;
  const ballGrow = interpolate(frame, [284, 720], [52, 118], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <rect x={60} y={80} width={780} height={560} rx={30} fill="#121418" stroke="rgba(211,47,47,0.4)" strokeWidth={2.5} />
      {/* Steep Crimson Hill */}
      <path d="M 100 590 L 790 220 L 790 590 Z" fill="rgba(211, 47, 47, 0.16)" stroke={COLORS.darkCrimson} strokeWidth={3.5} />

      {/* Growing Debt Snowball Pushing Downhill Into Wallet */}
      <g transform={`translate(465, ${375 - ballGrow * 0.45})`}>
        <circle cx={0} cy={0} r={ballGrow} fill="#2B1114" stroke={COLORS.darkCrimson} strokeWidth={5} />
        <text x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={30}>
          DEBT ↑
        </text>
      </g>

      {/* Tiny Spoon Digging */}
      <g transform={`translate(${245 + digLoop}, 500) rotate(-18)`}>
        <rect x={-70} y={-8} width={110} height={16} rx={8} fill="#9CA3AF" />
        <ellipse cx={54} cy={0} rx={26} ry={16} fill="#D1D5DB" />
        <text x={0} y={48} textAnchor="middle" fill={COLORS.darkSecondary} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={20} transform="rotate(18)">
          -$25 SPOON
        </text>
      </g>
    </svg>
  );
};

/**
 * S10 Pure SVG: Bought 1 Setup ($1,000) -> Paid for Almost 2 ($1,776 in 6 Years).
 */
const DoublePriceProp: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [480, 620], [0.25, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <rect x={70} y={90} width={760} height={540} rx={28} fill="#FFFFFF" stroke="rgba(25,25,25,0.14)" strokeWidth={2.5} />

      {/* Left: 1 Setup ($1,000) */}
      <g transform="translate(130, 150)">
        <rect x={0} y={0} width={270} height={410} rx={20} fill="#F3F4F6" stroke="rgba(25,25,25,0.12)" strokeWidth={2} />
        <text x={135} y={48} textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={22}>
          1 SETUP
        </text>
        <rect x={60} y={200} width={150} height={150} rx={14} fill="#6B7280" />
        <text x={135} y={390} textAnchor="middle" fill={COLORS.lightText} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={32}>
          $1,000
        </text>
      </g>

      {/* Right: Paid for Almost 2 ($1,776) */}
      <g transform="translate(490, 150)">
        <rect x={0} y={0} width={280} height={410} rx={20} fill="#FEF2F2" stroke={COLORS.lightCrimson} strokeWidth={3} />
        <text x={140} y={48} textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={22}>
          6 YEARS PAID
        </text>
        <rect x={65} y={350 - Math.round(266 * grow)} width={150} height={Math.round(266 * grow)} rx={14} fill={COLORS.lightCrimson} />
        <text x={140} y={390} textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={34}>
          $1,776
        </text>
      </g>
    </svg>
  );
};

/**
 * S11 Overlay: Rain Risk Badge over Lemonade Stand Photo.
 */
export const Scene11LemonadeOwnerOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const rainWarn = interpolate(frame, [740, 880], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <g transform="translate(230, 560)" opacity={0.45 + 0.55 * rainWarn}>
        <rect x={0} y={0} width={440} height={82} rx={20} fill="rgba(8, 28, 18, 0.92)" stroke={rainWarn > 0.5 ? COLORS.darkCrimson : COLORS.darkResolutionCyan} strokeWidth={3} />
        <text x={220} y={50} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={24}>
          {rainWarn > 0.5 ? "1 STAND = WIPED OUT BY RAIN" : "BECOME AN OWNER INSTEAD"}
        </text>
      </g>
    </svg>
  );
};

/**
 * S12 Overlay: 500-Company Orbit Chips + Baby Dollars over Picnic Basket Cutout.
 */
export const Scene12PicnicBasketOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const floatA = Math.sin(frame / 22) * 8;
  const floatB = Math.cos(frame / 24) * 8;
  const chips = [
    { x: 120, y: 120 + floatA, label: "PHONES" },
    { x: 640, y: 120 + floatB, label: "BURGERS" },
    { x: 110, y: 520 + floatB, label: "SHOES" },
    { x: 650, y: 520 + floatA, label: "MOVIES" },
  ];

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      {chips.map((c, idx) => (
        <g key={idx} transform={`translate(${c.x}, ${c.y})`}>
          <rect x={0} y={0} width={150} height={54} rx={16} fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth={2.5} />
          <text x={75} y={35} textAnchor="middle" fill={COLORS.lightText} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={20}>
            {c.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

/**
 * S13 Pure SVG: 30-Year Compounding Snowball Curve ($100/mo -> $227,933).
 */
const ThirtyYearCurveProp: React.FC = () => {
  const frame = useCurrentFrame();
  const drawP = interpolate(frame, [40, 1180], [0.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const pathLen = 840;

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <rect x={60} y={90} width={780} height={540} rx={30} fill="#121418" stroke="rgba(0,229,255,0.32)" strokeWidth={2.5} />
      <line x1={120} y1={530} x2={780} y2={530} stroke="rgba(255,255,255,0.18)" strokeWidth={2.5} />

      {/* Own Cash Baseline ($36K) */}
      <path d="M 130 520 L 760 445" stroke="rgba(255,255,255,0.28)" strokeWidth={4} strokeDasharray="10 8" />

      {/* Exponential Curve ($227,933) */}
      <path
        d="M 130 520 C 350 500, 560 400, 760 175"
        stroke={COLORS.darkCyan}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - drawP)}
      />

      <circle cx={760} cy={175} r={14} fill={COLORS.darkMonitorGlow} opacity={drawP} />
      <text x={760} y={145} textAnchor="end" fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={36} opacity={drawP}>
        $227,933
      </text>
      <text x={760} y={425} textAnchor="end" fill={COLORS.darkSecondary} fontFamily="Inter, sans-serif" fontWeight="700" fontSize={22}>
        $36K YOUR CASH
      </text>
    </svg>
  );
};

/**
 * S14 Pure SVG (stacked_cinema 1200x480): $36K In vs $227.9K Out (6.33x Growth).
 */
const SixTimesRevealProp: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [120, 440], [0.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const bars = [
    { label: "YOUR $36K", val: 0.18, color: "#9CA3AF" },
    { label: "10 YRS", val: 0.30, color: "#60A5FA" },
    { label: "20 YRS", val: 0.56, color: "#34D399" },
    { label: "30 YRS ($227.9K)", val: 1.0, color: COLORS.lightMint },
  ];

  return (
    <svg width={1200} height={480} viewBox="0 0 1200 480" fill="none">
      <rect x={80} y={24} width={1040} height={432} rx={30} fill="#FFFFFF" stroke="rgba(25,25,25,0.14)" strokeWidth={2.5} />
      {bars.map((b, i) => {
        const x = 180 + i * 230;
        const h = Math.round(b.val * 280 * grow);
        const y = 370 - h;
        return (
          <g key={i}>
            <rect x={x} y={y} width={150} height={h} rx={16} fill={b.color} />
            <text x={x + 75} y={414} textAnchor="middle" fill={COLORS.lightText} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={20}>
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * S15 Pure SVG (stacked_cinema 1200x480): Three Forces Cards (Melt / Debt / Future).
 */
const ThreeForcesProp: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = frame < 340 ? 0 : frame < 500 ? 1 : 2;
  const cards = [
    { title: "1. CASH MELTS", sub: "Inflation Shrinks", color: COLORS.darkSecondary },
    { title: "2. DEBT HITS BACK", sub: "Snowball Uphill", color: COLORS.darkCrimson },
    { title: "3. BASKET GROWS", sub: "Snowball Downhill", color: COLORS.darkMint },
  ];

  return (
    <svg width={1200} height={480} viewBox="0 0 1200 480" fill="none">
      {cards.map((c, i) => {
        const x = 60 + i * 375;
        const isHot = i === activeIdx || frame >= 680;
        return (
          <g key={i} transform={`translate(${x}, 60)`}>
            <rect
              x={0}
              y={0}
              width={330}
              height={360}
              rx={26}
              fill={isHot ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)"}
              stroke={c.color}
              strokeWidth={isHot ? 4 : 2}
              strokeOpacity={isHot ? 1 : 0.4}
            />
            <text x={165} y={165} textAnchor="middle" fill={c.color} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={28}>
              {c.title}
            </text>
            <text x={165} y={214} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="600" fontSize={22}>
              {c.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * S16 Pure SVG: Three Clear Kitchen Jars (Jar 1 $50 Today Lit).
 */
const ThreeJarsIntroProp: React.FC = () => {
  const frame = useCurrentFrame();
  const fill1 = interpolate(frame, [646, 780], [0.25, 0.82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const jars = [
    { label: "TODAY JAR", amt: "$50", fill: fill1, color: "#2563EB", hot: true },
    { label: "UMBRELLA", amt: "$30", fill: 0.16, color: "#D97706", hot: false },
    { label: "SNOWBALL", amt: "$20", fill: 0.14, color: COLORS.lightMint, hot: false },
  ];

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <rect x={60} y={100} width={780} height={520} rx={30} fill="#FFFFFF" stroke="rgba(25,25,25,0.12)" strokeWidth={2} />
      {jars.map((j, i) => {
        const x = 118 + i * 238;
        const h = Math.round(j.fill * 260);
        return (
          <g key={i} transform={`translate(${x}, 165)`}>
            <rect x={36} y={-22} width={116} height={24} rx={8} fill="#E5E7EB" />
            <rect x={0} y={0} width={188} height={310} rx={24} fill="#F9FAFB" stroke={j.hot ? j.color : "rgba(25,25,25,0.18)"} strokeWidth={j.hot ? 4 : 2} />
            <rect x={16} y={294 - h} width={156} height={h} rx={14} fill={j.color} fillOpacity={j.hot ? 0.9 : 0.35} />
            <text x={94} y={360} textAnchor="middle" fill={COLORS.lightText} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={34}>
              {j.amt}
            </text>
            <text x={94} y={394} textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={18}>
              {j.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * S17 Pure SVG: Phase A Jar 2 Umbrella Shield -> Phase B Jar 3 Auto-Snowball.
 */
const UmbrellaAndSnowballJarsProp: React.FC = () => {
  const frame = useCurrentFrame();
  const isPhaseB = frame >= 1260;
  const flowX = ((frame % 90) / 90) * 210;

  return (
    <svg width={900} height={720} viewBox="0 0 900 720" fill="none">
      <rect x={60} y={90} width={780} height={540} rx={30} fill="#121418" stroke={isPhaseB ? COLORS.darkMonitorGlow : COLORS.darkCyan} strokeWidth={3} />

      {!isPhaseB ? (
        <>
          {/* Phase A: Umbrella Shield Jar */}
          <g transform="translate(130, 175)">
            <rect x={0} y={0} width={280} height={360} rx={28} fill="rgba(0,229,255,0.08)" stroke={COLORS.darkCyan} strokeWidth={3.5} />
            <rect x={22} y={120} width={236} height={218} rx={16} fill={COLORS.darkCyan} fillOpacity={0.85} />
            <text x={140} y={76} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={36}>
              $30 SHIELD
            </text>
          </g>
          {/* Blocked Surprise Bills */}
          <g transform="translate(475, 200)">
            <rect x={0} y={0} width={295} height={110} rx={20} fill="#2A1215" stroke={COLORS.darkCrimson} strokeWidth={2.5} />
            <text x={147} y={48} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="800" fontSize={24}>
              FLAT TIRE / VET BILL
            </text>
            <text x={147} y={84} textAnchor="middle" fill={COLORS.darkMint} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={22}>
              BLOCKED BY CASH ✓
            </text>

            <rect x={0} y={160} width={295} height={110} rx={20} fill="#0A2B20" stroke={COLORS.darkMint} strokeWidth={2.5} />
            <text x={147} y={224} textAnchor="middle" fill={COLORS.darkMint} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={26}>
              ZERO DEBT CARD
            </text>
          </g>
        </>
      ) : (
        <>
          {/* Phase B: Jar 3 Snowball Auto-Slide to 500-Company Basket */}
          <g transform="translate(120, 190)">
            <rect x={0} y={0} width={240} height={320} rx={26} fill="rgba(255,240,189,0.10)" stroke={COLORS.darkMonitorGlow} strokeWidth={3.5} />
            <rect x={20} y={175} width={200} height={125} rx={14} fill={COLORS.darkMonitorGlow} />
            <text x={120} y={78} textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={32}>
              $20 JAR 3
            </text>
          </g>

          {/* Animated Auto-Pay Coins */}
          <circle cx={380 + flowX} cy={350} r={14} fill={COLORS.darkMint} />
          <path d="M 380 350 L 545 350" stroke={COLORS.darkMint} strokeWidth={4} strokeDasharray="10 8" />

          {/* 500-Company Basket */}
          <g transform="translate(555, 190)">
            <rect x={0} y={0} width={240} height={320} rx={26} fill="rgba(34,160,107,0.14)" stroke={COLORS.darkMint} strokeWidth={3.5} />
            <text x={120} y={150} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={34}>
              500
            </text>
            <text x={120} y={195} textAnchor="middle" fill={COLORS.darkMint} fontFamily="Inter, sans-serif" fontWeight="800" fontSize={24}>
              COMPANIES
            </text>
          </g>
        </>
      )}
    </svg>
  );
};

/**
 * S18 Pure SVG (stacked_cinema 1200x480): Final 50 / 30 / 20 Trio on Emerald Accent.
 */
const PocketRuleFinaleProp: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 24) * 0.025;
  const items = [
    { num: "$50", title: "TODAY JAR", sub: "Bills & Fun", color: "#FFFFFF" },
    { num: "$30", title: "SHIELD JAR", sub: "Storm Protection", color: COLORS.darkResolutionCyan },
    { num: "$20", title: "SNOWBALL JAR", sub: "500 Companies", color: COLORS.darkMonitorGlow },
  ];

  return (
    <svg width={1200} height={480} viewBox="0 0 1200 480" fill="none">
      {items.map((it, i) => {
        const x = 60 + i * 375;
        return (
          <g key={i} transform={`translate(${x}, 55) scale(${i === 2 ? pulse : 1})`} style={{ transformOrigin: "165px 180px" }}>
            <rect x={0} y={0} width={330} height={370} rx={28} fill="rgba(4,40,26,0.72)" stroke={it.color} strokeWidth={3} />
            <text x={165} y={165} textAnchor="middle" fill={it.color} fontFamily="Inter, sans-serif" fontWeight="900" fontSize={84}>
              {it.num}
            </text>
            <text x={165} y={240} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={28}>
              {it.title}
            </text>
            <text x={165} y={282} textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="Inter, sans-serif" fontWeight="600" fontSize={22}>
              {it.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const SceneProps: React.FC<{ sceneId: number }> = ({ sceneId }) => {
  switch (sceneId) {
    case 3:
      return <InvisibleMouseProp />;
    case 6:
      return <TenKGapProp />;
    case 9:
      return <UphillSnowballProp />;
    case 10:
      return <DoublePriceProp />;
    case 13:
      return <ThirtyYearCurveProp />;
    case 14:
      return <SixTimesRevealProp />;
    case 15:
      return <ThreeForcesProp />;
    case 16:
      return <ThreeJarsIntroProp />;
    case 17:
      return <UmbrellaAndSnowballJarsProp />;
    case 18:
    default:
      return <PocketRuleFinaleProp />;
  }
};
