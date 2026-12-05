import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../constants";

interface EnvironmentProps {
  children?: React.ReactNode;
  ambientGlowColor?: string;
  ambientGlowOpacity?: number;
}

export const DarkVoidEnvironment: React.FC<EnvironmentProps> = ({
  children,
  ambientGlowColor = COLORS.cyanAccent,
  ambientGlowOpacity = 0.12,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.darkVoid,
        overflow: "hidden",
      }}
    >
      {/* Central lighting bloom */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ambientGlowColor} 0%, rgba(8,8,8,0) 70%)`,
          opacity: ambientGlowOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Subtle floor reflection line */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: "5%",
          width: "90%",
          height: 1,
          background: `linear-gradient(90deg, rgba(8,8,8,0) 0%, rgba(255,255,255,0.06) 50%, rgba(8,8,8,0) 100%)`,
        }}
      />

      {/* Vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      {children}
    </AbsoluteFill>
  );
};

export const LightStudioEnvironment: React.FC<EnvironmentProps> = ({
  children,
  ambientGlowColor = COLORS.crimsonRed,
  ambientGlowOpacity = 0,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.lightStudio,
        overflow: "hidden",
      }}
    >
      {/* Directional studio lighting: top-left 45° key light */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.85) 0%, rgba(235,235,235,0.2) 60%, rgba(200,200,200,0.4) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Optional accent lighting (e.g. gauge ruby lamp glow) */}
      {ambientGlowOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: "35%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${ambientGlowColor} 0%, rgba(235,235,235,0) 65%)`,
            opacity: ambientGlowOpacity,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Studio cyclorama ground contact shadow */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: "10%",
          width: "80%",
          height: 120,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(20px)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      {children}
    </AbsoluteFill>
  );
};

export const EmeraldCanvasEnvironment: React.FC<EnvironmentProps> = ({
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.emeraldCanvas,
        overflow: "hidden",
      }}
    >
      {/* Architectural specular lighting gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(25,120,80,0.5) 0%, rgba(8,91,58,0.2) 50%, rgba(5,59,37,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Top overhead rim light */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 350,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(8,91,58,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Architectural ground shadow */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          left: "5%",
          width: "90%",
          height: 160,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(3,35,22,0.45) 0%, rgba(8,91,58,0) 70%)",
          filter: "blur(25px)",
          pointerEvents: "none",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(2,20,12,0.45) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      {children}
    </AbsoluteFill>
  );
};
