import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * SCENE 01 OVERLAY: Crimson #D32F2F 50% vertical fracture laser cutting across
 * the modern SUV cutout when "loses half" hits (local f0270).
 */
export const Scene01DepreciationOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const slashP = interpolate(frame, [265, 305], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      {/* Grounded crimson telemetry ring */}
      <circle
        cx="450"
        cy="230"
        r="192"
        stroke="rgba(211,47,47,0.32)"
        strokeWidth="2"
        strokeDasharray="10 10"
      />
      {/* Vertical 50% Value Fracture Line */}
      <line
        x1="450"
        y1={230 - 150 * slashP}
        x2="450"
        y2={230 + 150 * slashP}
        stroke="#D32F2F"
        strokeWidth="4"
        strokeLinecap="round"
        strokeOpacity={0.35 + 0.65 * slashP}
        style={{ filter: "drop-shadow(0 0 10px rgba(211,47,47,0.85))" }}
      />
    </svg>
  );
};

/**
 * SCENE 02 OVERLAY: Crimson siphon arc framing the suburban driveway photo
 * indicating hidden retirement wealth drain.
 */
export const Scene02DrivewayOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const drainP = interpolate(frame, [130, 230], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <rect
        x="72"
        y="404"
        width="756"
        height="14"
        rx="7"
        fill="rgba(25,25,25,0.12)"
      />
      <rect
        x="72"
        y="404"
        width={756 * drainP}
        height="14"
        rx="7"
        fill="#D32F2F"
        fillOpacity="0.88"
      />
    </svg>
  );
};

/**
 * SCENE 04 MIDGROUND: 72-month crimson stretch rail behind the car key fob cutout.
 */
export const Scene04StretchMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const stretchP = interpolate(frame, [45, 190], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="225"
        r="165"
        stroke="rgba(211,47,47,0.22)"
        strokeWidth="2"
        strokeDasharray="8 10"
      />
      <rect x="190" y="396" width="520" height="14" rx="7" fill="rgba(25,25,25,0.10)" />
      <rect
        x="190"
        y="396"
        width={520 * stretchP}
        height="14"
        rx="7"
        fill="#D32F2F"
        fillOpacity="0.85"
      />
      <text
        x="450"
        y="436"
        textAnchor="middle"
        fill="#D32F2F"
        fontFamily="Inter, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="0.10em"
      >
        72 MONTHS • 7.0% APR
      </text>
    </svg>
  );
};

/**
 * SCENE 06 MIDGROUND: Endless rotating crimson loop ring behind the dashboard speedometer.
 */
export const Scene06DebtLoopMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 267], [0, 140]);

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="230"
        r="188"
        stroke="#D32F2F"
        strokeWidth="3.5"
        strokeOpacity="0.72"
        strokeDasharray="24 14"
        transform={`rotate(${rot} 450 230)`}
      />
      <circle
        cx="450"
        cy="230"
        r="212"
        stroke="rgba(25,25,25,0.15)"
        strokeWidth="1.5"
      />
    </svg>
  );
};

/**
 * SCENE 07 MIDGROUND: Mint #22A06B compounding flywheel rings behind the reliable used sedan cutout.
 */
export const Scene07UsedPivotMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const arcP = interpolate(frame, [240, 410], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="230"
        r="195"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="2"
        strokeDasharray="6 10"
      />
      <circle
        cx="450"
        cy="230"
        r="195"
        stroke="#22A06B"
        strokeWidth="4.5"
        strokeDasharray="1225"
        strokeDashoffset={1225 * (1 - arcP)}
        transform="rotate(-90 450 230)"
        strokeOpacity="0.88"
      />
    </svg>
  );
};

/**
 * SCENE 10 MIDGROUND: Three sequential Mint #22A06B pills lighting up around the steel car key:
 * 1. 20% DOWN (f0018) -> 2. 3 YRS MAX (f0260) -> 3. <= 8% INCOME (f0405).
 */
export const Scene10GuardrailsMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const pills = [
    { x: 185, trigger: 18, label: "20% DOWN" },
    { x: 450, trigger: 260, label: "3 YRS MAX" },
    { x: 715, trigger: 405, label: "8% INCOME" },
  ];

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="215"
        r="148"
        stroke="rgba(34,160,107,0.28)"
        strokeWidth="2"
        strokeDasharray="8 10"
      />
      {pills.map((p, idx) => {
        const active = frame >= p.trigger;
        const scale = active
          ? interpolate(frame, [p.trigger, p.trigger + 14], [0.88, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_QUINT,
            })
          : 0.9;
        return (
          <g key={p.label} transform={`translate(${p.x}, 422) scale(${scale})`} opacity={active ? 1 : 0.35}>
            <rect
              x="-86"
              y="-22"
              width="172"
              height="44"
              rx="22"
              fill={active ? "#22A06B" : "rgba(25,25,25,0.08)"}
              stroke="#22A06B"
              strokeWidth="2"
            />
            <text
              x="0"
              y="7"
              textAnchor="middle"
              fill={active ? "#FFFFFF" : "#191919"}
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              fontSize="16"
              letterSpacing="0.06em"
            >
              {idx + 1}. {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * SCENE 13 OVERLAY: Resolution Cyan #38E1E5 + Warm Monitor Glow #FFF0BD horizon rail
 * above the open American sunrise highway card.
 */
export const Scene13HorizonOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = interpolate(frame, [0, 90], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <defs>
        <radialGradient id="cptS13Warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0BD" stopOpacity={0.32 * glow} />
          <stop offset="60%" stopColor="#38E1E5" stopOpacity={0.14 * glow} />
          <stop offset="100%" stopColor="#38E1E5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="450" cy="230" rx="400" ry="185" fill="url(#cptS13Warm)" />
      <line
        x1="120"
        y1="406"
        x2="780"
        y2="406"
        stroke="#38E1E5"
        strokeWidth="3"
        strokeOpacity={0.75 * glow}
        strokeLinecap="round"
      />
    </svg>
  );
};
