import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import { DiagramEdge, DiagramNode, DiagramVector, getStudyPalette, secToFrame } from "./types";

export interface LabeledDiagramStageProps {
  title: string;
  luminance: LuminanceType;
  sceneStartSec?: number;
  figureStaticPath?: string;
  figureCaption?: string;
  nodes?: DiagramNode[];
  edges?: DiagramEdge[];
  vectors?: DiagramVector[];
  showAxes?: boolean;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

/**
 * Subject-agnostic diagram stage:
 * Renders cropped textbook figures OR composable SVG nodes, edges, vectors, and axes.
 */
export const LabeledDiagramStage: React.FC<LabeledDiagramStageProps> = ({
  title,
  luminance,
  sceneStartSec = 0,
  figureStaticPath,
  figureCaption,
  nodes = [],
  edges = [],
  vectors = [],
  showAxes = false,
  xAxisLabel,
  yAxisLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getStudyPalette(luminance);
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const opacityForTime = (revealAtSec?: number, isFirstItem = false) => {
    if (isFirstItem || revealAtSec === undefined) return 1;
    const rf = secToFrame(Math.max(0, revealAtSec - sceneStartSec), fps);
    if (frame < rf) return 0.16;
    return spring({ frame: frame - rf, fps, config: { damping: 18, stiffness: 150 } });
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "24px 28px",
        borderRadius: 24,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        boxSizing: "border-box",
        gap: 14,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.authority,
          fontSize: 23,
          fontWeight: 800,
          color: palette.secondary,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>

      {figureStaticPath ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <Img
            src={staticFile(figureStaticPath)}
            style={{
              maxWidth: "100%",
              maxHeight: 560,
              borderRadius: 16,
              border: `1.5px solid ${palette.border}`,
              objectFit: "contain",
              backgroundColor: "#FFFFFF",
              padding: 12,
            }}
          />
          {figureCaption && (
            <div
              style={{
                fontFamily: FONTS.authority,
                fontSize: 20,
                fontWeight: 700,
                color: palette.secondary,
              }}
            >
              {figureCaption}
            </div>
          )}
        </div>
      ) : (
        <svg viewBox="0 0 1000 560" style={{ width: "100%", flex: 1 }}>
          <defs>
            <marker
              id="studyArrowHead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill={palette.cyan} />
            </marker>
          </defs>

          {showAxes && (
            <g opacity={0.85}>
              <line x1={80} y1={480} x2={930} y2={480} stroke={palette.secondary} strokeWidth={3} />
              <line x1={80} y1={480} x2={80} y2={50} stroke={palette.secondary} strokeWidth={3} />
              {xAxisLabel && (
                <text
                  x={920}
                  y={520}
                  textAnchor="end"
                  fill={palette.secondary}
                  fontFamily={FONTS.authority}
                  fontSize={22}
                  fontWeight={700}
                >
                  {xAxisLabel}
                </text>
              )}
              {yAxisLabel && (
                <text
                  x={96}
                  y={64}
                  fill={palette.secondary}
                  fontFamily={FONTS.authority}
                  fontSize={22}
                  fontWeight={700}
                >
                  {yAxisLabel}
                </text>
              )}
            </g>
          )}

          {edges.map((edge, idx) => {
            const fromN = nodeMap.get(edge.from);
            const toN = nodeMap.get(edge.to);
            if (!fromN || !toN) return null;
            const op = opacityForTime(edge.revealAtSec, idx === 0);
            const mx = (fromN.x + toN.x) / 2;
            const my = (fromN.y + toN.y) / 2;
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`} opacity={op}>
                <line
                  x1={fromN.x}
                  y1={fromN.y}
                  x2={toN.x}
                  y2={toN.y}
                  stroke={edge.color || palette.cyan}
                  strokeWidth={4}
                  strokeDasharray={edge.dashed ? "8 6" : undefined}
                  markerEnd="url(#studyArrowHead)"
                />
                {edge.label && (
                  <text
                    x={mx}
                    y={my - 12}
                    textAnchor="middle"
                    fill={edge.color || palette.text}
                    fontFamily={FONTS.authority}
                    fontSize={20}
                    fontWeight={700}
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {vectors.map((vec, idx) => {
            const op = opacityForTime(vec.revealAtSec, idx === 0);
            const mx = (vec.x1 + vec.x2) / 2;
            const my = (vec.y1 + vec.y2) / 2;
            return (
              <g key={vec.id} opacity={op}>
                <line
                  x1={vec.x1}
                  y1={vec.y1}
                  x2={vec.x2}
                  y2={vec.y2}
                  stroke={vec.color || palette.cyan}
                  strokeWidth={6}
                  markerEnd="url(#studyArrowHead)"
                />
                {vec.label && (
                  <text
                    x={mx + 14}
                    y={my - 14}
                    fill={vec.color || palette.text}
                    fontFamily={FONTS.authority}
                    fontSize={22}
                    fontWeight={800}
                  >
                    {vec.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((node, idx) => {
            const w = node.width ?? 220;
            const h = node.height ?? 86;
            const op = opacityForTime(node.revealAtSec, idx === 0);
            const stroke = node.color || palette.cyan;
            return (
              <g key={node.id} opacity={op}>
                {node.shape === "circle" ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={Math.min(w, h) / 2}
                    fill={palette.bg}
                    stroke={stroke}
                    strokeWidth={3.5}
                  />
                ) : (
                  <rect
                    x={node.x - w / 2}
                    y={node.y - h / 2}
                    width={w}
                    height={h}
                    rx={node.shape === "pill" ? h / 2 : 16}
                    fill={palette.bg}
                    stroke={stroke}
                    strokeWidth={3.5}
                  />
                )}
                <text
                  x={node.x}
                  y={node.sublabel ? node.y - 6 : node.y + 7}
                  textAnchor="middle"
                  fill={palette.text}
                  fontFamily={FONTS.authority}
                  fontSize={24}
                  fontWeight={800}
                >
                  {node.label}
                </text>
                {node.sublabel && (
                  <text
                    x={node.x}
                    y={node.y + 22}
                    textAnchor="middle"
                    fill={palette.secondary}
                    fontFamily={FONTS.authority}
                    fontSize={18}
                    fontWeight={600}
                  >
                    {node.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
};
