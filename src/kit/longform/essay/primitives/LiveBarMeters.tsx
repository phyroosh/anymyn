import React from "react";
import { ESSAY_FONT_FAMILY, ESSAY_FONT_WEIGHT } from "../fonts";
import { ESSAY_COLORS, SEMANTIC_HEX, SemanticAccentRole } from "../tokens";

export interface LiveBarItem {
  label: string;
  value: number;
  maxValue: number;
  role: SemanticAccentRole;
  formattedValue?: string;
}

export interface LiveBarMetersProps {
  items: LiveBarItem[];
  width?: number;
  rowGap?: number;
  barHeight?: number;
  textColor?: string;
  trackBgColor?: string;
  fontFamily?: string;
  colorOverrides?: Partial<Record<SemanticAccentRole, string>>;
}

/**
 * Real-time Horizontal Bar Meters with strict font-variant-numeric: tabular-nums
 * so updating frame-by-frame decimals/dollars never jitter horizontally at 60 FPS.
 */
export const LiveBarMeters: React.FC<LiveBarMetersProps> = ({
  items,
  width = 740,
  rowGap = 44,
  barHeight = 20,
  textColor = ESSAY_COLORS.white,
  trackBgColor = ESSAY_COLORS.grid,
  fontFamily = ESSAY_FONT_FAMILY,
  colorOverrides,
}) => {
  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        gap: rowGap,
        fontFamily,
        fontWeight: ESSAY_FONT_WEIGHT,
      }}
    >
      {items.map((item, idx) => {
        const pct =
          item.maxValue > 0
            ? Math.max(0, Math.min(1, item.value / item.maxValue))
            : 0;
        const barColor = colorOverrides?.[item.role] ?? SEMANTIC_HEX[item.role];
        const valueStr =
          item.formattedValue ??
          `$${Math.round(item.value).toLocaleString("en-US")}`;

        return (
          <div key={idx} style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 30,
                  color: textColor,
                  lineHeight: 1.2,
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontSize: 32,
                  color: barColor,
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1.2,
                }}
              >
                {valueStr}
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: barHeight,
                borderRadius: barHeight / 2,
                backgroundColor: trackBgColor,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(pct * 100).toFixed(2)}%`,
                  height: "100%",
                  borderRadius: barHeight / 2,
                  backgroundColor: barColor,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
