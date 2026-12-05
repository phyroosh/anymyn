import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { TransitionType } from "../constants";

export interface TransitionProps {
  progress: number; // 0 to 1 over transition duration
  type: TransitionType;
}

export const SceneTransitionOverlay: React.FC<TransitionProps> = ({
  progress,
  type,
}) => {
  if (progress <= 0) return null;

  switch (type) {
    case "diagonal_slice": {
      // 45° diagonal wipe bar at -45deg
      const p = interpolate(progress, [0, 1], [-100, 120]);
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
          <div
            style={{
              position: "absolute",
              top: "-50%",
              left: "-50%",
              width: "200%",
              height: "200%",
              background: `linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.95) 48%, rgba(8,8,8,0.98) 52%, rgba(8,8,8,1) 100%)`,
              transform: `translateY(${p}%)`,
              filter: `blur(${Math.sin(progress * Math.PI) * 16}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "black_hole_iris": {
      // Exponential expanding dark circle from center
      const expProgress = Math.pow(progress, 3);
      const radius = interpolate(expProgress, [0, 1], [0, 180]);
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
              boxShadow: "0 0 80px rgba(0,0,0,0.95)",
              filter: `blur(${Math.sin(progress * Math.PI) * 18}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_pan_right": {
      // Aggressive horizontal motion blur wipe (L -> R)
      const blur = Math.sin(progress * Math.PI) * 75;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.95, 0]);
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
              opacity: Math.sin(progress * Math.PI) * 0.7,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.4) 42px, transparent 44px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_pan_left": {
      // Maximum velocity R -> L whip pan
      const blur = Math.sin(progress * Math.PI) * 85;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.98, 0]);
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
                "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(211,47,47,0.4) 42px, transparent 44px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_tilt_down": {
      // Vertical downward whip tilt
      const blur = Math.sin(progress * Math.PI) * 80;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.95, 0]);
      const translateY = interpolate(progress, [0, 1], [-100, 100]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
            transform: `translateY(${translateY * 0.2}%)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.sin(progress * Math.PI) * 0.7,
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(255,255,255,0.3) 38px, transparent 40px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "floor_dive": {
      // Plunging through the floor downward
      const blur = Math.sin(progress * Math.PI) * 85;
      const translateY = interpolate(progress, [0, 1], [0, 120]);
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 1, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            transform: `translateY(${translateY * 0.25}%)`,
            filter: blur > 1 ? `blur(${blur * 0.5}px)` : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: `rgba(8,8,8, ${opacity})`,
              background: `linear-gradient(to bottom, rgba(8,8,8,${opacity}) 0%, rgba(0,0,0,1) 100%)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "epiphany_flash": {
      // Overexposure bloom to pure whiteout (#FFFFFF)
      const flashOpacity = Math.sin(progress * Math.PI);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: "#FFFFFF",
            opacity: flashOpacity,
            filter: `blur(${flashOpacity * 10}px)`,
          }}
        />
      );
    }

    case "z_tumble": {
      // 3D perspective tumble
      const rot = interpolate(progress, [0, 1], [0, 25]);
      const opacity = interpolate(progress, [0, 0.7, 1], [0, 0.9, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            perspective: 1200,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: `rgba(8,8,8, ${opacity})`,
              transform: `rotateZ(-${rot * 0.4}deg) rotateX(${rot * 0.5}deg) scale(${1 - progress * 0.15})`,
              filter: `blur(${Math.sin(progress * Math.PI) * 16}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "resolving_fade": {
      // Smooth fade to black over last 45 frames
      const fadeOpacity = interpolate(progress, [0, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: "#000000",
            opacity: fadeOpacity,
          }}
        />
      );
    }

    default:
      return null;
  }
};
