import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * SCENE 01: Tax Timing Paradox (Dark Void Hook)
 * Twin glowing timeline rails showing 401(k) clipped at the EXIT (end)
 * and Roth IRA clipped at the START, with Zero-Blank-Frame visibility at frame 0.
 */
export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const gate401k = interpolate(frame, [118, 146], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const gateRoth = interpolate(frame, [286, 316], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const railSweep = interpolate(frame, [0, 90], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="760" height="420" viewBox="0 0 760 420" fill="none">
        <defs>
          <radialGradient id="hsaS01Bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#D32F2F" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="380" cy="210" rx="280" ry="150" fill="url(#hsaS01Bloom)" />

        {/* Top Track: 401(k) — Taxed at END */}
        <text
          x="120"
          y="108"
          fill="rgba(255,255,255,0.72)"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="0.08em"
        >
          401(k)
        </text>
        <line
          x1="120"
          y1="152"
          x2={120 + 520 * railSweep}
          y2="152"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="120" cy="152" r="9" fill="#FFFFFF" fillOpacity="0.88" />
        {/* Exit Crimson Tax Blade */}
        <g transform={`translate(640, 152) scale(${0.7 + 0.3 * gate401k})`} opacity={0.35 + 0.65 * gate401k}>
          <rect x="-5" y="-32" width="10" height="64" rx="4" fill="#D32F2F" />
          <circle cx="0" cy="0" r="22" stroke="#D32F2F" strokeWidth="2.5" strokeOpacity="0.75" />
        </g>

        {/* Bottom Track: Roth IRA — Taxed at START */}
        <text
          x="120"
          y="246"
          fill="rgba(255,255,255,0.72)"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="0.08em"
        >
          ROTH IRA
        </text>
        <line
          x1="120"
          y1="292"
          x2="640"
          y2="292"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="6 10"
        />
        <circle cx="640" cy="292" r="9" fill="#FFFFFF" fillOpacity="0.62" />
        {/* Start Crimson Tax Blade */}
        <g transform={`translate(120, 292) scale(${0.7 + 0.3 * gateRoth})`} opacity={0.28 + 0.72 * gateRoth}>
          <rect x="-5" y="-32" width="10" height="64" rx="4" fill="#D32F2F" />
          <circle cx="0" cy="0" r="22" stroke="#D32F2F" strokeWidth="2.5" strokeOpacity="0.75" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 03: The HSA Reveal (Deep Emerald Crest)
 * Three glowing concentric tax-shield rings around a minimalist architectural vault cross.
 */
export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.9 },
  });
  const rot = interpolate(frame, [0, 230], [0, 18]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="680" height="420" viewBox="0 0 680 420" fill="none">
        <defs>
          <radialGradient id="hsaS03Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="340" cy="210" r="185" fill="url(#hsaS03Glow)" />

        {/* Three concentric Tax-Shield Rings */}
        <circle
          cx="340"
          cy="210"
          r={148 * (0.9 + 0.1 * settle)}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2.5"
          strokeDasharray="16 10"
          transform={`rotate(${rot} 340 210)`}
        />
        <circle
          cx="340"
          cy="210"
          r={114 * (0.9 + 0.1 * settle)}
          stroke="rgba(200,230,217,0.55)"
          strokeWidth="3"
          transform={`rotate(${-rot * 1.4} 340 210)`}
        />
        <circle
          cx="340"
          cy="210"
          r={78 * (0.9 + 0.1 * settle)}
          fill="rgba(255,255,255,0.12)"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />

        {/* Crisp Architectural Medical Cross Emblem */}
        <rect x="328" y="172" width="24" height="76" rx="6" fill="#FFFFFF" />
        <rect x="302" y="198" width="76" height="24" rx="6" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

/**
 * SCENE 05: Here Is What They Miss (Dark Void Punctuation)
 * Electric Cyan optical aperture reticle locking sharply on "miss."
 */
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const lockP = interpolate(frame, [0, 68], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const radius = interpolate(lockP, [0, 1], [156, 98]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="680" height="420" viewBox="0 0 680 420" fill="none">
        <defs>
          <radialGradient id="hsaS05Cyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="340" cy="210" r="185" fill="url(#hsaS05Cyan)" />
        <circle cx="340" cy="210" r={radius} stroke="#00E5FF" strokeWidth="3" strokeOpacity="0.88" />
        <circle cx="340" cy="210" r={radius + 32} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeDasharray="6 10" />

        {/* Crosshair ticks */}
        <line x1="340" y1="74" x2="340" y2="112" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <line x1="340" y1="308" x2="340" y2="346" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <line x1="204" y1="210" x2="242" y2="210" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <line x1="438" y1="210" x2="476" y2="210" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <circle cx="340" cy="210" r="8" fill="#00E5FF" />
      </svg>
    </div>
  );
};

/**
 * SCENE 06: Skips Taxes Three Times in a Row (Deep Emerald Breakthrough)
 * Glowing white compound trajectory vaulting cleanly over 3 hurdle gates (1 -> 2 -> 3).
 */
export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const arcDraw = interpolate(frame, [0, 290], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  // 3 rising parabolic hops over 3 gate barriers
  const pathD = "M 130 290 Q 225 140 315 245 Q 405 110 495 205 Q 585 75 670 120";
  const gatesX = [225, 405, 585];
  const gateTriggers = [145, 225, 295];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        <line x1="110" y1="322" x2="690" y2="322" stroke="rgba(200,230,217,0.35)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Three bypassed tax hurdle gates */}
        {gatesX.map((gx, idx) => {
          const lit = frame >= gateTriggers[idx] ? 1 : 0.45;
          return (
            <g key={gx} opacity={lit}>
              <rect x={gx - 5} y="242" width="10" height="80" rx="5" fill="rgba(255,255,255,0.42)" />
              <circle cx={gx} cy="236" r="14" stroke="#FFFFFF" strokeWidth="2.5" fill="rgba(8,91,58,0.9)" />
              <text
                x={gx}
                y="241"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontWeight="800"
                fontSize="14"
              >
                {idx + 1}
              </text>
            </g>
          );
        })}

        {/* Vaulting exponential compound arc */}
        <path
          d={pathD}
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="820"
          strokeDashoffset={820 * (1 - arcDraw)}
          style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.45))" }}
        />

        {/* Apex node */}
        <circle cx="670" cy="120" r={6 + arcDraw * 5} fill="#FFFFFF" />
      </svg>
    </div>
  );
};

