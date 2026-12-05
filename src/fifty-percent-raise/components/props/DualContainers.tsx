import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { FONTS } from "../../fonts";
import { GoldCoin } from "./GoldCoin";

export const DualContainers: React.FC<{
  showLifestyleItems?: boolean;
}> = ({ showLifestyleItems = false }) => {
  const frame = useCurrentFrame();

  const fillProgress = interpolate(frame, [8, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 50,
        position: "relative",
        width: 760,
        height: 600,
      }}
    >
      {/* LEFT CONTAINER: FUTURE YOU */}
      <div
        style={{
          width: 320,
          height: 420,
          borderRadius: 28,
          background: "linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(0, 229, 255, 0.12) 100%)",
          border: `2px solid ${COLORS.electricCyan}`,
          boxShadow: `0 24px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 229, 255, 0.25)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 24,
          position: "relative",
          backdropFilter: "blur(6px)",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.condensedGothic,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.15em",
            color: COLORS.electricCyan,
            backgroundColor: "rgba(0, 229, 255, 0.15)",
            padding: "6px 20px",
            borderRadius: 999,
          }}
        >
          FUTURE YOU
        </div>

        {/* Accumulating Coins */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 8,
            width: 220,
            scale: fillProgress,
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <GoldCoin key={i} size={58} label="₹" glow={true} />
          ))}
        </div>

        <div
          style={{
            fontFamily: FONTS.primarySans,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.wealthGold,
          }}
        >
          +₹10,000 / mo
        </div>
      </div>

      {/* RIGHT CONTAINER: LIFESTYLE UPGRADE */}
      <div
        style={{
          width: 320,
          height: 420,
          borderRadius: 28,
          background: "linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(245, 186, 66, 0.12) 100%)",
          border: `2px solid ${COLORS.wealthGold}`,
          boxShadow: `0 24px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(245, 186, 66, 0.25)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 24,
          position: "relative",
          backdropFilter: "blur(6px)",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.condensedGothic,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.15em",
            color: COLORS.wealthGold,
            backgroundColor: "rgba(245, 186, 66, 0.15)",
            padding: "6px 20px",
            borderRadius: 999,
          }}
        >
          LIFESTYLE
        </div>

        {/* Everyday enjoyment props inside */}
        {showLifestyleItems ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              scale: fillProgress,
            }}
          >
            {/* Coffee Cup & Dessert */}
            <div
              style={{
                width: 90,
                height: 70,
                backgroundColor: "#FFF",
                borderRadius: 14,
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ☕
            </div>
            {/* Restaurant ticket */}
            <div
              style={{
                backgroundColor: "#FFF",
                padding: "4px 12px",
                borderRadius: 6,
                fontFamily: "monospace",
                fontSize: 10,
                color: "#000",
                fontWeight: 700,
              }}
            >
              DINNER & MOVIES
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 8,
              width: 220,
              scale: fillProgress,
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <GoldCoin key={i} size={58} label="₹" glow={false} />
            ))}
          </div>
        )}

        <div
          style={{
            fontFamily: FONTS.primarySans,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.studioWhite,
          }}
        >
          +₹10,000 / mo
        </div>
      </div>
    </div>
  );
};
