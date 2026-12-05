import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * SCENE 01 OVERLAY: Subtle mint Pay-in-4 aura framing the smartphone cutout.
 */
export const Scene01PhoneOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame, [60, 150], [0.28, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="230"
        r="190"
        stroke="rgba(34,160,107,0.34)"
        strokeWidth="2.5"
        strokeDasharray="10 10"
      />
      <rect
        x="260"
        y="408"
        width="380"
        height="10"
        rx="5"
        fill="rgba(255,255,255,0.12)"
      />
      <rect
        x="260"
        y="408"
        width={380 * pulse}
        height="10"
        rx="5"
        fill="#22A06B"
        fillOpacity="0.88"
      />
    </svg>
  );
};

/**
 * SCENE 03 OVERLAY: Clean emerald 0% APR underline bar beneath the online shopping photo card.
 */
export const Scene03CheckoutOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const barP = interpolate(frame, [0, 130], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <rect x="110" y="406" width="680" height="12" rx="6" fill="rgba(255,255,255,0.16)" />
      <rect
        x="110"
        y="406"
        width={680 * barP}
        height="12"
        rx="6"
        fill="#22A06B"
        fillOpacity="0.92"
      />
    </svg>
  );
};

/**
 * SCENE 05 MIDGROUND: Pain-of-Paying meter dropping from 100% ($200) to 25% ($50 / -75% PAIN).
 */
export const Scene05CashPainMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const numbedP = interpolate(frame, [205, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const barWidth = interpolate(numbedP, [0, 1], [520, 130]);
  const barColor = numbedP > 0.35 ? "#D32F2F" : "#191919";

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="215"
        r="175"
        stroke="rgba(211,47,47,0.22)"
        strokeWidth="2"
        strokeDasharray="8 10"
      />
      <rect x="190" y="394" width="520" height="16" rx="8" fill="rgba(25,25,25,0.12)" />
      <rect
        x="190"
        y="394"
        width={barWidth}
        height="16"
        rx="8"
        fill={barColor}
        fillOpacity="0.88"
      />
      <text
        x="450"
        y="436"
        textAnchor="middle"
        fill={barColor}
        fontFamily="Inter, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="0.10em"
      >
        {numbedP > 0.35 ? "PAIN OF PAYING: 25% (-75% NUMBED)" : "PAIN OF PAYING: 100% ($200 CASH)"}
      </text>
    </svg>
  );
};

/**
 * SCENE 06 OVERLAY: Crimson +20% basket inflation bar below the retail bags photo.
 */
export const Scene06OverspendOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const boostP = interpolate(frame, [110, 225], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <rect x="96" y="406" width="708" height="14" rx="7" fill="rgba(255,255,255,0.14)" />
      <rect
        x="96"
        y="406"
        width={708 * boostP}
        height="14"
        rx="7"
        fill="#D32F2F"
        fillOpacity="0.90"
      />
    </svg>
  );
};

/**
 * SCENE 09 MIDGROUND: Checking balance gauge dipping negative with $35 bank overdraft alert.
 */
export const Scene09OverdraftMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const dropP = interpolate(frame, [45, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <circle
        cx="450"
        cy="218"
        r="175"
        stroke="rgba(211,47,47,0.28)"
        strokeWidth="2.5"
        strokeDasharray="10 8"
      />
      <rect x="190" y="396" width="520" height="14" rx="7" fill="rgba(25,25,25,0.10)" />
      <rect
        x="190"
        y="396"
        width={interpolate(dropP, [0, 1], [220, 520])}
        height="14"
        rx="7"
        fill="#D32F2F"
        fillOpacity="0.88"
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
        CHECKING BALANCE: -$35 OVERDRAFT (70% ON $50)
      </text>
    </svg>
  );
};

/**
 * SCENE 11 OVERLAY: Resolution Cyan #38E1E5 + Warm Monitor Glow #FFF0BD horizon rail
 * framing the cash-wallet Full-Price Rule card.
 */
export const Scene11FullPriceOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = interpolate(frame, [0, 120], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <defs>
        <radialGradient id="bnplS11Warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0BD" stopOpacity={0.30 * glow} />
          <stop offset="60%" stopColor="#38E1E5" stopOpacity={0.14 * glow} />
          <stop offset="100%" stopColor="#38E1E5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="450" cy="230" rx="400" ry="185" fill="url(#bnplS11Warm)" />
      <line
        x1="120"
        y1="406"
        x2="780"
        y2="406"
        stroke="#38E1E5"
        strokeWidth="3"
        strokeOpacity={0.78 * glow}
        strokeLinecap="round"
      />
    </svg>
  );
};
