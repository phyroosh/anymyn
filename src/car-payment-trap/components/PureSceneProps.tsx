import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * SCENE 03: Dealer Monthly Payment Illusion (Deep Emerald Canvas)
 * Exposes how dealership financing hides $50,000 total vehicle cost behind a monthly payment needle.
 */
export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.9 },
  });
  const strikeProgress = interpolate(frame, [66, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const dialSweep = interpolate(frame, [175, 275], [-68, 52], {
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
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        <defs>
          <radialGradient id="cptS03Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="390" cy="210" r="190" fill="url(#cptS03Glow)" />

        {/* Left Muted Tag: Total Car Cost ($50,000) Crossed Out */}
        <g transform={`translate(185, 210) scale(${0.92 + 0.08 * settle})`} opacity={frame >= 165 ? 0.35 : 0.95}>
          <rect
            x="-115"
            y="-72"
            width="230"
            height="144"
            rx="18"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2.5"
          />
          <text
            x="0"
            y="-16"
            textAnchor="middle"
            fill="#C8E6D9"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="0.12em"
          >
            TOTAL COST
          </text>
          <text
            x="0"
            y="26"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="38"
          >
            $50,000
          </text>
          <line
            x1="-92"
            y1="42"
            x2={-92 + 184 * strikeProgress}
            y2={42 - 72 * strikeProgress}
            stroke="#D32F2F"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>

        {/* Right Dial: Dealer Monthly Payment Focus ($787/MO) */}
        <g transform={`translate(565, 225) scale(${0.92 + 0.08 * settle})`}>
          <path
            d="M -115 20 A 115 115 0 0 1 115 20"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 15 -84 A 115 115 0 0 1 115 20"
            stroke="#D32F2F"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Needle */}
          <g transform={`rotate(${dialSweep} 0 20)`}>
            <line x1="0" y1="20" x2="0" y2="-82" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="20" r="14" fill="#D32F2F" stroke="#FFFFFF" strokeWidth="3" />
          </g>
          <text
            x="0"
            y="84"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="34"
          >
            $787 / MO
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 05: $60,000+ Paid vs $22,000 Year-5 Value (Dark Void Sculptural Columns)
 * Visualizes paying $60,239 cash out for an asset worth $22,500 by Year 5.
 */
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introP = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 175, mass: 0.9 },
  });
  const paidGrow = interpolate(frame, [10, 88], [0.42, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const valDrop = interpolate(frame, [175, 265], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const baseY = 368;
  const paidH = 278 * paidGrow; // $60,239 cash spent
  const valH = 104 * valDrop;   // $22,500 value left (-55% + interest gap)

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.86 + 0.14 * introP,
      }}
    >
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        <defs>
          <linearGradient id="cptS05Paid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D32F2F" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
          <linearGradient id="cptS05Slate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        <line x1="120" y1={baseY} x2="660" y2={baseY} stroke="rgba(255,255,255,0.28)" strokeWidth="3" strokeLinecap="round" />

        {/* Left Column: Total Paid ($60,239) */}
        <g>
          <rect
            x="195"
            y={baseY - paidH}
            width="138"
            height={paidH}
            rx="10"
            fill="url(#cptS05Paid)"
            style={{ filter: "drop-shadow(0 12px 26px rgba(211,47,47,0.35))" }}
          />
          <text
            x="264"
            y={baseY - paidH - 18}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="26"
          >
            $60,239 PAID
          </text>
        </g>

        {/* Right Column: Year-5 Value ($22,500) + Dashed Ghost Depreciation Zone */}
        <g>
          <rect
            x="447"
            y={baseY - 232}
            width="138"
            height={232 - valH}
            rx="8"
            fill="rgba(211,47,47,0.08)"
            stroke="rgba(211,47,47,0.48)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <rect
            x="447"
            y={baseY - valH}
            width="138"
            height={valH}
            rx="10"
            fill="url(#cptS05Slate)"
          />
          <rect x="447" y={baseY - valH} width="138" height="8" rx="3" fill="#D32F2F" />
          <text
            x="516"
            y={baseY - valH - 18}
            textAnchor="middle"
            fill="#D32F2F"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="26"
          >
            $22,500 WORTH
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 08: 35-Year Exponential Staircase ($1,146,941 @ 8%) (Light Studio Climax)
 */
export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.9 },
  });
  const sweep = interpolate(frame, [0, 140], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const bars = [
    { yr: "5Y", h: 32, label: "$37K" },
    { yr: "10Y", h: 52, label: "$91K" },
    { yr: "15Y", h: 82, label: "$173K" },
    { yr: "20Y", h: 122, label: "$295K" },
    { yr: "25Y", h: 174, label: "$476K" },
    { yr: "30Y", h: 234, label: "$745K" },
    { yr: "35Y", h: 300, label: "$1.14M" },
  ];
  const baseY = 365;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.86 + 0.14 * settle,
      }}
    >
      <svg width="800" height="420" viewBox="0 0 800 420" fill="none">
        <defs>
          <linearGradient id="cptS08Mint" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22A06B" />
            <stop offset="100%" stopColor="#085B3A" />
          </linearGradient>
        </defs>

        <line x1="90" y1={baseY} x2="710" y2={baseY} stroke="#B8B8B8" strokeWidth="3" strokeLinecap="round" />

        {bars.map((b, i) => {
          const x = 115 + i * 82;
          const barScale = interpolate(sweep, [i * 0.08, Math.min(1, i * 0.08 + 0.55)], [0.35, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const curH = b.h * barScale;
          const isFinal = i === bars.length - 1;
          return (
            <g key={b.yr}>
              <rect
                x={x}
                y={baseY - curH}
                width="56"
                height={curH}
                rx="8"
                fill={isFinal ? "url(#cptS08Mint)" : "rgba(34,160,107,0.45)"}
                stroke={isFinal ? "#085B3A" : "none"}
                strokeWidth={isFinal ? "2.5" : "0"}
                style={isFinal ? { filter: "drop-shadow(0 12px 24px rgba(34,160,107,0.34))" } : undefined}
              />
              <text
                x={x + 28}
                y={baseY + 26}
                textAnchor="middle"
                fill="#525252"
                fontFamily="Inter, sans-serif"
                fontWeight="700"
                fontSize="16"
              >
                {b.yr}
              </text>
              {(isFinal || i === 0 || i === 3) && (
                <text
                  x={x + 28}
                  y={baseY - curH - 12}
                  textAnchor="middle"
                  fill={isFinal ? "#085B3A" : "#191919"}
                  fontFamily="Inter, sans-serif"
                  fontWeight={isFinal ? "900" : "700"}
                  fontSize={isFinal ? "24" : "17"}
                >
                  {b.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * SCENE 09: Precision 20 / 3 / 8 Vault Lock (Dark Void)
 * Three mechanical dial tumblers snapping sequentially at local frames 195 ("20"), 242 ("3"), 278 ("8").
 */
export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const dials = [
    { x: 190, num: "20", sub: "% DOWN", trigger: 193 },
    { x: 390, num: "3", sub: "YRS MAX", trigger: 240 },
    { x: 590, num: "8", sub: "% INCOME", trigger: 276 },
  ];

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
        <defs>
          <radialGradient id="cptS09Cyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="390" cy="210" rx="330" ry="155" fill="url(#cptS09Cyan)" />

        {dials.map((d) => {
          const lit = frame >= d.trigger;
          const pop = lit
            ? interpolate(frame, [d.trigger, d.trigger + 14], [0.88, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT_EXPO,
              })
            : 0.92;
          return (
            <g key={d.num} transform={`translate(${d.x}, 210) scale(${pop})`}>
              <circle
                cx="0"
                cy="-12"
                r="76"
                fill={lit ? "rgba(0,229,255,0.14)" : "rgba(255,255,255,0.04)"}
                stroke={lit ? "#00E5FF" : "rgba(255,255,255,0.28)"}
                strokeWidth={lit ? "4" : "2"}
              />
              <circle
                cx="0"
                cy="-12"
                r="92"
                stroke={lit ? "rgba(0,229,255,0.45)" : "rgba(255,255,255,0.12)"}
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
              <text
                x="0"
                y="8"
                textAnchor="middle"
                fill={lit ? "#00E5FF" : "#FFFFFF"}
                fontFamily="Inter, sans-serif"
                fontWeight="900"
                fontSize="56"
              >
                {d.num}
              </text>
              <text
                x="0"
                y="112"
                textAnchor="middle"
                fill={lit ? "#FFFFFF" : "#B8B8B8"}
                fontFamily="Inter, sans-serif"
                fontWeight="800"
                fontSize="18"
                letterSpacing="0.12em"
              >
                {d.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * SCENE 11: Walk Away Threshold Barrier (Dark Void)
 * Bold crimson warning barrier snapping shut on "breaks that rule, walk away."
 */
export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const barDrop = interpolate(frame, [20, 68], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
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
        <circle cx="380" cy="210" r="142" stroke="#D32F2F" strokeWidth="4" strokeOpacity={0.35 + 0.65 * barDrop} />
        <circle cx="380" cy="210" r="172" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeDasharray="8 10" />
        <line
          x1="275"
          y1="315"
          x2={275 + 210 * barDrop}
          y2={315 - 210 * barDrop}
          stroke="#D32F2F"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <text
          x="380"
          y="224"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, sans-serif"
          fontWeight="900"
          fontSize="44"
          opacity="0.92"
        >
          NO DEAL
        </text>
      </svg>
    </div>
  );
};

/**
 * SCENE 12: End the Forever Payment (Deep Emerald)
 * Heavy steel chain links snapping open in crisp bright vector light.
 */
export const Scene12Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const snapSplit = interpolate(frame, [65, 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const gap = 36 * snapSplit;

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
        {/* Left Chain Link */}
        <g transform={`translate(${-gap}, 0) rotate(${-10 * snapSplit} 275 210)`}>
          <rect
            x="165"
            y="165"
            width="175"
            height="90"
            rx="45"
            stroke="#FFFFFF"
            strokeWidth="16"
          />
        </g>

        {/* Right Chain Link */}
        <g transform={`translate(${gap}, 0) rotate(${10 * snapSplit} 485 210)`}>
          <rect
            x="420"
            y="165"
            width="175"
            height="90"
            rx="45"
            stroke="#FFFFFF"
            strokeWidth="16"
          />
        </g>

        {/* Center Snap Sparks */}
        <line x1="380" y1="108" x2="380" y2="146" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity={0.35 + 0.65 * snapSplit} />
        <line x1="380" y1="274" x2="380" y2="312" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity={0.35 + 0.65 * snapSplit} />
      </svg>
    </div>
  );
};
