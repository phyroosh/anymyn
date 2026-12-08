import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Midground / Fallback: Steel Vault Box frame behind the $100 deposit bill cutout.
 */
export const Scene01VaultBoxOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lock = spring({ frame: Math.max(0, frame - 145), fps, config: { damping: 13, stiffness: 130 } });
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  const lockDrop = interpolate(lock, [0, 1], [-18, 0]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect
        x="220"
        y="75"
        width="460"
        height="310"
        rx="28"
        fill="rgba(34, 160, 107, 0.08)"
        stroke={COLORS.darkMint}
        strokeWidth="3"
        strokeDasharray="12 8"
        opacity={pulse}
      />
      <g transform={`translate(165, ${295 + lockDrop})`} opacity={0.4 + 0.6 * lock}>
        <rect x="-42" y="-12" width="84" height="68" rx="12" fill="#181818" stroke={COLORS.darkCrimson} strokeWidth="3.5" />
        <path d="M -22 -12 V -32 A 22 22 0 0 1 22 -32 V -12" fill="none" stroke={COLORS.darkCrimson} strokeWidth="5" />
        <text x="0" y="32" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          ?
        </text>
      </g>
    </svg>
  );
};

/**
 * S02 Pure SVG: Vault door locked on left while sneaky Back Door swings open on right as $90 sneaks out.
 */
const SneaksBackDoorProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const swing = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 110 } });
  const sneak = interpolate(frame, [20, 185], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const doorWidth = interpolate(swing, [0, 1], [110, 32]);
  const bill1X = interpolate(sneak, [0, 1], [440, 680]);
  const bill2X = interpolate(sneak, [0, 1], [410, 610]);
  const bill3X = interpolate(sneak, [0, 1], [380, 540]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Ground line */}
      <line x1="120" y1="365" x2="780" y2="365" stroke="#CCCCCC" strokeWidth="3" />

      {/* Bank Building Body */}
      <rect x="190" y="105" width="320" height="260" rx="18" fill="#FFFFFF" stroke={COLORS.lightText} strokeWidth="4" />
      <polygon points="170,115 350,42 530,115" fill={COLORS.lightText} />
      <text x="350" y="96" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="18" letterSpacing="2">
        BANK
      </text>

      {/* Locked Front Vault Door */}
      <circle cx="275" cy="245" r="52" fill="#E6E6E6" stroke={COLORS.lightText} strokeWidth="4" />
      <circle cx="275" cy="245" r="18" fill={COLORS.lightText} />
      <line x1="275" y1="210" x2="275" y2="280" stroke="#FFFFFF" strokeWidth="4" />
      <line x1="240" y1="245" x2="310" y2="245" stroke="#FFFFFF" strokeWidth="4" />

      {/* Sneaky Open Back Doorway on Right Side */}
      <rect x="445" y="185" width="95" height="180" rx="6" fill="#085B3A" stroke={COLORS.lightText} strokeWidth="3" />
      <rect x="445" y="185" width={doorWidth} height="180" rx="4" fill={COLORS.lightCrimson} stroke={COLORS.lightText} strokeWidth="3" />

      {/* Dotted Sneaker Path Out the Back */}
      <path d="M 490 340 Q 610 345 735 315" fill="none" stroke={COLORS.lightCrimson} strokeWidth="4" strokeDasharray="10 8" />

      {/* Sneaking Dollar Bills */}
      {[
        { x: bill3X, y: 295, rot: -10 },
        { x: bill2X, y: 278, rot: 8 },
        { x: bill1X, y: 262, rot: -6 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
          <rect x="-42" y="-22" width="84" height="44" rx="6" fill="#D4E8D4" stroke="#085B3A" strokeWidth="3" />
          <text x="0" y="7" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="20">
            $30
          </text>
        </g>
      ))}
    </svg>
  );
};

/**
 * S03 Midground / Fallback: $10 Shelf on Left + $90 Arrow Flowing to Lemonade Stand Cutout.
 */
