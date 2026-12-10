import React from "react";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import { DependencyMapNode, getStudyPalette } from "./types";

export interface DependencyMapCardProps {
  title?: string;
  nodes: DependencyMapNode[];
  luminance: LuminanceType;
}

/**
 * Opening topological roadmap showing completed prerequisites, today's concept, and next unlocks.
 */
export const DependencyMapCard: React.FC<DependencyMapCardProps> = ({
  title = "Where Today Fits",
  nodes,
  luminance,
}) => {
  const palette = getStudyPalette(luminance);

  const badgeForState = (state: DependencyMapNode["state"]) => {
    switch (state) {
      case "mastered":
        return { label: "MASTERED", color: palette.mint };
      case "primer":
        return { label: "2-MIN PRIMER", color: palette.cyan };
      case "current":
        return { label: "TODAY", color: palette.cyan };
      default:
        return { label: "UP NEXT", color: palette.secondary };
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "28px 34px",
        borderRadius: 24,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        gap: 22,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.authority,
          fontSize: 24,
          fontWeight: 800,
          color: palette.secondary,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        {nodes.map((node, idx) => {
          const { label, color } = badgeForState(node.state);
          const isCurrent = node.state === "current";
          return (
            <React.Fragment key={node.id}>
              <div
                style={{
                  minWidth: 230,
                  flex: 1,
                  padding: "20px 22px",
                  borderRadius: 18,
                  backgroundColor: isCurrent ? `${palette.cyan}18` : palette.bg,
                  border: `${isCurrent ? 3 : 1.5}px solid ${color}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.authority,
                    fontSize: 15,
                    fontWeight: 800,
                    color,
                    letterSpacing: "0.05em",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.authority,
                    fontSize: 25,
                    fontWeight: 800,
                    color: palette.text,
                    lineHeight: 1.25,
                  }}
                >
                  {node.name}
                </span>
              </div>
              {idx < nodes.length - 1 && (
                <span
                  style={{
                    fontFamily: FONTS.authority,
                    fontSize: 32,
                    fontWeight: 900,
                    color: palette.secondary,
                  }}
                >
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
