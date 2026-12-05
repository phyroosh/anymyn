import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { GoldCoin } from "./GoldCoin";

export const PipeLeak: React.FC<{
  isFixed?: boolean;
}> = ({ isFixed = false }) => {
  const frame = useCurrentFrame();

  // Wrench & valve rotation for scene 22
  const fixProgress = interpolate(frame, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const valveAngle = isFixed ? interpolate(fixProgress, [0, 1], [0, 90]) : 0;
  const wrenchAngle = isFixed ? interpolate(fixProgress, [0, 1], [-45, 45]) : 0;

  // Pipe vibration
  const pipeJitter = !isFixed ? (frame % 3 === 0 ? 2 : -2) : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Horizontal Brushed Steel Pipe */}
      <div
        style={{
          width: 580,
          height: 100,
          background: `linear-gradient(to bottom, #9E9E9E 0%, #E0E0E0 25%, #616161 60%, #212121 100%)`,
          borderRadius: 16,
          boxShadow: "0 24px 60px rgba(0,0,0,0.7), inset 0 2px 6px rgba(255,255,255,0.7)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          translate: `0px ${pipeJitter}px`,
        }}
      >
        {/* Pipe Flange Collars */}
        <div
          style={{
            position: "absolute",
            left: 80,
            width: 24,
            height: 124,
            backgroundColor: "#757575",
            borderRadius: 6,
            border: "2px solid #BDBDBD",
            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 80,
            width: 24,
            height: 124,
            backgroundColor: "#757575",
            borderRadius: 6,
            border: "2px solid #BDBDBD",
            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          }}
        />

        {/* Central Valve Assembly */}
        <div
          style={{
            position: "absolute",
            top: -65,
            width: 90,
            height: 70,
            background: `linear-gradient(to right, #424242, #9E9E9E, #424242)`,
            borderRadius: "12px 12px 0 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Circular Valve Wheel (Rotates to close) */}
          <div
            style={{
              position: "absolute",
              top: -30,
              width: 130,
              height: 36,
              borderRadius: 18,
              background: `radial-gradient(ellipse, #D32F2F 0%, #B71C1C 100%)`,
              border: "3px solid #FFCDD2",
              boxShadow: "0 6px 18px rgba(0,0,0,0.6)",
              transform: `rotate(${valveAngle}deg)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FFF" }} />
          </div>
        </div>

        {/* Leak Opening at the bottom */}
        <div
          style={{
            position: "absolute",
            bottom: -10,
            width: 50,
            height: 16,
            backgroundColor: isFixed ? "#333" : COLORS.warningCoral,
            borderRadius: 8,
            boxShadow: isFixed ? "none" : `0 0 20px ${COLORS.warningCoral}`,
          }}
        />
      </div>

      {/* Escaping Gold Coins (if not fixed) */}
      {!isFixed && (
        <div
          style={{
            position: "relative",
            width: 200,
            height: 240,
            marginTop: 20,
            overflow: "hidden",
          }}
        >
          {[0, 1, 2, 3].map((idx) => {
            const dropY = ((frame * 6 + idx * 70) % 240);
            const dropX = Math.sin((frame + idx * 10) * 0.1) * 30;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  top: dropY,
                  left: `calc(50% + ${dropX}px)`,
                  translate: "-50% 0",
                }}
              >
                <GoldCoin size={48} label="₹" />
              </div>
            );
          })}
        </div>
      )}

      {/* Mechanical Wrench Tool (for Scene 22) */}
      {isFixed && (
        <div
          style={{
            position: "absolute",
            top: 140,
            right: 120,
            transform: `rotate(${wrenchAngle}deg)`,
            transformOrigin: "left center",
            filter: "drop-shadow(0 14px 28px rgba(0,0,0,0.3))",
          }}
        >
          <svg width="220" height="70" viewBox="0 0 220 70">
            {/* Wrench Jaw */}
            <path
              d="M 10 25 C 10 5, 45 5, 55 20 L 40 35 L 55 50 C 45 65, 10 65, 10 45 Z"
              fill="#9E9E9E"
              stroke="#616161"
              strokeWidth="2"
            />
            {/* Handle */}
            <rect x="50" y="26" width="160" height="18" rx="8" fill="#757575" stroke="#424242" strokeWidth="2" />
          </svg>
        </div>
      )}
    </div>
  );
};
