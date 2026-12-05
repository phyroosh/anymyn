import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { FONTS } from "../../fonts";
import { GoldCoin } from "./GoldCoin";

export const WealthCylinder: React.FC<{
  isFiveYearCalendar?: boolean;
}> = ({ isFiveYearCalendar = false }) => {
  const frame = useCurrentFrame();

  const fillProgress = interpolate(frame, [4, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Scene 35: Five Calendar Blocks
  if (isFiveYearCalendar) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          position: "relative",
          width: 720,
          height: 520,
        }}
      >
        {[1, 2, 3, 4, 5].map((year, i) => {
          const blockEnter = interpolate(frame, [i * 5, i * 5 + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });

          return (
            <div
              key={year}
              style={{
                width: 110,
                height: 180 + i * 35,
                backgroundColor: "#FFFFFF",
                borderRadius: 16,
                border: `2px solid ${i === 4 ? COLORS.wealthGold : "rgba(0,0,0,0.1)"}`,
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.12)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                padding: 16,
                scale: blockEnter,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.condensedGothic,
                  fontSize: 16,
                  color: "#666",
                  letterSpacing: "0.15em",
                }}
              >
                YEAR {year}
              </div>

              <div style={{ scale: 0.85 }}>
                <GoldCoin size={60} label="₹" glow={i === 4} />
              </div>

              <div
                style={{
                  fontFamily: FONTS.primarySans,
                  fontSize: 16,
                  fontWeight: 800,
                  color: i === 4 ? COLORS.wealthGold : COLORS.voidBlack,
                }}
              >
                ₹{(year * 1.6).toFixed(1)}L
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Scene 36: Transparent Savings Cylinder
  const coinCount = Math.round(interpolate(fillProgress, [0, 1], [4, 32]));

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 640,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Cyan Illuminated Floor Ring */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          width: 480,
          height: 120,
          borderRadius: "50%",
          border: `3px solid ${COLORS.electricCyan}`,
          boxShadow: `0 0 50px ${COLORS.electricCyan}, inset 0 0 30px rgba(0, 229, 255, 0.5)`,
        }}
      />

      {/* Transparent Savings Cylinder */}
      <div
        style={{
          width: 380,
          height: 480,
          borderRadius: "48px 48px 48px 48px",
          background: "linear-gradient(135deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(0, 229, 255, 0.15) 100%)",
          backdropFilter: "blur(8px)",
          border: `3px solid rgba(255, 255, 255, 0.4)`,
          boxShadow: `0 30px 80px rgba(0, 0, 0, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.3), 0 0 60px rgba(245, 186, 66, 0.25)`,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: 24,
          overflow: "hidden",
        }}
      >
        {/* Specular Highlight Strip */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            width: 20,
            height: "85%",
            borderRadius: 10,
            background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.02) 100%)",
          }}
        />

        {/* Dense Coins Accumulation */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 6,
            marginBottom: 20,
            width: 320,
          }}
        >
          {Array.from({ length: coinCount }).map((_, i) => (
            <div
              key={i}
              style={{
                transform: `rotate(${((i * 41) % 70) - 35}deg)`,
              }}
            >
              <GoldCoin size={52} label="₹" glow={true} />
            </div>
          ))}
        </div>

        {/* Hero ₹8 LAKH Badge */}
        <div
          style={{
            backgroundColor: "#0D1E30",
            border: `2px solid ${COLORS.wealthGold}`,
            borderRadius: 16,
            padding: "10px 32px",
            boxShadow: `0 10px 30px rgba(0,0,0,0.6), 0 0 25px rgba(245, 186, 66, 0.3)`,
            zIndex: 10,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.editorialSerif,
              fontSize: 38,
              fontWeight: 900,
              color: COLORS.wealthGold,
              letterSpacing: "0.04em",
            }}
          >
            ₹8,00,000+
          </div>
        </div>
      </div>
    </div>
  );
};
