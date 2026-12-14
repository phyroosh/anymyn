import React from "react";
import { ESSAY_Z_INDEX } from "../tokens";

export interface GhostedLayerProps {
  /** Strictly within 0.25-0.35 so "before" and "after" remain legible together. */
  opacity?: number;
  children: React.ReactNode;
}

/**
 * Layer 3: Ghosted Reference State (25%-35% opacity static copy of prior geometry).
 */
export const GhostedLayer: React.FC<GhostedLayerProps> = ({
  opacity = 0.28,
  children,
}) => {
  const clamped = Math.max(0.22, Math.min(0.35, opacity));
  return (
    <g opacity={clamped} style={{ zIndex: ESSAY_Z_INDEX.ghosted }}>
      {children}
    </g>
  );
};
