import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Fallback / Midground: Split swap question emblem between $20 green paper and pizza.
 */
export const Scene01TradeArc: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.08);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="230" r="145" fill="rgba(34, 160, 107, 0.08)" stroke={COLORS.darkMint} strokeWidth="2.5" strokeDasharray="10 8" opacity={pulse} />
      <circle cx="450" cy="230" r="46" fill="#141414" stroke={COLORS.darkMonitorGlow} strokeWidth="3.5" />
      <text x="450" y="246" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="42">
        ?
      </text>
    </svg>
  );
};

/**
 * S02 Midground / Fallback: Crossed "NO EAT" & "NO HEAT" badges flanking the $20 bill cutout.
 */
export const Scene02PaperCheckBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop1 = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14, stiffness: 120 } });
  const pop2 = spring({ frame: Math.max(0, frame - 140), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="230" r="165" fill="rgba(211, 47, 47, 0.06)" stroke={COLORS.lightCrimson} strokeWidth="2.5" strokeDasharray="8 10" />

      {/* Left: NO EAT */}
      <g transform={`translate(115, 230) scale(${0.85 + 0.15 * pop1})`} opacity={0.45 + 0.55 * pop1}>
        <circle cx="0" cy="0" r="56" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="800" fontSize="16">
          FOOD
        </text>
        <text x="0" y="20" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          ZERO
        </text>
        <line x1="-38" y1="-38" x2="38" y2="38" stroke={COLORS.lightCrimson} strokeWidth="5" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Right: NO HEAT */}
      <g transform={`translate(785, 230) scale(${0.85 + 0.15 * pop2})`} opacity={0.45 + 0.55 * pop2}>
        <circle cx="0" cy="0" r="56" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="800" fontSize="16">
          WARMTH
        </text>
        <text x="0" y="20" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          ZERO
        </text>
        <line x1="-38" y1="-38" x2="38" y2="38" stroke={COLORS.lightCrimson} strokeWidth="5" strokeLinecap="round" opacity="0.65" />
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: $20 Paper Bill Morphs into a Glowing Emerald & Gold THANK-YOU TICKET.
 */
const BillToTicketProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const morph = spring({ frame: Math.max(0, frame - 390), fps, config: { damping: 14, stiffness: 110 } });
  const ticketPop = spring({ frame: Math.max(0, frame - 515), fps, config: { damping: 12, stiffness: 130 } });

  const billX = interpolate(morph, [0, 1], [190, 275]);
  const billOpacity = interpolate(morph, [0, 1], [1, 0.25]);
  const ticketScale = interpolate(ticketPop, [0, 1], [0.92, 1.08]);
  const glowPulse = 0.65 + 0.35 * Math.sin(frame * 0.1);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="ticketGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkMonitorGlow} stopOpacity={0.28 * glowPulse} />
          <stop offset="100%" stopColor={COLORS.darkMonitorGlow} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="480" cy="230" r="210" fill="url(#ticketGlow)" />

      {/* Left: Fading $20 Cotton Paper Bill */}
      <g transform={`translate(${billX}, 230) rotate(-6)`} opacity={billOpacity}>
        <rect x="-110" y="-58" width="220" height="116" rx="10" fill="#D4E8D4" stroke="#2E6B47" strokeWidth="4" />
        <rect x="-98" y="-46" width="196" height="92" rx="6" fill="none" stroke="#2E6B47" strokeWidth="2" strokeDasharray="6 4" />
        <text x="0" y="10" textAnchor="middle" fill="#18492C" fontFamily="sans-serif" fontWeight="900" fontSize="38">
          $20
        </text>
        <text x="0" y="34" textAnchor="middle" fill="#2E6B47" fontFamily="sans-serif" fontWeight="700" fontSize="14">
          7¢ PAPER
        </text>
      </g>

      {/* Center Arrow */}
      <path d="M 330 230 L 395 230" stroke={COLORS.darkMonitorGlow} strokeWidth="5" strokeLinecap="round" opacity={0.45 + 0.55 * morph} />
      <polygon points="390,218 415,230 390,242" fill={COLORS.darkMonitorGlow} opacity={0.45 + 0.55 * morph} />

      {/* Right: Golden Perforated THANK-YOU TICKET */}
      <g transform={`translate(615, 230) scale(${ticketScale})`}>
        {/* Ticket body with notched sides */}
        <path
          d="M -165 -84 L 165 -84 L 165 -26 A 24 24 0 0 0 165 26 L 165 84 L -165 84 L -165 26 A 24 24 0 0 0 -165 -26 Z"
          fill={COLORS.darkMonitorGlow}
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <rect x="-142" y="-66" width="284" height="132" rx="8" fill="none" stroke="#085B3A" strokeWidth="3" strokeDasharray="8 6" />
        <text x="0" y="-14" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="24" letterSpacing="2">
          THANK-YOU
        </text>
        <text x="0" y="24" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="42" letterSpacing="3">
          TICKET
        </text>
        <text x="0" y="54" textAnchor="middle" fill="#206B47" fontFamily="sans-serif" fontWeight="800" fontSize="14">
          GOOD FOR 1 PIZZA OR ANYTHING
        </text>
      </g>
    </svg>
  );
};

