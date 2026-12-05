import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, LuminanceType } from "../constants";

interface SafeZoneContainerProps {
  luminance: LuminanceType;
  sceneId: number;
  durationFrames: number;
  children: React.ReactNode;
}

export const SafeZoneContainer: React.FC<SafeZoneContainerProps> = ({
  luminance,
  sceneId,
  durationFrames,
  children,
}) => {
  const frame = useCurrentFrame();

  let bgColor = COLORS.darkBg;
  let radialBloom = "rgba(255, 255, 255, 0.08)";

  if (luminance === "light") {
    bgColor = COLORS.lightBg;
    radialBloom = "rgba(255, 255, 255, 0.85)";
  } else if (luminance === "accent") {
    bgColor = COLORS.accentBg;
    radialBloom = "rgba(200, 230, 215, 0.22)";
  }

  // Subtle camera motion cues per storyboard
  let cameraScale = 1.0;
  let cameraTranslateX = 0;
  let cameraTranslateY = 0;

  if (sceneId === 1) {
    cameraScale = 1 + frame * 0.00035;
  } else if (sceneId === 2) {
    cameraTranslateX = interpolate(frame, [0, durationFrames], [-14, 14]);
  } else if (sceneId === 3) {
    cameraTranslateY = interpolate(frame, [0, durationFrames], [8, -8]);
    cameraScale = 1 + frame * 0.00025;
  } else if (sceneId === 4) {
    cameraScale = 1 + frame * 0.0004;
    cameraTranslateX = interpolate(frame, [0, durationFrames], [8, -8]);
  } else if (sceneId === 5) {
    cameraScale = 1 + frame * 0.001;
  } else if (sceneId === 6) {
    cameraTranslateY = interpolate(frame, [0, durationFrames], [-10, 14]);
  } else if (sceneId === 7) {
    cameraTranslateX = interpolate(frame, [0, durationFrames], [12, -12]);
  } else if (sceneId === 8) {
    cameraScale = 1 + frame * 0.00035;
  } else if (sceneId === 9) {
    cameraTranslateX = interpolate(frame, [0, durationFrames], [-12, 12]);
    cameraTranslateY = interpolate(frame, [0, durationFrames], [8, -8]);
  } else if (sceneId === 10) {
    // Controlled downward sink on "You drop..." (localFrame >= 212)
    cameraTranslateY = interpolate(frame, [212, durationFrames], [0, 18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (sceneId === 11) {
    cameraScale = 1 + frame * 0.00055;
  } else if (sceneId === 12) {
    // Slow isolating pullback on "gone." (localFrame >= 165)
    cameraScale = interpolate(frame, [165, durationFrames], [1.0, 0.96], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (sceneId === 13) {
    cameraTranslateX = interpolate(frame, [0, durationFrames], [-10, 12]);
    cameraScale = 1 + frame * 0.0003;
  } else if (sceneId === 14) {
    cameraScale = interpolate(frame, [0, durationFrames], [1.02, 0.98], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // Scene 12 crimson back-bloom igniting at localFrame 165 ("gone.")
  const s12CrimsonOpacity =
    sceneId === 12
      ? interpolate(frame, [160, 175], [0, 0.2], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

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
              "radial-gradient(ellipse at 50% 30%, #F6F6F6 0%, #EBEBEB 55%, #DCDCDC 100%)",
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
          background: `radial-gradient(closest-side, ${radialBloom} 0%, rgba(0,0,0,0) 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* Scene 05 Emerald Center Lift */}
      {sceneId === 5 && (
        <div
          style={{
            position: "absolute",
            top: 960,
            left: 540,
            transform: "translate(-50%, -50%)",
            width: 820,
            height: 820,
            background:
              "radial-gradient(closest-side, rgba(255,255,255,0.11) 0%, rgba(8,91,58,0) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Scene 12 Crimson Back-Bloom behind "gone." */}
      {sceneId === 12 && (
        <div
          style={{
            position: "absolute",
            top: 980,
            left: 540,
            transform: "translate(-50%, -50%)",
            width: 760,
            height: 520,
            background: `radial-gradient(closest-side, rgba(211,47,47,${s12CrimsonOpacity}) 0%, rgba(211,47,47,0) 100%)`,
            pointerEvents: "none",
          }}
        />
      )}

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
              ? "radial-gradient(ellipse at center, transparent 54%, rgba(0,0,0,0.48) 100%)"
              : luminance === "accent"
                ? "radial-gradient(ellipse at center, transparent 56%, rgba(4,48,30,0.42) 100%)"
                : "radial-gradient(ellipse at center, transparent 65%, rgba(0,0,0,0.12) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Warm monitor glow for Scene 14 Resolution */}
      {sceneId === 14 && (
        <div
          style={{
            position: "absolute",
            top: 1060,
            left: 540,
            transform: "translate(-50%, -50%)",
            width: 940,
            height: 580,
            background:
              "radial-gradient(closest-side, rgba(255, 240, 189, 0.16) 0%, rgba(255, 240, 189, 0) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Golden Action Box Constraint (Y: 280px to 1280px, X: 90px to 990px) */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 90,
          width: 900,
          height: 1000,
          overflow: "visible",
          transform: `translate(${cameraTranslateX}px, ${cameraTranslateY}px) scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
