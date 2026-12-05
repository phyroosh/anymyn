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
    radialBloom = "rgba(200, 230, 215, 0.22)";
  }

  // Scene 13 monitor glow ambient pool (#FFF0BD)
  const isScene13 = sceneId === 13;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        width: 1080,
        height: 1920,
        overflow: "hidden",
      }}
    >
      {/* Light Studio Floor Gradient */}
      {luminance === "light" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 30%, #F5F5F5 0%, #EBEBEB 55%, #DCDCDC 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Studio Lighting Bloom in Upper Hero Area */}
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
          opacity: luminance === "light" ? 0.035 : 0.045,
          background:
            "radial-gradient(circle, transparent 20%, rgba(128,128,128,0.3) 21%, transparent 22%)",
          backgroundSize: "6px 6px",
          pointerEvents: "none",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            luminance === "dark"
              ? "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)"
              : luminance === "accent"
                ? "radial-gradient(ellipse at center, transparent 60%, rgba(4,51,32,0.40) 100%)"
                : "radial-gradient(ellipse at center, transparent 65%, rgba(0,0,0,0.12) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Warm monitor glow for Scene 13 Resolution */}
      {isScene13 && (
        <div
          style={{
            position: "absolute",
            top: 1040,
            left: 540,
            transform: "translate(-50%, -50%)",
            width: 840,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 240, 189, 0.14) 0%, rgba(255, 240, 189, 0) 75%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Golden Action Box Constraint (90px to 930px horizontal, 280px to 1280px vertical) */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 90,
          width: 900,
          height: 1000,
          overflow: "visible",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
