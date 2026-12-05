import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { GoldCoin } from "./GoldCoin";

export const GrowingPlant: React.FC<{
  showFullTableau?: boolean;
}> = ({ showFullTableau = false }) => {
  const frame = useCurrentFrame();

  const growProgress = interpolate(frame, [4, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const stemHeight = interpolate(growProgress, [0, 1], [60, 220]);
  const leafScale = interpolate(growProgress, [0.3, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 640,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        paddingBottom: 40,
      }}
    >
      {/* Warm Ambient Glow behind plant */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: showFullTableau ? "20%" : "40%",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 186, 66, 0.25) 0%, rgba(245, 186, 66, 0) 70%)`,
          filter: "blur(30px)",
          pointerEvents: "none",
        }}
      />

      {/* PLANT CONTAINER & SPROUT */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          translate: showFullTableau ? "-140px 0" : "0 0",
        }}
      >
        {/* Growing Plant Stem & Leaves SVG */}
        <div style={{ position: "relative", zIndex: 5, marginBottom: -10 }}>
          <svg width="240" height="240" viewBox="0 0 240 240">
            {/* Main Sprout Stem */}
            <path
              d={`M 120 230 Q 115 150 120 ${230 - stemHeight}`}
              fill="none"
              stroke="#4CAF50"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Left Leaf */}
            <g transform={`translate(120, ${230 - stemHeight * 0.7}) scale(${leafScale})`}>
              <path
                d="M 0 0 C -40 -10, -50 -40, -10 -50 C 0 -30, 0 -10, 0 0 Z"
                fill="#66BB6A"
                stroke="#2E7D32"
                strokeWidth="1.5"
              />
            </g>

            {/* Right Leaf */}
            <g transform={`translate(120, ${230 - stemHeight * 0.85}) scale(${leafScale})`}>
              <path
                d="M 0 0 C 40 -10, 50 -40, 10 -50 C 0 -30, 0 -10, 0 0 Z"
                fill="#81C784"
                stroke="#2E7D32"
                strokeWidth="1.5"
              />
            </g>

            {/* Top Leaf Bud */}
            <g transform={`translate(120, ${230 - stemHeight}) scale(${leafScale})`}>
              <ellipse cx="0" cy="-15" rx="10" ry="16" fill="#A5D6A7" stroke="#2E7D32" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        {/* Gold Rupee Coins Soil Base */}
        <div
          style={{
            position: "relative",
            zIndex: 6,
            marginBottom: -20,
            display: "flex",
            gap: 4,
          }}
        >
          <GoldCoin size={52} label="₹" glow={true} />
          <GoldCoin size={60} label="₹" glow={true} />
          <GoldCoin size={52} label="₹" glow={true} />
        </div>

        {/* Ceramic Plant Pot */}
        <div
          style={{
            width: 220,
            height: 180,
            background: "linear-gradient(to right, #B0BEC5, #ECEFF1, #CFD8DC)",
            borderRadius: "14px 14px 40px 40px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.45), inset 0 2px 6px rgba(255,255,255,0.8)",
            border: "2px solid #FFF",
            position: "relative",
            display: "flex",
            justifyContent: "center",
          }}
        >
          {/* Pot Rim */}
          <div
            style={{
              position: "absolute",
              top: -12,
              width: 240,
              height: 28,
              backgroundColor: "#ECEFF1",
              borderRadius: 14,
              border: "2px solid #FFF",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          />
        </div>
      </div>

      {/* FINAL SCENE TABLEAU: FINANCIALLY SECURE CHARACTER ON RIGHT */}
      {showFullTableau && (
        <div
          style={{
            position: "relative",
            translate: "140px -40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Silhouette Head & Shoulders with Cyan Rim Lighting */}
          <div
            style={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              backgroundColor: "#16161A",
              border: `2px solid ${COLORS.electricCyan}`,
              boxShadow: `0 0 24px ${COLORS.electricCyan}`,
              marginBottom: 10,
            }}
          />
          {/* Upright Suited Body Silhouette */}
          <div
            style={{
              width: 170,
              height: 240,
              backgroundColor: "#16161A",
              borderRadius: "50px 50px 10px 10px",
              border: `2px solid ${COLORS.electricCyan}`,
              boxShadow: `0 0 30px rgba(0, 229, 255, 0.45)`,
              position: "relative",
            }}
          >
            {/* Gold Accent Tie */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                translate: "-50% 0",
                width: 14,
                height: 90,
                backgroundColor: COLORS.wealthGold,
                borderRadius: 4,
                boxShadow: `0 0 10px ${COLORS.wealthGold}`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
