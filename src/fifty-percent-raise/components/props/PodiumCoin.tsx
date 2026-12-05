import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GoldCoin } from "./GoldCoin";

export const PodiumCoin: React.FC = () => {
  const frame = useCurrentFrame();

  const coinRotation = interpolate(frame, [0, 24], [-5, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const podiumGlow = interpolate(frame, [10, 40], [0.3, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: 600,
        height: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Cyan Rim Aura Behind */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 229, 255, 0.35) 0%, rgba(0, 229, 255, 0) 70%)`,
          filter: "blur(30px)",
          opacity: podiumGlow,
        }}
      />

      {/* Upright Oversized Gold Rupee Coin */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          marginBottom: -40,
        }}
      >
        <GoldCoin size={320} rotation={coinRotation} glow={true} label="₹" />
      </div>

      {/* Dark Circular Stepped Podium */}
      <div
        style={{
          width: 440,
          height: 90,
          borderRadius: "50%",
          backgroundColor: "#061320",
          border: `2px solid rgba(0, 229, 255, ${podiumGlow * 0.7})`,
          boxShadow: `0 24px 60px rgba(0,0,0,0.8), inset 0 2px 10px rgba(255,255,255,0.2), 0 0 40px rgba(0, 229, 255, 0.2)`,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 380,
            height: 60,
            borderRadius: "50%",
            backgroundColor: "#0A2540",
            border: "1px solid rgba(245, 186, 66, 0.4)",
          }}
        />

        {/* Scattered broken glass particles */}
        {[-80, -40, 30, 90, -120, 130].map((x, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `calc(50% + ${x}px)`,
              top: `${20 + (i % 3) * 12}px`,
              width: 8 + (i % 4) * 3,
              height: 5 + (i % 3) * 2,
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              transform: `rotate(${i * 45}deg)`,
              boxShadow: "0 0 6px rgba(255, 255, 255, 0.8)",
            }}
          />
        ))}
      </div>
    </div>
  );
};