/**
 * S04 Foreground Overlay over Chicken Cutout: Pizza Stand slams "NO CHICKENS!" barrier at local f348.
 */
export const Scene04ChickenGateOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 340), fps, config: { damping: 12, stiffness: 150 } });
  const gateY = interpolate(slam, [0, 1], [-30, 0]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Pizza Stand Badge on Left (facing the left-looking chicken) */}
      <g transform="translate(120, 225)">
        <rect x="-82" y="-78" width="164" height="156" rx="20" fill="#181818" stroke={COLORS.darkMonitorGlow} strokeWidth="3.5" />
        <circle cx="0" cy="-16" r="38" fill="#F2B138" stroke="#D32F2F" strokeWidth="5" />
        <circle cx="-11" cy="-21" r="6.5" fill="#D32F2F" />
        <circle cx="13" cy="-8" r="6.5" fill="#D32F2F" />
        <circle cx="-4" cy="4" r="5.5" fill="#D32F2F" />
        <text x="0" y="54" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="19">
          PIZZA SHOP
        </text>
      </g>

      {/* Crimson Barrier X Gate Slamming Between Pizza Shop & Chicken */}
      <g transform={`translate(268, ${225 + gateY})`} opacity={0.25 + 0.75 * slam}>
        <circle cx="0" cy="0" r="44" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3.5" />
        <line x1="-18" y1="-18" x2="18" y2="18" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        <line x1="18" y1="-18" x2="-18" y2="18" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * S05 Pure SVG: Tangled 3-Way Barter Maze (Chicken -> Extra Shoes -> Pizza) for ONE trade.
 */
const BarterMazeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dashOffset = -frame * 1.4;
  const lockPop = spring({ frame: Math.max(0, frame - 305), fps, config: { damping: 12, stiffness: 120 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Tangled Crimson Dashed Paths */}
      <path
        d="M 215 245 C 290 70, 420 390, 450 180 C 480 60, 620 380, 685 245"
        fill="none"
        stroke={COLORS.lightCrimson}
        strokeWidth="5"
        strokeDasharray="14 10"
        strokeDashoffset={dashOffset}
      />
      <path
        d="M 685 245 C 580 410, 320 400, 215 245"
        fill="none"
        stroke="#888888"
        strokeWidth="3.5"
        strokeDasharray="8 8"
      />

      {/* Node 1: You (Chicken) */}
      <g transform="translate(190, 235)">
        <circle cx="0" cy="0" r="78" fill="#FFFFFF" stroke="#191919" strokeWidth="4.5" />
        <text x="0" y="-12" textAnchor="middle" fill="#D32F2F" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          HAS
        </text>
        <text x="0" y="22" textAnchor="middle" fill="#191919" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          CHICKEN
        </text>
      </g>

      {/* Node 2: Middle Stranger (Extra Shoes) */}
      <g transform="translate(450, 145) scale(1.03)">
        <circle cx="0" cy="0" r="92" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="5" />
        <text x="0" y="-14" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="15">
          WANTS CHICKEN
        </text>
        <text x="0" y="18" textAnchor="middle" fill="#191919" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          HAS SHOES
        </text>
      </g>

      {/* Node 3: Pizza Maker (Wants Shoes) */}
      <g transform="translate(710, 235)">
        <circle cx="0" cy="0" r="78" fill="#FFFFFF" stroke="#191919" strokeWidth="4.5" />
        <text x="0" y="-12" textAnchor="middle" fill="#22A06B" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          HAS
        </text>
        <text x="0" y="22" textAnchor="middle" fill="#191919" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          PIZZA
        </text>
      </g>

      {/* Center Lock Badge */}
      <g transform={`translate(450, 360) scale(${0.88 + 0.12 * lockPop})`}>
        <rect x="-175" y="-26" width="350" height="52" rx="26" fill={COLORS.lightCrimson} />
        <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="19">
          3 PEOPLE · ONLY 1 TRADE!
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Midground Accent over Bakery Counter Card: Glowing emerald/gold ticket flow.
 */
export const Scene06TicketGlideBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect
        x="68"
        y="18"
        width="764"
        height="424"
        rx="22"
        fill="none"
        stroke={COLORS.darkMonitorGlow}
        strokeWidth="3"
        strokeOpacity={0.48 * pulse}
      />
    </svg>
  );
};

