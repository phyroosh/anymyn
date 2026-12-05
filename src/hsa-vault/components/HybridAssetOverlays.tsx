import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * SCENE 02 MIDGROUND: Three glowing Mint #22A06B bypass rings framing
 * the real stainless steel combination safe dial cutout ("zero times").
 */
export const Scene02BypassRingsMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame / 38) * Math.PI) * 0.03;
  const zeroGlow = interpolate(frame, [245, 290], [0.28, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="230"
        r={186 * pulse}
        stroke="#22A06B"
        strokeWidth="2.5"
        strokeOpacity={0.28 + 0.52 * zeroGlow}
        strokeDasharray="12 10"
      />
      <circle
        cx="450"
        cy="230"
        r="214"
        stroke="rgba(25,25,25,0.14)"
        strokeWidth="1.5"
      />
    </svg>
  );
};

/**
 * SCENE 04 MIDGROUND: Flat Crimson #D32F2F stagnant 82% cash bar + card swipe arc
 * behind the real minimalist plastic debit payment card cutout.
 */
export const Scene04CashTrapMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [300, 420], [0.25, 0.82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      {/* Subtle swipe motion arc */}
      <path
        d="M 180 120 Q 450 48 720 120"
        stroke="rgba(211,47,47,0.32)"
        strokeWidth="2.5"
        strokeDasharray="8 8"
      />
      {/* Flat stagnant cash meter along bottom of hero zone */}
      <rect x="210" y="408" width="480" height="14" rx="7" fill="rgba(25,25,25,0.10)" />
      <rect
        x="210"
        y="408"
        width={480 * fillP}
        height="14"
        rx="7"
        fill="#D32F2F"
        fillOpacity="0.86"
      />
    </svg>
  );
};

/**
 * SCENE 07 MIDGROUND: Three synchronized Mint #22A06B tax-gate arches
 * lighting sequentially on "going in" (f0017), "grows" (f0114), "coming out" (f0223)
 * framing the real brushed gold bullion bar cutout.
 */
export const Scene07TripleGatesMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const gates = [
    { x: 185, trigger: 15, label: "IN 0%" },
    { x: 450, trigger: 112, label: "GROW 0%" },
    { x: 715, trigger: 220, label: "OUT 0%" },
  ];

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      {gates.map((g, idx) => {
        const active = frame >= g.trigger ? 1 : 0.28;
        const ringScale =
          frame >= g.trigger
            ? interpolate(frame, [g.trigger, g.trigger + 16], [0.85, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT_QUINT,
              })
            : 0.85;
        return (
          <g key={g.label} transform={`translate(${g.x}, 414) scale(${ringScale})`} opacity={active}>
            <rect
              x="-66"
              y="-22"
              width="132"
              height="44"
              rx="22"
              fill={frame >= g.trigger ? "#22A06B" : "rgba(25,25,25,0.08)"}
              stroke="#22A06B"
              strokeWidth="2"
            />
            <text
              x="0"
              y="7"
              textAnchor="middle"
              fill={frame >= g.trigger ? "#FFFFFF" : "#191919"}
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              fontSize="18"
              letterSpacing="0.06em"
            >
              {idx + 1}. {g.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * SCENE 08 MIDGROUND: Subtle Electric Cyan #00E5FF 30-year orbit behind the
 * real strapped US $100 cash bundle cutout.
 */
export const Scene08PaycheckOrbitMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const arcP = interpolate(frame, [60, 290], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="235"
        r="195"
        stroke="rgba(0,229,255,0.22)"
        strokeWidth="2"
        strokeDasharray="6 10"
      />
      <circle
        cx="450"
        cy="235"
        r="195"
        stroke="#00E5FF"
        strokeWidth="3.5"
        strokeDasharray="1225"
        strokeDashoffset={1225 * (1 - arcP)}
        transform="rotate(-90 450 235)"
        strokeOpacity="0.68"
      />
    </svg>
  );
};

/**
 * SCENE 10 OVERLAY: Cyan #00E5FF optical preservation seal scanning across
 * the real archival leather medical receipt folio cutout.
 */
export const Scene10ReceiptSealOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const scanY = interpolate(frame % 150, [0, 75, 150], [115, 345, 115]);

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <line
        x1="210"
        y1={scanY}
        x2="690"
        y2={scanY}
        stroke="#00E5FF"
        strokeWidth="2.5"
        strokeOpacity="0.55"
        style={{ filter: "drop-shadow(0 0 8px rgba(0,229,255,0.8))" }}
      />
    </svg>
  );
};

/**
 * SCENE 11 MIDGROUND: Crisp Resolution Cyan #38E1E5 unlock halo behind
 * the unlocked brushed brass padlock cutout ("AFTER 65").
 */
export const Scene11UnlockHaloMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const ringP = interpolate(frame, [0, 48], [0.6, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="230"
        r={168 * ringP}
        stroke="#38E1E5"
        strokeWidth="2.5"
        strokeOpacity="0.72"
      />
      <circle
        cx="450"
        cy="230"
        r={196 * ringP}
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.5"
        strokeDasharray="8 8"
      />
    </svg>
  );
};

/**
 * SCENE 12 OVERLAY: Warm #FFF0BD & Resolution Cyan #38E1E5 minimalist horizon rail
 * framing the steel bank vault door card.
 */
export const Scene12VaultHorizonOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const railReveal = interpolate(frame, [0, 36], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <line
        x1={450 - 320 * railReveal}
        y1="428"
        x2={450 + 320 * railReveal}
        y2="428"
        stroke="#FFF0BD"
        strokeWidth="2.5"
        strokeOpacity="0.88"
        strokeLinecap="round"
      />
      <circle cx={450 + 320 * railReveal} cy="428" r="5" fill="#38E1E5" />
    </svg>
  );
};
