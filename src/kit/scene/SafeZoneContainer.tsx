import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { computeCameraImpulses } from "./kinetic/physics";
import {
  BrandTheme,
  CameraImpulse,
  CameraMotionType,
  COLORS,
  LuminanceType,
} from "./types";

interface SafeZoneContainerProps {
  luminance: LuminanceType;
  durationFrames: number;
  cameraMotion?: CameraMotionType;
  cameraImpulses?: CameraImpulse[];
  accentGlowColor?: string;
  brandTheme?: BrandTheme;
  children: React.ReactNode;
}

/**
 * 1080x1920 YouTube Shorts safe-zone container restricting foreground visuals
 * strictly within the Golden Action Box (X: 90-990px, Y: 280-1280px).
 */
export const SafeZoneContainer: React.FC<SafeZoneContainerProps> = ({
  luminance,
  durationFrames,
  cameraMotion = "slow_push",
  cameraImpulses,
  accentGlowColor,
  brandTheme,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let bgColor: string = COLORS.darkBg;
  let radialBloom = "rgba(255, 255, 255, 0.08)";

  if (luminance === "light") {
    bgColor = COLORS.lightBg;
    radialBloom = "rgba(255, 255, 255, 0.85)";
  } else if (luminance === "accent") {
    bgColor = brandTheme?.accentBg || COLORS.accentBg;
    radialBloom = "rgba(255, 255, 255, 0.16)";
  }

  let cameraScale = 1.0;
  let cameraTranslateX = 0;
  let cameraTranslateY = 0;

  switch (cameraMotion) {
    case "slow_push":
      cameraScale = 1 + frame * 0.00035;
      break;
    case "gentle_pullback":
      cameraScale = interpolate(frame, [0, durationFrames], [1.03, 0.98], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    case "pan_lr":
      cameraTranslateX = interpolate(frame, [0, durationFrames], [-14, 14], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    case "pan_rl":
      cameraTranslateX = interpolate(frame, [0, durationFrames], [14, -14], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    case "float_rise":
      cameraTranslateY = interpolate(frame, [0, durationFrames], [8, -10], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      cameraScale = 1 + frame * 0.00025;
      break;
    case "static":
    default:
      break;
  }

  const impulse = computeCameraImpulses(frame, fps, cameraImpulses);
  const netX = cameraTranslateX + impulse.x;
  const netY = cameraTranslateY + impulse.y;
  const netScale = cameraScale + impulse.scaleDelta;
  const impulseTransform = [
    `translate(${netX.toFixed(2)}px, ${netY.toFixed(2)}px)`,
    `scale(${netScale.toFixed(4)})`,
    impulse.rotDeg !== 0 ? `rotate(${impulse.rotDeg.toFixed(2)}deg)` : "",
    impulse.skewXDeg !== 0 ? `skewX(${impulse.skewXDeg.toFixed(2)}deg)` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        width: 1080,
        height: 1920,
        overflow: "hidden",
      }}
    >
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
          background: `radial-gradient(closest-side, ${accentGlowColor || radialBloom} 0%, rgba(0,0,0,0) 100%)`,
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
              ? "radial-gradient(ellipse at center, transparent 54%, rgba(0,0,0,0.48) 100%)"
              : luminance === "accent"
                ? `radial-gradient(ellipse at center, transparent 56%, ${brandTheme?.accentVignette || "rgba(4,48,30,0.42)"} 100%)`
                : "radial-gradient(ellipse at center, transparent 65%, rgba(0,0,0,0.12) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Golden Action Box Constraint (Y: 280px to 1280px, X: 90px to 990px) */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 90,
          width: 900,
          height: 1000,
          overflow: "visible",
          transform: impulseTransform,
          transformOrigin: "center center",
        }}
      >
        {impulse.flashAlpha > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(closest-side, rgba(255,255,255,${impulse.flashAlpha.toFixed(3)}) 0%, rgba(255,255,255,0) 75%)`,
              pointerEvents: "none",
              zIndex: 40,
            }}
          />
        )}
        {children}
      </div>
    </AbsoluteFill>
  );
};
