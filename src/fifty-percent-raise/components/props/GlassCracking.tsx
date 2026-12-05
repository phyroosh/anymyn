import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { CoinStack } from "./GoldCoin";

export const GlassCracking: React.FC = () => {
  const frame = useCurrentFrame();

  // Glass crack expansion over frames 8 to 36
  const crackProgress = interpolate(frame, [8, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const stressCreak = interpolate(frame, [12, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 620,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Scattered Receipts underneath */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 40,
          width: 180,
          height: 120,
          backgroundColor: "#F2F2F2",
          borderRadius: 8,
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          transform: "rotate(-18deg)",
          padding: 12,
          opacity: 0.7,
          fontFamily: "monospace",
          fontSize: 10,
          color: "#333",
        }}
      >
        <div style={{ fontWeight: 800, borderBottom: "1px dashed #999", paddingBottom: 4 }}>
          RECEIPT #8492
        </div>
        <div style={{ marginTop: 4 }}>DINNER OUT: ₹4,200</div>
        <div>COCKTAILS: ₹2,800</div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 70,
          right: 50,
          width: 200,
          height: 140,
          backgroundColor: "#EAEAEA",
          borderRadius: 8,
          boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
          transform: "rotate(14deg)",
          padding: 14,
          opacity: 0.75,
          fontFamily: "monospace",
          fontSize: 11,
          color: "#222",
        }}
      >
        <div style={{ fontWeight: 800, borderBottom: "1px dashed #999", paddingBottom: 4 }}>
          CAFE & LOUNGE
        </div>
        <div style={{ marginTop: 6 }}>UPGRADED LUNCH: ₹1,850</div>
        <div>WEEKEND BRUNCH: ₹3,100</div>
      </div>

      {/* Transparent Glass Pane */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 480,
          borderRadius: 24,
          background: `linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.04) 100%)`,
          backdropFilter: "blur(8px)",
          border: `2px solid ${stressCreak > 0.5 ? COLORS.warningCoral : "rgba(255, 255, 255, 0.3)"}`,
          boxShadow: `0 24px 60px rgba(0, 0, 0, 0.7), inset 0 2px 4px rgba(255, 255, 255, 0.4), 0 0 ${stressCreak * 30}px rgba(229, 72, 77, 0.3)`,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Dynamic Branching Cracks SVG */}
        <svg
          width="500"
          height="400"
          viewBox="0 0 500 400"
          style={{
            position: "absolute",
            inset: 0,
            opacity: crackProgress,
          }}
        >
          {/* Main Crack Spiders */}
          <path
            d="M 250 200 L 220 160 L 170 140 L 110 90 M 220 160 L 200 110 M 250 200 L 290 170 L 360 150 L 420 120 M 290 170 L 320 220 M 250 200 L 230 260 L 190 310 L 140 360 M 230 260 L 270 290 M 250 200 L 300 240 L 370 280 L 440 330 M 300 240 L 280 180"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={400 * (1 - crackProgress)}
            style={{ filter: "drop-shadow(0 0 6px rgba(255, 255, 255, 0.8))" }}
          />

          {/* Secondary Coral Stress Lines */}
          <path
            d="M 250 200 L 210 210 L 160 230 M 250 200 L 270 170 L 310 140"
            fill="none"
            stroke={COLORS.warningCoral}
            strokeWidth="1.8"
            strokeDasharray="200"
            strokeDashoffset={200 * (1 - crackProgress)}
          />

          {/* Impact Point Center Spark */}
          <circle
            cx="250"
            cy="200"
            r={16 * crackProgress}
            fill="rgba(255, 255, 255, 0.4)"
            filter="blur(2px)"
          />
        </svg>

        {/* Hero Gold Coin Stack resting on the crack epicenter */}
        <div style={{ position: "relative", zIndex: 10, marginTop: -40 }}>
          <CoinStack count={7} coinSize={200} spacing={18} glow={crackProgress > 0.6} />
        </div>
      </div>
    </div>
  );
};