/**
 * SCENE 09: Half-Million-Dollar Gap (Light Studio Climax)
 * Twin architectural columns: Slate Brokerage ($340,702) capped by Crimson tax bite
 * vs. Towering Mint-Emerald HSA Vault Spire ($546,465), +$205,763 ahead.
 */
export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introP = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.9 },
  });
  const brokGrow = interpolate(frame, [30, 175], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });
  const hsaGrow = interpolate(frame, [245, 380], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const baseY = 365;
  const brokH = 172 * brokGrow; // ~62% of HSA height ($340.7K / $546.5K)
  const hsaH = 282 * hsaGrow;   // 100% height ($546.5K)

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.85 + 0.15 * introP,
      }}
    >
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        <defs>
          <linearGradient id="hsaS09Slate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="hsaS09Mint" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22A06B" />
            <stop offset="100%" stopColor="#085B3A" />
          </linearGradient>
        </defs>

        {/* Ground Plinth Line */}
        <line x1="120" y1={baseY} x2="660" y2={baseY} stroke="#B8B8B8" strokeWidth="3" strokeLinecap="round" />

        {/* Left Column: Normal Brokerage ($340,702) + Crimson Tax Slice */}
        <g>
          {/* Ghost ceiling showing pre-tax loss */}
          <rect
            x="195"
            y={baseY - 282}
            width="136"
            height={282 - brokH}
            rx="8"
            fill="rgba(211,47,47,0.10)"
            stroke="rgba(211,47,47,0.45)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <rect
            x="195"
            y={baseY - brokH}
            width="136"
            height={brokH}
            rx="10"
            fill="url(#hsaS09Slate)"
          />
          {/* Crimson Tax Cap */}
          <rect x="195" y={baseY - brokH} width="136" height="10" rx="4" fill="#D32F2F" />
          <text
            x="263"
            y={baseY - brokH - 18}
            textAnchor="middle"
            fill="#D32F2F"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="24"
          >
            $340,702
          </text>
        </g>

        {/* Right Column: Invested HSA ($546,465) */}
        <g>
          <rect
            x="449"
            y={baseY - hsaH}
            width="136"
            height={hsaH}
            rx="10"
            fill="url(#hsaS09Mint)"
            style={{ filter: "drop-shadow(0 14px 28px rgba(34,160,107,0.28))" }}
          />
          <text
            x="517"
            y={baseY - hsaH - 18}
            textAnchor="middle"
            fill="#085B3A"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="26"
          >
            $546,465
          </text>
        </g>

        {/* +$205,763 Gap Bracket */}
        {hsaGrow > 0.72 && (
          <g opacity={interpolate(hsaGrow, [0.72, 1], [0, 1])}>
            <line x1="348" y1={baseY - brokH} x2="432" y2={baseY - brokH} stroke="#525252" strokeWidth="1.8" strokeDasharray="4 4" />
            <line x1="348" y1={baseY - hsaH} x2="432" y2={baseY - hsaH} stroke="#22A06B" strokeWidth="2" strokeDasharray="4 4" />
            <text
              x="390"
              y={baseY - (brokH + hsaH) / 2 + 7}
              textAnchor="middle"
              fill="#22A06B"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
              fontSize="21"
            >
              +$205K
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
