import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { CoinStack } from "./GoldCoin";

export const SilhouetteCharacter: React.FC<{
  isRelaxed?: boolean;
  withStamp?: boolean;
}> = ({ isRelaxed = false, withStamp = false }) => {
  const frame = useCurrentFrame();

  const stampProgress = interpolate(frame, [10, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const shoulderY = isRelaxed
    ? interpolate(frame, [8, 30], [0, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 560,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        paddingBottom: 40,
      }}
    >
      {/* Warm Ambient Desk Glow */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: 440,
          height: 220,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 186, 66, 0.22) 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      {/* CHARACTER SILHOUETTE */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: -10,
          zIndex: 5,
          translate: `0px ${shoulderY}px`,
        }}
      >
        {/* Head */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "#111",
            border: `2px solid ${COLORS.electricCyan}`,
            boxShadow: `0 0 20px ${COLORS.electricCyan}`,
            marginBottom: 8,
          }}
        />

        {/* Shoulders & Body */}
        <div
          style={{
            width: 180,
            height: 160,
            backgroundColor: "#111",
            borderRadius: "50px 50px 0 0",
            border: `2px solid ${COLORS.electricCyan}`,
            boxShadow: `0 0 25px rgba(0, 229, 255, 0.35)`,
            position: "relative",
            display: "flex",
            justifyContent: "center",
          }}
        >
          {/* Subtle Tie Accent */}
          <div
            style={{
              width: 10,
              height: 60,
              backgroundColor: COLORS.wealthGold,
              marginTop: 14,
              borderRadius: 3,
            }}
          />
        </div>
      </div>

      {/* Modern Sleek Desk */}
      <div
        style={{
          width: 580,
          height: 18,
          backgroundColor: "#1F1F24",
          borderRadius: 8,
          borderTop: `2px solid ${COLORS.wealthGold}`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.8)",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          position: "relative",
        }}
      >
        {/* Coffee Mug on Desk */}
        <div
          style={{
            position: "absolute",
            top: -45,
            left: 50,
            width: 36,
            height: 42,
            backgroundColor: "#FFF",
            borderRadius: "4px 4px 10px 10px",
            border: "1px solid #CCC",
          }}
        />

        {/* Coin Stack on Desk */}
        <div style={{ position: "absolute", top: -85, right: 60 }}>
          <CoinStack count={5} coinSize={90} spacing={10} glow={true} />
        </div>
      </div>

      {/* GUILT-FREE APPROVED STAMP (Scene 31) */}
      {withStamp && (
        <div
          style={{
            position: "absolute",
            top: 60,
            right: 80,
            width: 180,
            height: 180,
            borderRadius: "50%",
            border: `4px solid ${COLORS.wealthGold}`,
            boxShadow: `0 0 35px ${COLORS.wealthGold}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(-14deg) scale(${interpolate(stampProgress, [0, 1], [2, 1])})`,
            opacity: stampProgress,
            backgroundColor: "rgba(245, 186, 66, 0.15)",
            zIndex: 30,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 900,
              color: COLORS.wealthGold,
              letterSpacing: "0.2em",
            }}
          >
            100%
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#FFF",
              letterSpacing: "0.1em",
            }}
          >
            GUILT-FREE
          </div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: COLORS.wealthGold,
              letterSpacing: "0.15em",
            }}
          >
            APPROVED
          </div>
        </div>
      )}
    </div>
  );
};