export const Scene03ShelfLoanOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flow = spring({ frame: Math.max(0, frame - 165), fps, config: { damping: 14, stiffness: 105 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left: Tiny $10 Left on Vault Shelf */}
      <g transform="translate(125, 240)">
        <rect x="-78" y="-74" width="156" height="148" rx="18" fill="rgba(4, 40, 26, 0.72)" stroke={COLORS.accentSecondary} strokeWidth="3" />
        <rect x="-56" y="18" width="112" height="10" rx="4" fill="#FFFFFF" />
        <rect x="-44" y="-18" width="88" height="36" rx="6" fill={COLORS.darkMonitorGlow} stroke="#085B3A" strokeWidth="2.5" />
        <text x="0" y="7" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="20">
          $10
        </text>
        <text x="0" y="52" textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="14">
          ON SHELF
        </text>
      </g>

      {/* Arrow Toward Lemonade Stand */}
      <path
        d="M 215 240 L 295 240"
        stroke={COLORS.darkMonitorGlow}
        strokeWidth="5"
        strokeDasharray="8 6"
        opacity={0.4 + 0.6 * flow}
      />
      <polygon points="290,228 314,240 290,252" fill={COLORS.darkMonitorGlow} opacity={0.4 + 0.6 * flow} />
    </svg>
  );
};

/**
 * S04 Pure SVG: Your Cash Spinning the Bank Profit Machine.
 */
const CashProfitGearProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spin = interpolate(frame, [0, 327], [0, 240]);
  const glow = spring({ frame: Math.max(0, frame - 245), fps, config: { damping: 13, stiffness: 120 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left: YOUR $100 Badge */}
      <g transform="translate(175, 230)">
        <circle cx="0" cy="0" r="80" fill="#111C1E" stroke={COLORS.darkCyan} strokeWidth="4" />
        <text x="0" y="-6" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="34">
          $100
        </text>
        <text x="0" y="26" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="16">
          YOUR CASH
        </text>
      </g>

      {/* Center Spinning Gear */}
      <g transform={`translate(450, 230) rotate(${spin})`}>
        <circle cx="0" cy="0" r="76" fill="#0F2A22" stroke={COLORS.darkMint} strokeWidth="6" strokeDasharray="24 14" />
        <circle cx="0" cy="0" r="40" fill="#080808" stroke={COLORS.darkMint} strokeWidth="4" />
      </g>
      <text x="450" y="238" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="22">
        BANK
      </text>

      {/* Connectors */}
      <line x1="262" y1="230" x2="365" y2="230" stroke={COLORS.darkCyan} strokeWidth="5" strokeDasharray="8 6" />
      <line x1="535" y1="230" x2="638" y2="230" stroke={COLORS.darkMint} strokeWidth="5" strokeDasharray="8 6" />

      {/* Right: PROFIT Engine */}
      <g transform={`translate(725, 230) scale(${0.92 + 0.14 * glow})`}>
        <circle cx="0" cy="0" r="82" fill={COLORS.darkMint} stroke="#FFFFFF" strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill="#080808" fontFamily="sans-serif" fontWeight="900" fontSize="34">
          $$$
        </text>
        <text x="0" y="26" textAnchor="middle" fill="#080808" fontFamily="sans-serif" fontWeight="900" fontSize="15">
          PROFITS
        </text>
      </g>
    </svg>
  );
};

/**
 * S05 Midground / Fallback: +$11 Extra Loan Rent Tower Beside Dollar Stack Cutout.
 */