/**
 * S07 Pure SVG: Ticket Flood Printer (10 -> 100 tickets) over Locked 10 Pizzas Shelf!
 */
const TicketPrinterFloodProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const printProgress = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 20, stiffness: 55 } });
  const ticketCount = Math.round(interpolate(printProgress, [0, 1], [10, 100]));
  const rattle = frame > 110 && frame < 340 ? Math.sin(frame * 1.4) * 4 : 0;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Top: Copy Machine Printing 10x Tickets */}
      <g transform={`translate(${450 + rattle}, 82)`}>
        <rect x="-150" y="-44" width="300" height="84" rx="16" fill="#1D1D1D" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          TICKET PRINTER
        </text>
        <text x="0" y="24" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="24">
          {ticketCount} TICKETS
        </text>
      </g>

      {/* Flooding Falling Paper Tickets */}
      {Array.from({ length: 18 }).map((_, idx) => {
        const col = idx % 6;
        const row = Math.floor(idx / 6);
        const startY = 148 + row * 38;
        const dropY = interpolate(printProgress, [0, 1], [startY - 25, startY + 34]) + Math.sin(frame * 0.1 + idx) * 6;
        const x = 185 + col * 105 + (row % 2) * 28;
        const rot = ((idx % 5) - 2) * 8;
        const visible = idx < 3 + Math.floor(printProgress * 15);
        if (!visible) return null;
        return (
          <g key={idx} transform={`translate(${x}, ${dropY}) rotate(${rot})`}>
            <rect x="-28" y="-13" width="56" height="26" rx="4" fill={idx > 2 ? COLORS.darkCrimson : COLORS.darkMint} stroke="#FFFFFF" strokeWidth="1.8" />
            <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="13">
              TICKET
            </text>
          </g>
        );
      })}

      {/* Bottom: Locked Shelf Holding EXACTLY 10 Pizzas (Unchanged!) */}
      <g transform="translate(450, 362)">
        <rect x="-320" y="-46" width="640" height="92" rx="16" fill="#141414" stroke={COLORS.darkCyan} strokeWidth="3" />
        {Array.from({ length: 10 }).map((_, i) => {
          const px = -270 + i * 60;
          return (
            <g key={i} transform={`translate(${px}, -10)`}>
              <circle cx="0" cy="0" r="20" fill="#F2B138" stroke="#D32F2F" strokeWidth="3" />
              <circle cx="-6" cy="-5" r="3.5" fill="#D32F2F" />
              <circle cx="7" cy="3" r="3.5" fill="#D32F2F" />
            </g>
          );
        })}
        <text x="0" y="32" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="18">
          STILL ONLY 10 PIZZAS ON THE TABLE
        </text>
      </g>
    </svg>
  );
};

/**
 * S08 Foreground/Midground Overlay alongside Whole Pizza Cutout: 1 Ticket -> 10 Tickets Stack.
 */
