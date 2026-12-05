import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { FONTS } from "../../fonts";
import { GoldCoin } from "./GoldCoin";

export const SalaryEnvelopes: React.FC<{
  leftAmount?: string;
  rightAmount?: string;
  highlightRight?: boolean;
}> = ({ leftAmount = "₹60,000", rightAmount = "₹80,000", highlightRight = true }) => {
  const frame = useCurrentFrame();

  // Entrance easing
  const enterProgress = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const arrowProgress = interpolate(frame, [12, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const rightY = highlightRight
    ? interpolate(enterProgress, [0, 1], [80, 0])
    : 0;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
        position: "relative",
        padding: "40px 20px",
      }}
    >
      {/* LEFT ENVELOPE: ₹60,000 */}
      <div
        style={{
          width: 320,
          height: 220,
          backgroundColor: "#FFFFFF",
          borderRadius: 16,
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.04)",
          border: "1px solid rgba(0, 0, 0, 0.08)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          opacity: 0.85,
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            fontFamily: FONTS.condensedGothic,
            letterSpacing: "0.15em",
            color: "rgba(0, 0, 0, 0.4)",
            marginBottom: 8,
          }}
        >
          PREVIOUS SALARY
        </div>
        <div
          style={{
            fontFamily: FONTS.primarySans,
            fontSize: 42,
            fontWeight: 800,
            color: COLORS.voidBlack,
            letterSpacing: "-0.03em",
          }}
        >
          {leftAmount}
        </div>
      </div>

      {/* ARROW & ROLLING COIN */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          width: 140,
        }}
      >
        <svg width="120" height="40" viewBox="0 0 120 40">
          <path
            d="M 10 20 L 100 20 M 85 10 L 105 20 L 85 30"
            fill="none"
            stroke={COLORS.wealthGold}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="140"
            strokeDashoffset={140 * (1 - arrowProgress)}
          />
        </svg>
        <div
          style={{
            marginTop: 10,
            scale: arrowProgress,
          }}
        >
          <GoldCoin size={54} label="₹" />
        </div>
      </div>

      {/* RIGHT ENVELOPE: ₹80,000 (Rises dramatically) */}
      <div
        style={{
          width: 350,
          height: 240,
          backgroundColor: "#FFFFFF",
          borderRadius: 18,
          boxShadow: `0 24px 50px rgba(245, 186, 66, 0.28), 0 8px 24px rgba(0, 0, 0, 0.08)`,
          border: `2px solid ${COLORS.wealthGold}`,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          translate: `0px ${rightY}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -14,
            backgroundColor: COLORS.wealthGold,
            color: "#000",
            fontSize: 16,
            fontWeight: 800,
            fontFamily: FONTS.condensedGothic,
            letterSpacing: "0.18em",
            padding: "4px 16px",
            borderRadius: 999,
          }}
        >
          NEW PAYCHECK
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            fontFamily: FONTS.condensedGothic,
            letterSpacing: "0.15em",
            color: "rgba(0, 0, 0, 0.4)",
            marginBottom: 8,
          }}
        >
          AFTER RAISE
        </div>
        <div
          style={{
            fontFamily: FONTS.primarySans,
            fontSize: 50,
            fontWeight: 800,
            color: COLORS.voidBlack,
            letterSpacing: "-0.04em",
          }}
        >
          {rightAmount}
        </div>
      </div>
    </div>
  );
};
