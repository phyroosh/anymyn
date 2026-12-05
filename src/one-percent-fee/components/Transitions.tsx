import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { TransitionType } from "../constants";

export interface TransitionProps {
  progress: number; // 0 to 1 over transition window
  type: TransitionType;
}

export const SceneTransitionOverlay: React.FC<TransitionProps> = ({
  progress,
  type,
}) => {
  if (progress <= 0) return null;

  switch (type) {
    case "diagonal_slice": {
      // 45° diagonal wipe bar sweeping across frame and holding clean edge
      const clamped = Math.min(1, progress / 0.85);
      const p = interpolate(clamped, [0, 1], [-100, 120]);
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
          <div
            style={{
              position: "absolute",
              top: "-50%",
              left: "-50%",
              width: "200%",
              height: "200%",
              background:
                "linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.95) 48%, rgba(8,8,8,0.98) 52%, rgba(8,8,8,1) 100%)",
              transform: `translateY(${p}%)`,
              filter: `blur(${Math.sin(clamped * Math.PI) * 14}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "black_hole_iris": {
      // Exponential expanding dark circle from center holding full black to cut
      const irisPhase = Math.min(1, progress / 0.65);
      const expProgress = Math.pow(irisPhase, 3);
      const radius = interpolate(expProgress, [0, 1], [0, 210]);
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: `${radius}%`,
              height: `${radius}%`,
              borderRadius: "50%",
              backgroundColor: "#080808",
              boxShadow: "0 0 80px rgba(0,0,0,0.98)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_pan_right": {
      const blur = Math.sin(progress * Math.PI) * 75;
      const opacity = interpolate(progress, [0, 0.55, 1], [0, 0.96, 0.15]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.sin(progress * Math.PI) * 0.75,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.38) 42px, transparent 44px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_pan_left": {
      const blur = Math.sin(progress * Math.PI) * 75;
      const opacity = interpolate(progress, [0, 0.55, 1], [0, 0.96, 0.15]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.sin(progress * Math.PI) * 0.75,
              background:
                "repeating-linear-gradient(-90deg, transparent, transparent 40px, rgba(255,255,255,0.38) 42px, transparent 44px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "floor_dive": {
      const blur = Math.sin(progress * Math.PI) * 70;
      const translateY = interpolate(progress, [0, 1], [-20, 120]);
      const opacity = interpolate(progress, [0, 0.65, 1], [0, 0.96, 0.3]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 90%, transparent 20%, rgba(0,0,0,0.85) 80%)",
              transform: `translateY(${translateY}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "epiphany_flash": {
      // Radial bloom whiteout expanding to pure #FFFFFF and handing off cleanly into Light Studio
      const flashBrightness = interpolate(progress, [0, 0.45, 1], [0, 1.0, 0.85]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(255, 255, 255, ${flashBrightness})`,
            boxShadow: `inset 0 0 120px rgba(255, 255, 255, ${flashBrightness})`,
          }}
        />
      );
    }

    case "z_tumble": {
      const rotZ = interpolate(progress, [0, 1], [0, -25]);
      const rotX = interpolate(progress, [0, 1], [0, 18]);
      const translateY = interpolate(progress, [0, 1], [0, 400]);
      const opacity = interpolate(progress, [0, 0.85, 1], [0.95, 0.65, 0.25]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            perspective: 1200,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(8, 8, 8, 0.55)",
              transform: `translateY(${translateY}px) rotateZ(${rotZ}deg) rotateX(${rotX}deg)`,
              opacity,
              boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "resolving_fade": {
      const opacity = interpolate(progress, [0, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(0, 0, 0, ${opacity})`,
          }}
        />
      );
    }

    default:
      return null;
  }
};
