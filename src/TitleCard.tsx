import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface TitleCardProps {
  startFrame: number;
}

export const TitleCard: React.FC<TitleCardProps> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - startFrame;

  if (relFrame < 0) {
    return null;
  }

  // Smooth entrance spring
  const scale = spring({
    frame: relFrame,
    fps,
    config: {
      damping: 14,
      mass: 0.7,
      stiffness: 90,
    },
  });

  const opacity = interpolate(relFrame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const dividerWidth = interpolate(relFrame, [10, 40], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const statsOpacity = interpolate(relFrame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        scale,
        transformOrigin: "center center",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {/* Apple Icon */}
      <div
        style={{
          width: 52,
          height: 52,
          marginBottom: 18,
          filter: "drop-shadow(0 0 20px rgba(41, 151, 255, 0.6))",
        }}
      >
        <svg
          viewBox="0 0 170 170"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%" }}
        >
          <path
            d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.81-11.96-14.33-6.19-9.44-11.08-20.08-14.67-31.93-3.59-11.85-5.38-23.01-5.38-33.5 0-14.48 3.65-26.4 10.96-35.75 7.3-9.35 16.38-14.15 27.23-14.42 4.9.11 10.37 1.34 16.42 3.68 6.05 2.34 10.15 3.56 12.3 3.68 1.9-.12 6.13-1.4 12.69-3.83 6.56-2.43 12.18-3.53 16.85-3.3 12.44.75 22.42 5.3 29.93 13.66-10.88 6.64-16.19 15.76-15.93 27.35.34 9.17 3.84 16.87 10.49 23.09 6.65 6.22 14.51 9.87 23.59 10.96-2.3 6.78-4.99 13.78-8.07 21-.49 1.15-1.15 2.7-1.99 4.65zM119.22 33.74c0-7.39 2.65-14.38 7.95-20.97 5.3-6.59 11.96-10.91 19.98-12.97.23 1.15.34 2.19.34 3.1 0 7.39-2.81 14.57-8.43 21.54-5.63 6.98-12.55 11.23-20.76 12.75-.46-1.15-.69-2.3-.69-3.45z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Pill Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 18px",
          borderRadius: 20,
          backgroundColor: "rgba(41, 151, 255, 0.12)",
          border: "1px solid rgba(41, 151, 255, 0.35)",
          marginBottom: 16,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: "#2997ff",
            boxShadow: "0 0 10px #2997ff",
          }}
        />
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#2997ff",
          }}
        >
          18 Years of Innovation
        </span>
      </div>

      {/* Main Title */}
      <h1
        style={{
          fontSize: 84,
          fontWeight: 700,
          margin: 0,
          letterSpacing: "-0.03em",
          color: "#ffffff",
          textAlign: "center",
          textShadow: "0 4px 30px rgba(0, 0, 0, 0.8)",
          lineHeight: 1.05,
        }}
      >
        iPhone Timeline
      </h1>

      {/* Subhead Year Span */}
      <div
        style={{
          fontSize: 32,
          fontWeight: 300,
          color: "#2997ff",
          letterSpacing: "0.15em",
          marginTop: 10,
          marginBottom: 20,
          textTransform: "uppercase",
        }}
      >
        2007 — 2024
      </div>

      {/* Glowing Divider */}
      <div
        style={{
          width: dividerWidth,
          height: 2,
          background:
            "linear-gradient(90deg, transparent 0%, #2997ff 50%, transparent 100%)",
          marginBottom: 28,
        }}
      />

      {/* Three Form Eras Highlights */}
      <div
        style={{
          display: "flex",
          gap: 36,
          opacity: statsOpacity,
          alignItems: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#94a3b8",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            2007 – 2016
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#ffffff" }}>
            Home Button Era
          </div>
        </div>

        <div style={{ width: 1, height: 28, backgroundColor: "#334155" }} />

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#94a3b8",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            2017 – 2021
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#ffffff" }}>
            Notch Era
          </div>
        </div>

        <div style={{ width: 1, height: 28, backgroundColor: "#334155" }} />

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#94a3b8",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            2022 – 2024
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#ffffff" }}>
            Dynamic Island Era
          </div>
        </div>
      </div>
    </div>
  );
};
