import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { GoldCoin } from "./GoldCoin";

export const DinnerPlate: React.FC<{
  showReceiptsOverload?: boolean;
}> = ({ showReceiptsOverload = false }) => {
  const frame = useCurrentFrame();

  const slideProgress = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const receiptSlide = interpolate(frame, [8, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 680,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Porcelain Dinner Plate */}
      <div
        style={{
          width: 480,
          height: 480,
          borderRadius: "50%",
          backgroundColor: "#FFFFFF",
          boxShadow: "0 24px 50px rgba(0, 0, 0, 0.16), inset 0 2px 8px rgba(0,0,0,0.06)",
          border: "4px solid #F0F0F2",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          translate: `${(1 - slideProgress) * -120}px 0`,
        }}
      >
        {/* Inner Plate Rim */}
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: "50%",
            backgroundColor: "#FAFAFA",
            border: "2px solid #E5E5E8",
            boxShadow: "inset 0 4px 14px rgba(0, 0, 0, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Gourmet Plating Art */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: `radial-gradient(circle, #D4881A 0%, #7A4204 100%)`,
              boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
              position: "relative",
            }}
          >
            {/* Sauce Swirl & Herb Garnish */}
            <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: "absolute" }}>
              <path
                d="M 20 70 Q 70 10 120 70 Q 70 130 30 100"
                fill="none"
                stroke="#F5BA42"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="55" cy="55" r="5" fill="#2E7D32" />
              <circle cx="85" cy="75" r="6" fill="#388E3C" />
            </svg>
          </div>
        </div>

        {/* Diagonal Gold Cutlery */}
        <div
          style={{
            position: "absolute",
            left: -35,
            top: "20%",
            width: 16,
            height: 280,
            background: `linear-gradient(to bottom, #FFF0B8, #F5BA42, #96610A)`,
            borderRadius: 8,
            boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
            transform: "rotate(-12deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -35,
            top: "20%",
            width: 16,
            height: 280,
            background: `linear-gradient(to bottom, #FFF0B8, #F5BA42, #96610A)`,
            borderRadius: 8,
            boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
            transform: "rotate(12deg)",
          }}
        />
      </div>

      {/* Unfolding / Overwhelming Receipts */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          right: 30,
          width: 240,
          padding: 16,
          backgroundColor: "#FFFFFF",
          borderRadius: 8,
          boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
          fontFamily: "monospace",
          fontSize: 12,
          color: "#222",
          transform: `rotate(-8deg) scale(${receiptSlide})`,
          opacity: receiptSlide,
          border: "1px solid #DDD",
        }}
      >
        <div style={{ fontWeight: 800, borderBottom: "1px dashed #888", paddingBottom: 6 }}>
          FINE DINING BISTRO
        </div>
        <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between" }}>
          <span>CHEF SPECIAL</span>
          <span>₹3,800</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>WINE PAIRING</span>
          <span>₹4,200</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>SERVICE & TAX</span>
          <span>₹1,450</span>
        </div>
        <div
          style={{
            marginTop: 8,
            borderTop: "2px solid #000",
            paddingTop: 6,
            fontWeight: 800,
            display: "flex",
            justifyContent: "space-between",
            color: COLORS.warningCoral,
          }}
        >
          <span>TOTAL:</span>
          <span>₹9,450</span>
        </div>
      </div>

      {/* If Scene 8 (Receipts consuming table & empty wallet) */}
      {showReceiptsOverload && (
        <>
          <div
            style={{
              position: "absolute",
              top: 20,
              left: 20,
              width: 200,
              padding: 14,
              backgroundColor: "#FFF",
              borderRadius: 8,
              boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
              fontFamily: "monospace",
              fontSize: 11,
              color: "#333",
              transform: "rotate(14deg)",
              border: `1px solid ${COLORS.warningCoral}`,
            }}
          >
            <div style={{ fontWeight: 800, color: COLORS.warningCoral }}>BAR & LOUNGE</div>
            <div style={{ marginTop: 4 }}>TOTAL: ₹7,600</div>
          </div>

          {/* Empty leather wallet */}
          <div
            style={{
              position: "absolute",
              bottom: 40,
              left: 40,
              width: 200,
              height: 120,
              backgroundColor: "#2E1B0E",
              borderRadius: 12,
              border: "2px solid #5C3A1E",
              boxShadow: "0 16px 36px rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(-10deg)",
            }}
          >
            <div style={{ position: "relative" }}>
              <GoldCoin size={42} label="₹" />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
