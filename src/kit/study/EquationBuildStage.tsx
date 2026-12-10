import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import { EquationStep, getStudyPalette, MathToken, secToFrame } from "./types";

export interface EquationBuildStageProps {
  title: string;
  steps: EquationStep[];
  luminance: LuminanceType;
  sceneStartSec?: number;
}

const renderMathToken = (
  tok: MathToken,
  idx: number,
  localTimeSec: number,
  defaultColor: string,
  cyanAccent: string
) => {
  const isHighlighted =
    tok.highlightAtSec !== undefined &&
    localTimeSec >= tok.highlightAtSec &&
    localTimeSec <= tok.highlightAtSec + 2.8;

  const tokenColor = isHighlighted ? tok.accent || cyanAccent : tok.accent || defaultColor;
  const glow = isHighlighted ? `0 0 18px ${tokenColor}66` : "none";
  const scale = isHighlighted ? 1.07 : 1.0;

  let core: React.ReactNode;
  switch (tok.kind) {
    case "fraction":
      core = (
        <span
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            verticalAlign: "middle",
            margin: "0 8px",
            lineHeight: 1.05,
          }}
        >
          <span
            style={{
              padding: "0 10px 4px",
              borderBottom: `3px solid ${tokenColor}`,
              fontSize: "0.84em",
            }}
          >
            {tok.numerator}
          </span>
          <span style={{ padding: "4px 10px 0", fontSize: "0.84em" }}>{tok.denominator}</span>
        </span>
      );
      break;
    case "sup":
    case "sub":
      core = (
        <span style={{ display: "inline-flex", alignItems: tok.kind === "sup" ? "flex-start" : "flex-end" }}>
          <span>{tok.base}</span>
          {tok.kind === "sup" ? (
            <sup style={{ fontSize: "0.58em", marginLeft: 2, marginTop: -4 }}>{tok.script}</sup>
          ) : (
            <sub style={{ fontSize: "0.58em", marginLeft: 2, marginBottom: -4 }}>{tok.script}</sub>
          )}
        </span>
      );
      break;
    default:
      core = <span>{tok.value}</span>;
      break;
  }

  return (
    <span
      key={idx}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        color: tokenColor,
        textShadow: glow,
        transform: `scale(${scale})`,
        marginRight: tok.kind === "operator" ? 14 : 6,
        marginLeft: tok.kind === "operator" ? 8 : 0,
      }}
    >
      {core}
      {tok.intuitionLabel && (
        <span
          style={{
            marginTop: 6,
            fontSize: 16,
            fontFamily: FONTS.authority,
            fontWeight: 700,
            color: isHighlighted ? tokenColor : `${tokenColor}CC`,
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
          }}
        >
          {tok.intuitionLabel}
        </span>
      )}
    </span>
  );
};

/**
 * Step-by-step animated equation & intuition-label builder.
 * Step 0 is always visible at localFrame = 0 (Zero-Blank-Frame invariant).
 */
export const EquationBuildStage: React.FC<EquationBuildStageProps> = ({
  title,
  steps,
  luminance,
  sceneStartSec = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getStudyPalette(luminance);
  const globalTimeSec = sceneStartSec + frame / fps;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 20,
        padding: "28px 34px",
        borderRadius: 24,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.authority,
          fontSize: 24,
          fontWeight: 800,
          color: palette.secondary,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {steps.map((step, stepIdx) => {
          const revealFrame = secToFrame(Math.max(0, step.revealAtSec - sceneStartSec), fps);
          // Zero-Blank-Frame: Step 0 is immediately visible at frame 0
          const isFirst = stepIdx === 0;
          const visibleProgress = isFirst
            ? 1
            : frame < revealFrame
              ? 0.08
              : spring({
                  frame: frame - revealFrame,
                  fps,
                  config: { damping: 18, stiffness: 140 },
                });

          const isActiveStep =
            frame >= revealFrame &&
            (stepIdx === steps.length - 1 ||
              frame < secToFrame(Math.max(0, steps[stepIdx + 1].revealAtSec - sceneStartSec), fps));

          const opacity = isFirst
            ? 1
            : interpolate(visibleProgress, [0, 1], [0.18, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

          return (
            <div
              key={step.id}
              style={{
                opacity,
                padding: "18px 24px",
                borderRadius: 16,
                backgroundColor: isActiveStep ? `${palette.cyan}14` : "transparent",
                border: `1.5px solid ${isActiveStep ? step.accentColor || palette.cyan : palette.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.prestige,
                  fontSize: 44,
                  fontWeight: 700,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  lineHeight: 1.25,
                }}
              >
                {step.tokens.map((tok, tIdx) =>
                  renderMathToken(tok, tIdx, globalTimeSec, palette.text, palette.cyan)
                )}
              </div>

              <div
                style={{
                  maxWidth: 340,
                  fontFamily: FONTS.authority,
                  fontSize: 22,
                  fontWeight: 700,
                  color: isActiveStep ? palette.text : palette.secondary,
                  textAlign: "right",
                  lineHeight: 1.3,
                }}
              >
                {step.annotation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