export const Scene05PlusElevenOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: Math.max(0, frame - 115), fps, config: { damping: 13, stiffness: 120 } });
  const barH = interpolate(rise, [0, 1], [20, 180]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform="translate(135, 340)">
        <rect x="-54" y={-barH} width="108" height={barH} rx="14" fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="3.5" />
        <text x="0" y={-barH - 18} textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="30">
          +$11
        </text>
        <text x="0" y="28" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="800" fontSize="15">
          EXTRA RENT
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: Scale Shock — Giant $11 Bank Stack vs. Tiny 40¢ Coin Crumb.
 */
const ScaleElevenVsFortyCentsProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: Math.max(0, frame - 165), fps, config: { damping: 12, stiffness: 125 } });
  const tilt = interpolate(drop, [0, 1], [-8, -16]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Center Fulcrum */}
      <polygon points="450,210 426,370 474,370" fill="#042E1D" stroke={COLORS.darkMonitorGlow} strokeWidth="3" />
      <rect x="365" y="370" width="170" height="16" rx="8" fill={COLORS.darkMonitorGlow} />

      {/* Beam Tilted Heavy to Bank's Left Side */}
      <g transform={`translate(450, 220) rotate(${tilt})`}>
        <rect x="-250" y="-7" width="500" height="14" rx="7" fill="#FFFFFF" />

        {/* Left: Giant $11 Bank Stack */}
        <g transform="translate(-205, -20)">
          {Array.from({ length: 5 }).map((_, i) => (
            <rect
              key={i}
              x="-72"
              y={-32 - i * 24}
              width="144"
              height="24"
              rx="6"
              fill={COLORS.darkMint}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
          ))}
          <text x="0" y="-156" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="34">
            +$11
          </text>
          <text x="0" y="42" textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="15">
            BANK KEEPS
          </text>
        </g>

        {/* Right: Tiny 40¢ Coin */}
        <g transform="translate(215, -28)">
          <circle cx="0" cy="-12" r="24" fill={COLORS.darkMonitorGlow} stroke={COLORS.darkCrimson} strokeWidth="4" />
          <text x="0" y="-5" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="16">
            40¢
          </text>
          <text x="0" y="48" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="15">
            YOU GET
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S07 Pure SVG: Everybody Knocks at Once — Door Vibrating & Only $10 Left on Shelf.
 */
const EverybodyKnocksBankRunProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const knockActive = frame >= 150 && frame <= 320;
  const rattle = knockActive ? Math.sin(frame * 1.4) * 7 : 0;
  const shelfFlash = spring({ frame: Math.max(0, frame - 395), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left: Crowd Knocking Pulses */}
      {[155, 230, 305].map((yPos, idx) => {
        const wave = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.22 + idx));
        return (
          <g key={idx} transform={`translate(220, ${yPos})`} opacity={frame > 130 ? wave : 0.35}>
            <circle cx="-40" cy="0" r="24" fill="#1A1A1A" stroke={COLORS.darkCrimson} strokeWidth="3.5" />
            <path d="M 0 -14 L 24 0 L 0 14" fill="none" stroke={COLORS.darkCrimson} strokeWidth="4" strokeLinecap="round" />
            <path d="M 20 -18 L 44 0 L 20 18" fill="none" stroke={COLORS.darkCrimson} strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      })}

      {/* Center: Shaking Vault Box with Empty Shelves & Single $10 */}
      <g transform={`translate(${540 + rattle}, 230)`}>
        <rect x="-155" y="-145" width="310" height="290" rx="22" fill="#141414" stroke={COLORS.darkCrimson} strokeWidth="4" />
        {/* Top Shelf (Empty!) */}
        <line x1="-115" y1="-40" x2="115" y2="-40" stroke="#444444" strokeWidth="6" strokeLinecap="round" />
        <text x="0" y="-65" textAnchor="middle" fill="#666666" fontFamily="sans-serif" fontWeight="800" fontSize="16">
          LENT OUT ($90)
        </text>
        {/* Bottom Shelf (Only $10!) */}
        <line x1="-115" y1="85" x2="115" y2="85" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <g transform={`scale(${0.95 + 0.12 * shelfFlash})`}>
          <rect x="-56" y="25" width="112" height="52" rx="8" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="59" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="28">
            $10
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S08 Foreground Overlay over Classic Bank Building Card: Giant FDIC $250K Safety Shield.
 */
