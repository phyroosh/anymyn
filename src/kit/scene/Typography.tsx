import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { computeIncomingImpulse, KineticWord } from "./kinetic";
import {
  BrandTheme,
  COLORS,
  LuminanceType,
  SceneLine,
  SceneMeta,
  TextSpan,
} from "./types";

interface TypographyStackProps {
  scene: SceneMeta;
  luminance: LuminanceType;
  brandTheme?: BrandTheme;
  top?: number;
  left?: number;
  right?: number;
  width?: number;
  height?: number;
  align?: "left" | "center" | "right";
}

const EASE_OUT_QUART = (t: number): number =>
  1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

export const TypographyStack: React.FC<TypographyStackProps> = ({
  scene,
  luminance,
  brandTheme,
  top = 540,
  left = 0,
  right = 0,
  width,
  height = 420,
  align = "center",
}) => {
  const flexJustify =
    align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center";
  const flexAlign =
    align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center";
  const frame = useCurrentFrame();

  let activeLines: SceneLine = scene.lines;
  let activeExitStart: number | undefined = scene.lines.exitFrameOffset;
  let beatStartFrame = 0;

  if (scene.subBeats && scene.subBeats.length > 0) {
    for (let i = scene.subBeats.length - 1; i >= 0; i--) {
      const sb = scene.subBeats[i];
      if (frame >= sb.startFrameOffset) {
        activeLines = sb.lines;
        activeExitStart = sb.lines.exitFrameOffset;
        beatStartFrame = sb.startFrameOffset;
        break;
      }
    }
  }

  let subBeatOpacity = 1;
  let subBeatBlur = 0;
  if (activeExitStart !== undefined && frame >= activeExitStart) {
    subBeatOpacity = interpolate(frame, [activeExitStart, activeExitStart + 6], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    subBeatBlur = interpolate(frame, [activeExitStart, activeExitStart + 6], [0, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const defaultTextColor =
    luminance === "light"
      ? COLORS.lightText
      : luminance === "accent"
        ? (brandTheme?.accentText || COLORS.accentText)
        : COLORS.darkText;

  const driftY = Math.sin((frame / 45) * Math.PI) * 3.5;
  const driftRot = Math.sin((frame / 75) * Math.PI) * 0.65;

  const renderGroupedSpans = (
    spans: TextSpan[],
    isFirstLine: boolean,
    fallbackDelay: number,
    lineSeedPrefix: string
  ) => {
    const nodes: React.ReactNode[] = [];
    let i = 0;

    while (i < spans.length) {
      const current = spans[i];
      const boxColor = current.highlightBoxColor;

      if (boxColor) {
        let j = i + 1;
        while (j < spans.length && spans[j].highlightBoxColor === boxColor) {
          j++;
        }

        if (j - i > 1) {
          const group = spans.slice(i, j);
          const groupStart =
            group[0].highlightFrameOffset ??
            group[0].sceneFrameOffset ??
            beatStartFrame;
          const groupProgress = EASE_OUT_QUART((frame - groupStart) / 10);
          const lastInGroup = group[group.length - 1];
          const groupFontSize = lastInGroup.size || 64;
          const prevFontSize = i > 0 ? spans[i - 1].size || 64 : groupFontSize;
          const groupMarginRight = lastInGroup.noTrailingSpace
            ? 0
            : Math.round(groupFontSize * 0.34);

          nodes.push(
            <span
              key={`grp-${i}`}
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "baseline",
                marginRight: groupMarginRight,
                marginLeft: i > 0 ? Math.round(prevFontSize * 0.14) : 0,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: "-4px -18px",
                  backgroundColor: boxColor,
                  borderRadius: 8,
                  transformOrigin: "left center",
                  transform: `scaleX(${groupProgress})`,
                  zIndex: 0,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
                }}
              />
              {group.map((gSpan, gIdx) => {
                const spanIndex = i + gIdx;
                return (
                  <KineticWord
                    key={spanIndex}
                    span={gSpan}
                    index={spanIndex}
                    isAnchorWord={isFirstLine && spanIndex === 0}
                    beatStartFrame={beatStartFrame}
                    fallbackLineDelay={fallbackDelay}
                    insideSharedBox={true}
                    defaultTextColor={defaultTextColor}
                    incomingImpact={computeIncomingImpulse(
                      spans,
                      spanIndex,
                      beatStartFrame,
                      fallbackDelay
                    )}
                    seedPrefix={lineSeedPrefix}
                  />
                );
              })}
            </span>
          );
          i = j;
          continue;
        }
      }

      const needsLeftPad =
        i > 0 && current.highlightBoxColor && !spans[i - 1].highlightBoxColor;
      const singleFontSize = current.size || 64;
      nodes.push(
        <span
          key={`single-${i}`}
          style={{
            display: "inline-block",
            marginLeft: needsLeftPad ? Math.round(singleFontSize * 0.16) : 0,
          }}
        >
          <KineticWord
            span={current}
            index={i}
            isAnchorWord={isFirstLine && i === 0}
            beatStartFrame={beatStartFrame}
            fallbackLineDelay={fallbackDelay}
            insideSharedBox={false}
            defaultTextColor={defaultTextColor}
            incomingImpact={computeIncomingImpulse(
              spans,
              i,
              beatStartFrame,
              fallbackDelay
            )}
            seedPrefix={lineSeedPrefix}
          />
        </span>
      );
      i++;
    }

    return nodes;
  };

  const renderLine = (
    lineText?: string,
    spans?: TextSpan[],
    fontRole?: "authority" | "prestige" | "human" | "monument",
    size?: number,
    color?: string,
    tracking?: string,
    lineIndex: 1 | 2 | 3 = 1
  ) => {
    if (!lineText && (!spans || spans.length === 0)) return null;

    const fallbackDelay = (lineIndex - 1) * 4;
    const lineSeedPrefix = `${scene.slug}-b${beatStartFrame}-l${lineIndex}`;

    if (spans && spans.length > 0) {
      return (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: flexJustify,
            alignItems: "baseline",
            textAlign: align,
            marginBottom: lineIndex < 3 ? 16 : 0,
          }}
        >
          {renderGroupedSpans(spans, lineIndex === 1, fallbackDelay, lineSeedPrefix)}
        </div>
      );
    }

    const singleSpan: TextSpan = {
      text: lineText || "",
      font: fontRole || "authority",
      size,
      color,
      tracking,
      noTrailingSpace: true,
    };

    return (
      <div
        style={{
          display: "flex",
          justifyContent: flexJustify,
          alignItems: "baseline",
          textAlign: align,
          marginBottom: lineIndex < 3 ? 16 : 0,
        }}
      >
        <KineticWord
          span={singleSpan}
          index={0}
          isAnchorWord={lineIndex === 1}
          beatStartFrame={beatStartFrame}
          fallbackLineDelay={fallbackDelay}
          insideSharedBox={false}
          defaultTextColor={defaultTextColor}
          seedPrefix={lineSeedPrefix}
        />
      </div>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        right: width !== undefined ? undefined : right,
        width,
        height,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: flexAlign,
        transform: `translateY(${driftY}px) rotate(${driftRot}deg)`,
        opacity: subBeatOpacity,
        filter: subBeatBlur > 0.15 ? `blur(${subBeatBlur}px)` : "none",
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      {renderLine(
        activeLines.line1,
        activeLines.spans1,
        activeLines.font1,
        activeLines.size1,
        activeLines.color1,
        activeLines.tracking1,
        1
      )}
      {renderLine(
        activeLines.line2,
        activeLines.spans2,
        activeLines.font2,
        activeLines.size2,
        activeLines.color2,
        activeLines.tracking2,
        2
      )}
      {renderLine(
        activeLines.line3,
        activeLines.spans3,
        activeLines.font3,
        activeLines.size3,
        activeLines.color3,
        activeLines.tracking3,
        3
      )}
    </div>
  );
};
