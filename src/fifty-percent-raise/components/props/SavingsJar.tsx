import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { FONTS } from "../../fonts";
import { GoldCoin } from "./GoldCoin";

export const SavingsJar: React.FC<{
  amount?: string;
  hasCrack?: boolean;
  hasSafetyNet?: boolean;
  isDome?: boolean;
}> = ({
  amount = "₹90,000",
  hasCrack = false,
  hasSafetyNet = false,
  isDome = false,
}) => {
  const frame = useCurrentFrame();

  const crackProgress = interpolate(frame, [8, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const netExpand = interpolate(frame, [4, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: "relative",
        width: 580,
        height: 640,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Safety Net under Jar (Scene 14) */}
      {hasSafetyNet && (
        <div
          style={{
            position: "absolute",
            bottom: 40,
            width: 480,
            height: 120,
            borderRadius: "50%",
            border: `3px solid ${COLORS.electricCyan}`,
            boxShadow: `0 0 35px ${COLORS.electricCyan}, inset 0 0 20px rgba(0, 229, 255, 0.4)`,
            scale: netExpand,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Net Mesh SVG */}
          <svg width="460" height="100" viewBox="0 0 460 100">
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={30 + i * 36}
                y1="10"
                x2={30 + i * 36}
                y2="90"
                stroke={COLORS.electricCyan}
                strokeWidth="1.5"
                opacity="0.6"
              />
            ))}
            {Array.from({ length: 4 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="20"
                y1={20 + i * 20}
                x2="440"
                y2={20 + i * 20}
                stroke={COLORS.electricCyan}
                strokeWidth="1.5"
                opacity="0.6"
              />
            ))}
          </svg>
        </div>
      )}

      {/* Glass Jar Body */}
      <div
        style={{
          width: isDome ? 420 : 360,
          height: isDome ? 480 : 440,
          borderRadius: isDome ? "210px 210px 24px 24px" : "32px 32px 48px 48px",
          background: "linear-gradient(135deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(0, 229, 255, 0.12) 100%)",
          backdropFilter: "blur(6px)",
          border: `3px solid ${hasCrack ? COLORS.warningCoral : "rgba(255, 255, 255, 0.35)"}`,
          boxShadow: `0 30px 70px rgba(0,0,0,0.6), inset 0 2px 14px rgba(255,255,255,0.4), 0 0 ${hasCrack ? "30px rgba(229, 72, 77, 0.4)" : "25px rgba(0, 229, 255, 0.15)"}`,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: 24,
          overflow: "hidden",
        }}
      >
        {/* Jar Metal Lid (if not dome) */}
        {!isDome && (
          <div
            style={{
              position: "absolute",
              top: 0,
              width: 220,
              height: 44,
              backgroundColor: "#D4931C",
              background: `linear-gradient(to right, #8A5A0A, #F5BA42, #FFF2B2, #D4931C)`,
              borderRadius: "14px 14px 0 0",
              boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
              border: "1px solid #FFE082",
            }}
          />
        )}

        {/* Specular Light Reflection Strip on Glass */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 24,
            width: 24,
            height: "80%",
            borderRadius: 12,
            background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.02) 100%)",
            filter: "blur(2px)",
          }}
        />

        {/* Gold Coins Inside Jar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 8,
            marginBottom: 20,
            width: 260,
          }}
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              style={{
                transform: `rotate(${((i * 37) % 60) - 30}deg)`,
              }}
            >
              <GoldCoin size={64} label="₹" />
            </div>
          ))}
        </div>

        {/* Embossed Metal Value Plate */}
        <div
          style={{
            backgroundColor: "#18181A",
            border: `2px solid ${hasCrack ? COLORS.warningCoral : COLORS.wealthGold}`,
            borderRadius: 12,
            padding: "8px 24px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
            zIndex: 10,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.primarySans,
              fontSize: 32,
              fontWeight: 800,
              color: hasCrack ? COLORS.warningCoral : COLORS.wealthGold,
              letterSpacing: "-0.02em",
            }}
          >
            {amount}
          </div>
        </div>

        {/* Hairline Glass Crack Propagation SVG */}
        {hasCrack && (
          <svg
            width="360"
            height="440"
            viewBox="0 0 360 440"
            style={{
              position: "absolute",
              inset: 0,
              opacity: crackProgress,
            }}
          >
            <path
              d="M 180 80 L 160 140 L 120 180 L 80 230 M 160 140 L 210 170 L 260 210 L 290 280 M 120 180 L 140 240 L 110 320"
              fill="none"
              stroke="#FFF"
              strokeWidth="2.5"
              strokeDasharray="400"
              strokeDashoffset={400 * (1 - crackProgress)}
              style={{ filter: "drop-shadow(0 0 6px rgba(255, 255, 255, 0.9))" }}
            />
          </svg>
        )}
      </div>
    </div>
  );
};
