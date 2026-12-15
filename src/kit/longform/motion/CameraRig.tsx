import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { HYBRID_EASING } from "../hybrid/tokens";

export type CameraMoveType = "slowZoomIn" | "slowZoomOut" | "handheldDrift" | "none";

export interface CameraRigProps {
  durationFrames: number;
  cameraMove?: CameraMoveType;
  /** Optional scene-local frames where a brief 1.0 -> 1.08 -> 1.0 punch zoom lands. */
  punchFrames?: number[];
  children: React.ReactNode;
}

/**
 * Layer 4 (Camera Micro-Motion): Ensures no frame is ever visually frozen by
 * applying smooth continuous zoom/drift plus beat-synced punch zooms inside the stage.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  durationFrames,
  cameraMove = "slowZoomIn",
  punchFrames = [],
  children,
}) => {
  const frame = useCurrentFrame();

  let scale = 1.0;
  let tx = 0;
  let ty = 0;

  if (cameraMove === "slowZoomIn") {
    scale = interpolate(frame, [0, Math.max(1, durationFrames)], [1.0, 1.055], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (cameraMove === "slowZoomOut") {
    scale = interpolate(frame, [0, Math.max(1, durationFrames)], [1.06, 1.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (cameraMove === "handheldDrift") {
    tx = Math.sin(frame / 36) * 7;
    ty = Math.cos(frame / 44) * 5;
    scale = 1.025;
  }

  for (const pf of punchFrames) {
    const dt = frame - pf;
    if (dt >= 0 && dt <= 16) {
      const punchBoost =
        dt <= 5
          ? interpolate(dt, [0, 5], [0, 0.07], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: HYBRID_EASING.growArrow,
            })
          : interpolate(dt, [5, 16], [0.07, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: HYBRID_EASING.chapterClear,
            });
      scale += punchBoost;
    }
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};
