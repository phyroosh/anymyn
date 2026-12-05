import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { FONTS } from "../../fonts";
import { CoinStack } from "./GoldCoin";

export const SavingsLedger: React.FC<{
  isJump?: boolean;
}> = ({ isJump = false }) => {
  const frame = useCurrentFrame();

  const writeProgress = interpolate(frame, [6, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Numeric counter ticking from 12000 to 22000
  const savingsNumber = Math.round(
    interpolate(writeProgress, [0, 1], [12000, 22000])
  );

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 560,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Hardcover Open Ledger Book */}
      <div
        style={{
          width: 580,
          height: 380,
          backgroundColor: "#F7F5EE",
          borderRadius: 16,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45), 0 4px 12px rgba(0,0,0,0.1)",
          border: "4px solid #3E2723",
          display: "flex",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Book Spine Center Crease */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 8,
            translate: "-50% 0",
            background: "linear-gradient(to right, rgba(0,0,0,0.2), transparent, rgba(0,0,0,0.2))",
            zIndex: 10,
          }}
        />

        {/* Left Page (Previous History) */}
        <div
          style={{
            flex: 1,
            padding: "32px 28px",
            borderRight: "1px solid #DDD",
            fontFamily: "monospace",
            fontSize: 13,
            color: "#4E342E",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 12, borderBottom: "2px solid #8D6E63" }}>
            MONTHLY LEDGER
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span>BASE SAVINGS:</span>
            <span>₹12,000</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, color: COLORS.wealthGold }}>
            <span>50% HIKE ALLOC:</span>
            <span>+₹10,000</span>
          </div>
        </div>

        {/* Right Page (New Entry with Pen) */}
        <div
          style={{
            flex: 1,
            padding: "32px 28px",
            fontFamily: FONTS.primarySans,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: "#795548",
              letterSpacing: "0.15em",
              marginBottom: 8,
            }}
          >
            TOTAL MONTHLY SAVINGS
          </div>

          <div
            style={{
              fontSize: isJump ? 52 : 44,
              fontWeight: 900,
              color: COLORS.voidBlack,
              letterSpacing: "-0.04em",
            }}
          >
            ₹{savingsNumber.toLocaleString("en-IN")}
          </div>

          {/* Cyan Glowing Underline */}
          <div
            style={{
              marginTop: 10,
              height: 4,
              width: `${writeProgress * 100}%`,
              backgroundColor: COLORS.electricCyan,
              boxShadow: `0 0 16px ${COLORS.electricCyan}`,
              borderRadius: 2,
            }}
          />

          <div
            style={{
              marginTop: 14,
              fontSize: 14,
              fontWeight: 700,
              color: COLORS.wealthGold,
              letterSpacing: "0.1em",
            }}
          >
            AUTOMATED SIP LOCKED
          </div>
        </div>
      </div>

      {/* Side Coin Stack */}
      <div
        style={{
          position: "absolute",
          right: 20,
          bottom: 40,
        }}
      >
        <CoinStack count={6} coinSize={130} spacing={14} glow={true} />
      </div>
    </div>
  );
};