export const Scene08SafetyShieldOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 135 } });
  const scale = interpolate(slam, [0, 1], [0.82, 1.05]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(145, 225) scale(${scale})`}>
        <path
          d="M 0 -92 L 76 -64 V 10 C 76 58 38 92 0 110 C -38 92 -76 58 -76 10 V -64 Z"
          fill="#085B3A"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
        <path
          d="M 0 -70 L 56 -48 V 8 C 56 44 28 70 0 85 C -28 70 -56 44 -56 8 V -48 Z"
          fill="none"
          stroke={COLORS.darkMonitorGlow}
          strokeWidth="3"
        />
        <text x="0" y="-12" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          FDIC
        </text>
        <text x="0" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          $250K
        </text>
        <text x="0" y="50" textAnchor="middle" fill={COLORS.accentSecondary} fontFamily="sans-serif" fontWeight="800" fontSize="13">
          SAFE
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Dusty Treasure Chest -> Active Lending Gear Sharing Way More (+ compliant footer).
 */
const PocketRuleLendingGearProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: Math.max(0, frame - 240), fps, config: { damping: 14, stiffness: 105 } });
  const shareBoost = spring({ frame: Math.max(0, frame - 485), fps, config: { damping: 12, stiffness: 115 } });
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  const spin = interpolate(frame, [0, 673], [0, 320]);
  const youBarW = interpolate(shareBoost, [0, 1], [34, 240]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="gearGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkResolutionCyan} stopOpacity={0.22 * pulse} />
          <stop offset="100%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="215" r="215" fill="url(#gearGlow)" />

      {/* Left: Dusty Treasure Chest (Crossed Out) */}
      <g transform="translate(215, 225)" opacity={interpolate(flip, [0, 1], [1, 0.35])}>
        <rect x="-78" y="-32" width="156" height="96" rx="12" fill="#2A221A" stroke="#8C6E4A" strokeWidth="4" />
        <path d="M -78 -32 Q 0 -86 78 -32 Z" fill="#3D3124" stroke="#8C6E4A" strokeWidth="4" />
        <rect x="-14" y="-32" width="28" height="32" rx="4" fill={COLORS.darkMonitorGlow} />
        <line x1="-64" y1="-64" x2="64" y2="64" stroke={COLORS.darkCrimson} strokeWidth="7" strokeLinecap="round" opacity={flip} />
        <text x="0" y="94" textAnchor="middle" fill="#B8B8B8" fontFamily="sans-serif" fontWeight="800" fontSize="15">
          DUSTY CHEST
        </text>
      </g>

      {/* Right: Lending Machine Gear + Bigger Saver Slice Bar */}
      <g transform="translate(610, 200)">
        <g transform={`translate(0, -42) rotate(${spin})`}>
          <circle cx="0" cy="0" r="68" fill="#0F2A2E" stroke={COLORS.darkResolutionCyan} strokeWidth="6" strokeDasharray="22 12" />
          <circle cx="0" cy="0" r="34" fill="#080808" stroke={COLORS.darkMint} strokeWidth="4" />
        </g>
        <text x="0" y="-34" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          $
        </text>

        {/* Share Slice Comparison Bar */}
        <g transform="translate(-120, 72)">
          <rect x="0" y="0" width="240" height="34" rx="10" fill="#182426" stroke="#334B4F" strokeWidth="2.5" />
          <rect x="0" y="0" width={youBarW} height="34" rx="10" fill={COLORS.darkResolutionCyan} />
          <text x="120" y="60" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="18">
            {shareBoost > 0.5 ? "BETTER BANK = 10× MORE FOR YOU" : "PICK A BETTER SHARE"}
          </text>
        </g>
      </g>

      {/* Compliant Educational Footer inside Golden Action Box */}
      <text
        x="450"
        y="442"
        textAnchor="middle"
        fill="rgba(255,255,255,0.50)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="16"
      >
        Educational finance explainer · Sources: FDIC &amp; Federal Reserve
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01VaultBoxOverlay />;
    case 2:
      return <SneaksBackDoorProp />;
    case 3:
      return <Scene03ShelfLoanOverlay />;
    case 4:
      return <CashProfitGearProp />;
    case 5:
      return <Scene05PlusElevenOverlay />;
    case 6:
      return <ScaleElevenVsFortyCentsProp />;
    case 7:
      return <EverybodyKnocksBankRunProp />;
    case 8:
      return <Scene08SafetyShieldOverlay />;
    case 9:
      return <PocketRuleLendingGearProp />;
    default:
      return null;
  }
};
