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
  width?: number;
  height?: number;
  safeMarginX?: number;
  safeMarginTop?: number;
  safeBoxWidth?: number;
  safeBoxHeight?: number;
  bloomTop?: number;
  bloomLeft?: number;
  children: React.ReactNode;
}

/**
 * Safe-zone container (defaults to 1080x1920 YouTube Shorts Golden Action Box;
 * parameterized for 1920x1080 Widescreen Long-Form compositions).
 */
export const SafeZoneContainer: React.FC<SafeZoneContainerProps> = ({
  luminance,
  durationFrames,
  cameraMotion = "slow_push",
  cameraImpulses,
  accentGlowColor,
  brandTheme,
  width = 1080,
  height = 1920,
  safeMarginX = 90,
  safeMarginTop = 280,
  safeBoxWidth,
  safeBoxHeight = 1000,
  bloomTop = 540,
  bloomLeft = 540,
  children,
}) => {
  const resolvedBoxWidth = safeBoxWidth ?? width - safeMarginX * 2;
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

  const isWidescreen = width > 1080;

  switch (cameraMotion) {
    case "slow_push":
      cameraScale = isWidescreen
        ? interpolate(frame, [0, Math.max(1, durationFrames)], [1.0, 1.035], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1 + frame * 0.00035;
      break;
    case "gentle_pullback":
      cameraScale = interpolate(frame, [0, Math.max(1, durationFrames)], [1.03, 0.985], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    case "pan_lr":
      cameraTranslateX = interpolate(frame, [0, Math.max(1, durationFrames)], [-14, 14], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    case "pan_rl":
      cameraTranslateX = interpolate(frame, [0, Math.max(1, durationFrames)], [14, -14], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    case "float_rise":
      cameraTranslateY = interpolate(frame, [0, Math.max(1, durationFrames)], [8, -10], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      cameraScale = isWidescreen
        ? interpolate(frame, [0, Math.max(1, durationFrames)], [1.0, 1.025], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1 + frame * 0.00025;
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
        width,
        height,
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

      {/* Studio Lighting Bloom in Hero Area */}
      <div
        style={{
          position: "absolute",
          top: bloomTop,
          left: bloomLeft,
          transform: "translate(-50%, -50%)",
          width: Math.max(900, Math.round(width * 0.72)),
          height: Math.max(760, Math.round(height * 0.65)),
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

      {/* Safe-Zone Action Box Constraint */}
      <div
        style={{
          position: "absolute",
          top: safeMarginTop,
          left: safeMarginX,
          width: resolvedBoxWidth,
          height: safeBoxHeight,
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
