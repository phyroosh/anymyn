import React from "react";
import { COLORS, EnvironmentType } from "../constants";

interface EnvironmentProps {
  type: EnvironmentType;
  children: React.ReactNode;
}

export const Environment: React.FC<EnvironmentProps> = ({ type, children }) => {
  if (type === "dark-void") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: COLORS.voidBlack,
          overflow: "hidden",
        }}
      >
        {/* Background Radial Vignette & Warm Spotlight */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 45%, rgba(245, 186, 66, 0.12) 0%, rgba(10, 37, 64, 0.2) 40%, rgba(8, 8, 8, 0.95) 75%, #080808 100%)`,
            pointerEvents: "none",
          }}
        />

        {/* Cyan Ambient Rim Light Accent */}
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            left: "5%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(0, 229, 255, 0.14) 0%, rgba(0,0,0,0) 70%)`,
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />

        {/* Reflective Dark Cyclorama Floor */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "45%",
            background: "linear-gradient(to top, rgba(14, 14, 16, 0.95) 0%, rgba(8, 8, 8, 0.4) 60%, transparent 100%)",
            borderTop: "1px solid rgba(255, 255, 255, 0.04)",
            pointerEvents: "none",
          }}
        />

        {/* Content Container */}
        {children}

        {/* Lens Edge Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 120px rgba(0, 0, 0, 0.8)",
            pointerEvents: "none",
          }}
        />
      </div>
    );
  }

  if (type === "light-studio") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: COLORS.studioWhite,
          overflow: "hidden",
        }}
      >
        {/* Soft directional key light from upper left */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 25% 20%, rgba(255, 255, 255, 0.9) 0%, rgba(235, 235, 235, 0.6) 50%, rgba(215, 215, 218, 0.9) 100%)`,
            pointerEvents: "none",
          }}
        />

        {/* Subtle Paper / Linen Micro-texture SVG */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
            backgroundSize: "8px 8px",
            pointerEvents: "none",
          }}
        />

        {/* Studio Tabletop Ground Horizon Shadow */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "48%",
            background: "linear-gradient(to top, rgba(200, 202, 206, 0.4) 0%, rgba(230, 230, 232, 0.1) 40%, transparent 100%)",
            borderTop: "1px solid rgba(0, 0, 0, 0.04)",
            pointerEvents: "none",
          }}
        />

        {/* Content Container */}
        {children}

        {/* Clean Studio Framing */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 80px rgba(0, 0, 0, 0.05)",
            pointerEvents: "none",
          }}
        />
      </div>
    );
  }

  // JEWEL-TONE STAGE
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: COLORS.deepCobalt,
        overflow: "hidden",
      }}
    >
      {/* Symmetrical High-Drama Spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, rgba(10, 37, 64, 0.3) 0%, rgba(6, 20, 36, 0.85) 60%, #030d17 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* Gold Core Bloom */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          translate: "-50% -50%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 186, 66, 0.18) 0%, rgba(245, 186, 66, 0) 65%)`,
          filter: "blur(30px)",
          pointerEvents: "none",
        }}
      />

      {/* Cyan Silhouette Edge Accents */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, transparent 70%)`,
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      {/* Deep Cobalt Floor Cyclorama */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "46%",
          background: "linear-gradient(to top, #04101d 0%, rgba(10, 37, 64, 0.6) 60%, transparent 100%)",
          borderTop: "1px solid rgba(0, 229, 255, 0.15)",
          pointerEvents: "none",
        }}
      />

      {/* Content Container */}
      {children}

      {/* Cinematic Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 140px rgba(0, 0, 0, 0.7)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