export const Scene08TenXTowerOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stackGrow = spring({ frame: Math.max(0, frame - 125), fps, config: { damping: 14, stiffness: 105 } });
  const visibleCount = Math.max(1, Math.round(interpolate(stackGrow, [0, 1], [1, 10])));

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="230" r="165" fill="rgba(211, 47, 47, 0.08)" stroke={COLORS.lightCrimson} strokeWidth="3" strokeDasharray="10 8" />

      {/* Left: Before (1 Ticket) */}
      <g transform="translate(125, 290)">
        <rect x="-52" y="-18" width="104" height="36" rx="6" fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="2.5" />
        <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="16">
          1 TICKET
        </text>
        <text x="0" y="42" textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="15">
          BEFORE
        </text>
      </g>

      {/* Right: After (10 Tickets Towering) */}
      <g transform="translate(775, 310)">
        {Array.from({ length: visibleCount }).map((_, idx) => (
          <rect
            key={idx}
            x="-52"
            y={-26 - idx * 20}
            width="104"
            height="22"
            rx="5"
            fill={COLORS.lightCrimson}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        ))}
        <text
          x="0"
          y={-36 - visibleCount * 20}
          textAnchor="middle"
          fill={COLORS.lightCrimson}
          fontFamily="sans-serif"
          fontWeight="900"
          fontSize="26"
        >
          {visibleCount}×
        </text>
        <text x="0" y="22" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="15">
          AFTER
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Pocket Rule Resolution — Real Stuff Anchors Paper Tickets (+ compliant Fed footer).
 */
const RealStuffScaleProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lock = spring({ frame: Math.max(0, frame - 580), fps, config: { damping: 14, stiffness: 100 } });
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  const beamTilt = interpolate(lock, [0, 1], [-8, -12]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="sealGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkResolutionCyan} stopOpacity={0.22 * pulse} />
          <stop offset="100%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="215" r="215" fill="url(#sealGlow)" />

      {/* Center Fulcrum Pillar */}
      <polygon points="450,185 426,355 474,355" fill="#1D2F32" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
      <rect x="370" y="355" width="160" height="16" rx="8" fill={COLORS.darkResolutionCyan} />

      {/* Tilted Balance Beam (Real Stuff heavier on Left) */}
      <g transform={`translate(450, 195) rotate(${beamTilt})`}>
        <rect x="-240" y="-6" width="480" height="12" rx="6" fill="#FFFFFF" />

        {/* Left Heavy Side: REAL STUFF (Pizza + Work Tools + Home) */}
        <g transform="translate(-210, 58)">
          <rect x="-110" y="-36" width="220" height="98" rx="20" fill="#0F2A2E" stroke={COLORS.darkResolutionCyan} strokeWidth="4" />
          <circle cx="-48" cy="13" r="24" fill="#F2B138" stroke="#D32F2F" strokeWidth="3.5" />
          <rect x="8" y="-13" width="52" height="52" rx="10" fill={COLORS.darkMint} stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="34" y="20" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
            ★
          </text>
          <text x="0" y="90" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="20">
            REAL STUFF
          </text>
        </g>

        {/* Right Light Side: PAPER TICKET */}
        <g transform="translate(210, -28)">
          <rect x="-78" y="-28" width="156" height="56" rx="10" fill={COLORS.darkMonitorGlow} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="8" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="22">
            TICKET
          </text>
          <text x="0" y="-42" textAnchor="middle" fill="#B8B8B8" fontFamily="sans-serif" fontWeight="800" fontSize="16">
            MONEY
          </text>
        </g>
      </g>

      {/* Compliant Educational Footer inside Golden Action Box */}
      <text
        x="450"
        y="436"
        textAnchor="middle"
        fill="rgba(255,255,255,0.50)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="16"
      >
        Educational finance explainer · Sources: Federal Reserve &amp; U.S. BEP
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01TradeArc />;
    case 2:
      return <Scene02PaperCheckBadge />;
    case 3:
      return <BillToTicketProp />;
    case 4:
      return <Scene04ChickenGateOverlay />;
    case 5:
      return <BarterMazeProp />;
    case 6:
      return <Scene06TicketGlideBadge />;
    case 7:
      return <TicketPrinterFloodProp />;
    case 8:
      return <Scene08TenXTowerOverlay />;
    case 9:
      return <RealStuffScaleProp />;
    default:
      return null;
  }
};
