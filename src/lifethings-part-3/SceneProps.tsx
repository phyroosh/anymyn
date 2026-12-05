import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Midground / Fallback: Crimson menu freeze targeting rings.
 */
export const Scene01MenuReticle: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08);
  const lockSpring = spring({
    frame: Math.max(0, frame - 80),
    fps: 60,
    config: { damping: 14, stiffness: 120 },
  });
  const outerR = interpolate(lockSpring, [0, 1], [176, 152]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="menuRadar" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkCrimson} stopOpacity={0.26 * pulse} />
          <stop offset="100%" stopColor={COLORS.darkCrimson} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="230" r="195" fill="url(#menuRadar)" />
      <circle
        cx="450"
        cy="230"
        r={outerR}
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="3"
        strokeDasharray="14 10"
        opacity={0.55 + 0.3 * pulse}
        transform={`rotate(${frame * 0.35} 450 230)`}
      />
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 450 230)`}>
          <line x1="450" y1="68" x2="450" y2="96" stroke={COLORS.darkCrimson} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

/**
 * S02 Pure SVG: Floating choice pills snapping into a crimson NOPE trap lock.
 */
const ChoicesNopeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const snap = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 14, stiffness: 120 } });
  const trapGlow = interpolate(snap, [0, 1], [0.15, 0.95]);
  const shakeX = snap > 0.05 && snap < 0.9 ? Math.sin(frame * 0.9) * 5 * (1 - snap) : 0;

  return (
    <svg width="780" height="400" viewBox="0 0 780 400">
      <g transform={`translate(${shakeX}, 0)`}>
        {/* Left: Grid of glowing option pills */}
        {Array.from({ length: 12 }).map((_, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = 105 + col * 88;
          const y = 92 + row * 62;
          const floatY = Math.sin(frame * 0.05 + idx * 0.7) * 3;
          const dimmed = interpolate(snap, [0, 1], [1, 0.28]);
          return (
            <g key={idx} transform={`translate(0, ${floatY})`} opacity={dimmed}>
              <rect
                x={x}
                y={y}
                width="74"
                height="44"
                rx="12"
                fill="#FFFFFF"
                stroke="#CCCCCC"
                strokeWidth="2.5"
              />
              <circle cx={x + 22} cy={y + 22} r="7" fill={idx % 2 === 0 ? "#1E4E79" : "#909090"} opacity="0.65" />
              <rect x={x + 36} y={y + 18} width="24" height="8" rx="4" fill="#B0B0B0" />
            </g>
          );
        })}

        {/* Arrow connecting options to brain trap */}
        <path
          d="M 385 200 L 455 200"
          stroke={COLORS.lightCrimson}
          strokeWidth="5"
          strokeLinecap="round"
          opacity={0.45 + 0.55 * snap}
        />
        <polygon
          points="450,188 474,200 450,212"
          fill={COLORS.lightCrimson}
          opacity={0.45 + 0.55 * snap}
        />

        {/* Right: Brain Silhouette Lock Trap */}
        <g transform="translate(595, 200)">
          <circle
            cx="0"
            cy="0"
            r="108"
            fill="#FFFFFF"
            stroke={COLORS.lightCrimson}
            strokeWidth="6"
            opacity={0.35 + 0.65 * snap}
          />
          {/* Stylized Brain Curves */}
          <path
            d="M -45 -18 C -60 -55, -15 -72, 0 -48 C 15 -72, 60 -55, 45 -18 C 68 -8, 65 36, 36 44 C 24 62, -24 62, -36 44 C -65 36, -68 -8, -45 -18 Z"
            fill="rgba(211, 47, 47, 0.12)"
            stroke="#191919"
            strokeWidth="4.5"
          />
          <line x1="0" y1="-44" x2="0" y2="48" stroke="#191919" strokeWidth="3" opacity="0.4" />
          {/* Red X Stamp */}
          <g opacity={trapGlow} transform={`scale(${interpolate(snap, [0, 1], [1.45, 1])})`}>
            <line x1="-26" y1="-26" x2="26" y2="26" stroke={COLORS.lightCrimson} strokeWidth="10" strokeLinecap="round" />
            <line x1="26" y1="-26" x2="-26" y2="26" stroke={COLORS.lightCrimson} strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
};

/**
 * S03 Midground Accent over Jam Table Photo: Warm golden editorial border.
 */
export const Scene03JamBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.68 + 0.32 * Math.sin(frame * 0.06);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect
        x="68"
        y="18"
        width="764"
        height="424"
        rx="20"
        fill="none"
        stroke={COLORS.darkMonitorGlow}
        strokeWidth="2.5"
        strokeOpacity={0.35 * pulse}
      />
    </svg>
  );
};

/**
 * S04 Pure SVG: 100 Tasters Grid — 97 dim out leaving ONLY 3 crimson jars.
 */
const HundredTastersGridProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dimPhase = spring({ frame: Math.max(0, frame - 270), fps, config: { damping: 16, stiffness: 85 } });
  const pulse = 0.8 + 0.2 * Math.sin(frame * 0.12);

  return (
    <svg width="760" height="420" viewBox="0 0 760 420">
      {/* 10x10 Grid of 100 tasters */}
      {Array.from({ length: 100 }).map((_, idx) => {
        const col = idx % 10;
        const row = Math.floor(idx / 10);
        const cx = 135 + col * 54;
        const cy = 48 + row * 34;
        const isBuyer = idx < 3;
        const dimmedOpacity = interpolate(dimPhase, [0, 1], [0.55, 0.16]);

        if (isBuyer) {
          const r = interpolate(dimPhase, [0, 1], [9, 13]);
          return (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r={r * 1.6}
                fill={COLORS.darkCrimson}
                opacity={0.28 * pulse * dimPhase}
              />
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={COLORS.darkCrimson}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          );
        }

        return (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="8.5"
            fill="#FFFFFF"
            opacity={dimmedOpacity}
          />
        );
      })}
    </svg>
  );
};

/**
 * S05 Foreground Overlay / Fallback alongside Cutout Jam Jar:
 * Shows 3 vs 30 (10x Mint Emerald growth bars) beside the isolated strawberry jam jar.
 */
export const Scene05TenXOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surge = spring({ frame: Math.max(0, frame - 410), fps, config: { damping: 14, stiffness: 95 } });
  const bar30Height = interpolate(surge, [0, 1], [28, 250]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Center: Subtle Mint Ring behind centered cutout jam jar (x=450) */}
      <circle
        cx="450"
        cy="230"
        r="152"
        fill="rgba(34, 160, 107, 0.10)"
        stroke={COLORS.lightMint}
        strokeWidth="3"
        strokeDasharray="10 8"
      />

      {/* Left: 3 of 100 (24 Jars) */}
      <g transform="translate(105, 60)">
        <line x1="0" y1="290" x2="140" y2="290" stroke="#BDBDBD" strokeWidth="3" strokeLinecap="round" />
        <rect x="32" y="265" width="76" height="25" rx="8" fill={COLORS.lightCrimson} opacity="0.88" />
        <text x="70" y="250" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="32">
          3
        </text>
        <text x="70" y="324" textAnchor="middle" fill={COLORS.lightSecondary} fontFamily="sans-serif" fontWeight="700" fontSize="16">
          24 JARS
        </text>
      </g>

      {/* Right: 30 of 100 (6 Jars) */}
      <g transform="translate(655, 60)">
        <line x1="0" y1="290" x2="140" y2="290" stroke="#BDBDBD" strokeWidth="3" strokeLinecap="round" />
        <rect
          x="26"
          y={290 - bar30Height}
          width="88"
          height={bar30Height}
          rx="12"
          fill={COLORS.lightMint}
        />
        <text
          x="70"
          y={290 - bar30Height - 16}
          textAnchor="middle"
          fill={COLORS.lightMint}
          fontFamily="sans-serif"
          fontWeight="900"
          fontSize="38"
        >
          {Math.round(interpolate(surge, [0, 1], [3, 30]))}
        </text>
        <text x="70" y="324" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="800" fontSize="16">
          6 JARS
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: Tiny Brain Juggler easily catching 3 glowing Electric Cyan snacks.
 */
const BrainJugglerThreeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame * 0.065;

  // 3 snacks orbiting smoothly in a clean figure-8 arc
  const snacks = [0, 1, 2].map((idx) => {
    const phase = t + (idx * (Math.PI * 2)) / 3;
    const x = 450 + Math.sin(phase) * 145;
    const y = 148 - Math.abs(Math.cos(phase)) * 92;
    return { x, y, idx };
  });

  const leftHandY = 250 + Math.sin(t * 2) * 14;
  const rightHandY = 250 - Math.sin(t * 2) * 14;

  return (
    <svg width="900" height="440" viewBox="0 0 900 440">
      {/* Dashed Figure-8 Arc */}
      <ellipse cx="450" cy="140" rx="155" ry="74" fill="none" stroke="rgba(0,229,255,0.20)" strokeWidth="2.5" strokeDasharray="8 8" />

      {/* 3 Cyan Snacks */}
      {snacks.map((s) => (
        <g key={s.idx}>
          <circle cx={s.x} cy={s.y} r="28" fill={COLORS.darkCyan} opacity="0.20" />
          <circle cx={s.x} cy={s.y} r="18" fill={COLORS.darkCyan} stroke="#FFFFFF" strokeWidth="3" />
        </g>
      ))}

      {/* Playful Brain Juggler Character */}
      <g transform="translate(450, 295)">
        {/* Body */}
        <path d="M -52 75 C -52 15, 52 15, 52 75 Z" fill="#FFFFFF" opacity="0.92" />
        {/* Head / Brain */}
        <circle cx="0" cy="-24" r="46" fill="#0F2A44" stroke={COLORS.darkCyan} strokeWidth="4" />
        {/* Cute focused eyes */}
        <circle cx="-14" cy="-26" r="5.5" fill="#FFFFFF" />
        <circle cx="14" cy="-26" r="5.5" fill="#FFFFFF" />
        <path d="M -12 -6 Q 0 6 12 -6" fill="none" stroke={COLORS.darkCyan} strokeWidth="3.5" strokeLinecap="round" />

        {/* Agile Juggling Hands */}
        <circle cx="-125" cy={leftHandY - 295} r="18" fill={COLORS.darkCyan} stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="125" cy={rightHandY - 295} r="18" fill={COLORS.darkCyan} stroke="#FFFFFF" strokeWidth="3" />
      </g>
    </svg>
  );
};

/**
 * S07 Pure SVG: 24 Jars Raining Down -> Juggler Panics & Drops Them All -> Crimson Freeze!
 */
const JugglerOverloadFreezeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dropStart = spring({ frame: Math.max(0, frame - 210), fps, config: { damping: 12, stiffness: 80 } });
  const freezeLock = spring({ frame: Math.max(0, frame - 430), fps, config: { damping: 15, stiffness: 110 } });

  const panicShake = frame > 75 && frame < 230 ? Math.sin(frame * 1.1) * 7 : 0;

  return (
    <svg width="900" height="440" viewBox="0 0 900 440">
      {/* 24 Falling Crimson/Amber Jars */}
      {Array.from({ length: 24 }).map((_, idx) => {
        const col = idx % 8;
        const row = Math.floor(idx / 8);
        const baseX = 165 + col * 81 + (row % 2) * 16;
        const startY = 38 + row * 56 + Math.sin(frame * 0.14 + idx) * 8;
        const fallY = interpolate(dropStart, [0, 1], [startY, 372 + (idx % 3) * 14]);
        const rot = interpolate(dropStart, [0, 1], [Math.sin(idx) * 14, (idx % 2 === 0 ? 1 : -1) * 58]);
        const opacity = interpolate(freezeLock, [0, 1], [0.92, 0.35]);

        return (
          <g key={idx} transform={`translate(${baseX}, ${fallY}) rotate(${rot})`} opacity={opacity}>
            <rect x="-14" y="-18" width="28" height="34" rx="6" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="2" />
            <rect x="-11" y="-23" width="22" height="7" rx="2" fill="#E0E0E0" />
          </g>
        );
      })}

      {/* Panicked / Frozen Brain Juggler */}
      <g transform={`translate(${450 + panicShake}, 288)`}>
        {/* Ice Freeze Crystal Ring when brain freezes */}
        {freezeLock > 0.02 && (
          <polygon
            points="0,-95 78,-48 78,48 0,95 -78,48 -78,-48"
            fill="rgba(211,47,47,0.16)"
            stroke={COLORS.darkCrimson}
            strokeWidth="4"
            opacity={freezeLock}
          />
        )}
        <circle cx="0" cy="-16" r="46" fill="#181818" stroke={COLORS.darkCrimson} strokeWidth="4.5" />
        {/* Wide panicked eyes */}
        <circle cx="-15" cy="-20" r="8" fill="#FFFFFF" />
        <circle cx="15" cy="-20" r="8" fill="#FFFFFF" />
        <circle cx="-15" cy="-20" r="3" fill="#080808" />
        <circle cx="15" cy="-20" r="3" fill="#080808" />
        {/* Wavy panic mouth */}
        <path d="M -14 4 Q -7 -2 0 4 Q 7 10 14 4" fill="none" stroke={COLORS.darkCrimson} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * S08 Midground Accent over Notebook Photo: Crisp Mint framing badge.
 */
export const Scene08CheatCodeBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.07);
  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <rect
        x="68"
        y="18"
        width="764"
        height="424"
        rx="20"
        fill="none"
        stroke={COLORS.lightMint}
        strokeWidth="3"
        strokeOpacity={0.42 * pulse}
      />
    </svg>
  );
};

/**
 * S09 Pure SVG: Cluttered options dissolve -> Top 3 glowing cards -> Card #1 locks Cyan + Warm Glow.
 */
const TopThreeSelectorProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hideClutter = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 16, stiffness: 85 } });
  const pickLock = spring({ frame: Math.max(0, frame - 205), fps, config: { damping: 12, stiffness: 120 } });

  const clutterOpacity = interpolate(hideClutter, [0, 1], [0.55, 0.06]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <defs>
        <radialGradient id="topThreeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.22" />
          <stop offset="100%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="215" r="220" fill="url(#topThreeGlow)" />

      {/* Background faded clutter tiles hiding away */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const x = 135 + col * 165;
        const y = 52 + row * 112;
        return (
          <rect
            key={idx}
            x={x}
            y={y}
            width="135"
            height="82"
            rx="14"
            fill="#242424"
            opacity={clutterOpacity}
          />
        );
      })}

      {/* Clean Top 3 Cards */}
      {[0, 1, 2].map((i) => {
        const x = 195 + i * 190;
        const isChosen = i === 0;
        const scale = isChosen ? interpolate(pickLock, [0, 1], [1, 1.09]) : interpolate(pickLock, [0, 1], [1, 0.94]);
        const cardOpacity = isChosen ? 1 : interpolate(pickLock, [0, 1], [0.9, 0.45]);
        const stroke = isChosen ? COLORS.darkResolutionCyan : "#555555";

        return (
          <g
            key={i}
            transform={`translate(${x + 65}, 210) scale(${scale}) translate(${-(x + 65)}, -210)`}
            opacity={cardOpacity}
          >
            <rect
              x={x}
              y="125"
              width="130"
              height="170"
              rx="18"
              fill={isChosen ? "#0E282B" : "#151515"}
              stroke={stroke}
              strokeWidth={isChosen ? "4.5" : "2.5"}
            />
            <text
              x={x + 65}
              y="185"
              textAnchor="middle"
              fill={isChosen ? COLORS.darkMonitorGlow : "#888888"}
              fontFamily="sans-serif"
              fontWeight="900"
              fontSize="36"
            >
              #{i + 1}
            </text>
            {isChosen && (
              <path
                d={`M ${x + 42} 232 L ${x + 58} 248 L ${x + 90} 214`}
                fill="none"
                stroke={COLORS.darkResolutionCyan}
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.35 + 0.65 * pickLock}
              />
            )}
          </g>
        );
      })}

      {/* Educational disclaimer inside Golden Action Box (Y <= 1280 equivalent inside 460h hero) */}
      <text
        x="450"
        y="436"
        textAnchor="middle"
        fill="rgba(255,255,255,0.48)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="16"
      >
        Educational psychology explainer · Source: Iyengar &amp; Lepper (2000)
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01MenuReticle />;
    case 2:
      return <ChoicesNopeProp />;
    case 3:
      return <Scene03JamBadge />;
    case 4:
      return <HundredTastersGridProp />;
    case 5:
      return <Scene05TenXOverlay />;
    case 6:
      return <BrainJugglerThreeProp />;
    case 7:
      return <JugglerOverloadFreezeProp />;
    case 8:
      return <Scene08CheatCodeBadge />;
    case 9:
      return <TopThreeSelectorProp />;
    default:
      return null;
  }
};
