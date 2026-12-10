import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../scene/fonts";
import { PauseCheckpointConfig, secToFrame } from "./types";

export interface PauseAndPredictOverlayProps {
  checkpoint: PauseCheckpointConfig;
}

/**
 * Calm visual active-recall checkpoint bar ("Pause & Predict") with countdown progress.
 */
export const PauseAndPredictOverlay: React.FC<PauseAndPredictOverlayProps> = ({
  checkpoint,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startF = secToFrame(checkpoint.startSec, fps);
  const durF = Math.max(1, secToFrame(checkpoint.durationSec, fps));
  const endF = startF + durF;

  if (frame < startF || frame > endF) {
    return null;
  }

  const progress = interpolate(frame, [startF, endF], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(frame, [startF, startF + Math.max(1, Math.round(fps * 0.25))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const remainingSec = Math.max(0, Math.ceil((endF - frame) / fps));

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 38,
        opacity: fadeIn,
        zIndex: 80,
      }}
    >
      <div
        style={{
          width: 1460,
          padding: "20px 30px",
          borderRadius: 20,
          backgroundColor: "rgba(8, 12, 20, 0.94)",
          border: "2.5px solid #00E5FF",
          boxShadow: "0 18px 48px rgba(0, 0, 0, 0.55)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: "#00E5FF",
                color: "#080808",
                fontFamily: FONTS.authority,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: "0.05em",
              }}
            >
              PAUSE & PREDICT
            </span>
            <span
              style={{
                fontFamily: FONTS.authority,
                fontSize: 27,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              {checkpoint.prompt}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.monument,
              fontSize: 34,
              color: "#00E5FF",
              letterSpacing: "0.06em",
            }}
          >
            {remainingSec}S
          </span>
        </div>

        {checkpoint.hint && (
          <div
            style={{
              fontFamily: FONTS.authority,
              fontSize: 20,
              fontWeight: 600,
              color: "#B8B8B8",
            }}
          >
            Hint: {checkpoint.hint}
          </div>
        )}

        <div
          style={{
            height: 6,
            width: "100%",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.14)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.round(progress * 100)}%`,
              backgroundColor: "#00E5FF",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
