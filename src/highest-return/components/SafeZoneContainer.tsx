import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, LuminanceType } from "../constants";

interface SafeZoneContainerProps {
  luminance: LuminanceType;
  sceneId?: number;
  children: React.ReactNode;
}

export const SafeZoneContainer: React.FC<SafeZoneContainerProps> = ({
  luminance,
  sceneId,
  children,
}) => {
  let bgColor = COLORS.darkBg;
  let radialBloom = "rgba(255, 255, 255, 0.08)";

  if (luminance === "light") {
    bgColor = COLORS.lightBg;
    radialBloom = "rgba(255, 255, 255, 0.85)";
  } else if (luminance === "accent") {
    bgColor = COLORS.accentBg;
    radialBloom = "rgba(15, 122, 79, 0.25)";
  }

  // Scene 14 special warm horizon glow
  const isScene14 = sceneId === 14;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        width: 1080,
        height: 1920,
        overflow: "hidden",
      }}
    >
      {/* Studio Lighting Bloom in Hero Area */}
      <div
        style={{
          position: "absolute",
          top: 540,
          left: 540,
          transform: "translate(-50%, -50%)",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${radialBloom} 0%, rgba(0,0,0,0) 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle Studio / Film Grain Texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: luminance === "light" ? 0.04 : 0.05,
          background:
            "radial-gradient(circle, transparent 20%, rgba(128,128,128,0.3) 21%, transparent 22%)",
          backgroundSize: "6px 6px",
          pointerEvents: "none",
        }}
      />

      {/* Warm horizon glow for Scene 14 */}
      {isScene14 && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 380,
            background:
              "linear-gradient(to top, rgba(255, 240, 189, 0.16) 0%, rgba(255, 240, 189, 0) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Golden Action Box: X: 90px to 930px, Y: 280px to 1280px */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 90,
          width: 840,
          height: 1000,
          overflow: "visible",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
