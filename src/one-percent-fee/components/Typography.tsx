import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";
import {
  COLORS,
  LuminanceType,
  SceneLine,
  SceneMeta,
  TextSpan,
} from "../constants";

interface TypographyStackProps {
  scene: SceneMeta;
  luminance: LuminanceType;
}

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_OUT_QUART = Easing.bezier(0.25, 1, 0.5, 1);

export const TypographyStack: React.FC<TypographyStackProps> = ({
  scene,
  luminance,
}) => {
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
        ? COLORS.accentText
        : COLORS.darkText;

  const driftY = Math.sin((frame / 45) * Math.PI) * 3.5;
  const driftRot = Math.sin((frame / 75) * Math.PI) * 0.65;

  const getFontFamily = (
    role?: "authority" | "prestige" | "human" | "monument"
  ) => {
    switch (role) {
      case "prestige":
        return FONTS.prestige;
      case "human":
        return FONTS.human;
      case "monument":
        return FONTS.monument;
      case "authority":
      default:
        return FONTS.authority;
    }
  };

  const renderSingleWord = (
    span: TextSpan,
    idx: number,
    isAnchorWord: boolean,
    fallbackLineDelay: number,
    insideSharedBox: boolean
  ) => {
    const enterAt =
      span.sceneFrameOffset !== undefined
        ? span.sceneFrameOffset
        : beatStartFrame + fallbackLineDelay;

    const isInitialZeroBlankAnchor = isAnchorWord && beatStartFrame === 0;

    let opacity: number;
    let scale: number;
    let blur: number;
    let translateY: number;

    if (isInitialZeroBlankAnchor && enterAt > 0) {
      if (frame < enterAt) {
        const preP = interpolate(frame, [0, enterAt], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        opacity = interpolate(preP, [0, 1], [0.80, 0.88]);
        scale = interpolate(preP, [0, 1], [0.96, 0.98]);
        blur = interpolate(preP, [0, 1], [2, 1]);
        translateY = interpolate(preP, [0, 1], [6, 3]);
      } else {
        const snapP = interpolate(frame, [enterAt, enterAt + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT_EXPO,
        });
        opacity = interpolate(snapP, [0, 1], [0.88, 1]);
        scale = interpolate(snapP, [0, 1], [0.98, 1]);
        blur = interpolate(snapP, [0, 1], [1, 0]);
        translateY = interpolate(snapP, [0, 1], [3, 0]);
      }
    } else {
      const p = interpolate(frame, [enterAt, enterAt + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT_EXPO,
      });
      const minOpacity = isAnchorWord ? 0.78 : 0;
      opacity = interpolate(p, [0, 1], [minOpacity, 1]);
      scale = interpolate(p, [0, 1], [0.92, 1]);
      blur = interpolate(p, [0, 1], [isAnchorWord ? 2.5 : 10, 0]);
      translateY = interpolate(p, [0, 1], [12, 0]);
    }

    const highlightAt = span.highlightFrameOffset ?? enterAt;
    const highlightProgress =
      !insideSharedBox && span.highlightBoxColor
        ? interpolate(frame, [highlightAt, highlightAt + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT_QUART,
          })
        : 0;

    const underlineAt = span.underlineFrameOffset ?? enterAt;
    const underlineProgress = span.underlineColor
      ? interpolate(frame, [underlineAt, underlineAt + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT_QUART,
        })
      : 0;

    const strikeAt = span.strikethroughFrameOffset ?? enterAt + 12;
    const strikeProgress = span.strikethroughColor
      ? interpolate(frame, [strikeAt, strikeAt + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT_QUART,
        })
      : 0;

    const resolvedColor = insideSharedBox
      ? span.highlightTextColor || span.color || defaultTextColor
      : span.highlightBoxColor && highlightProgress > 0.15
        ? span.highlightTextColor || span.color || defaultTextColor
        : span.color || defaultTextColor;

    const wordFontSize = span.size || 64;
    // Use explicit pixel spacing so outer wrapper never inherits 16px root em
    const rightSpace = span.noTrailingSpace
      ? 0
      : !insideSharedBox && span.highlightBoxColor
        ? Math.round(wordFontSize * 0.36)
        : Math.round(wordFontSize * 0.28);

    return (
      <span
        key={idx}
        style={{
          position: "relative",
          display: "inline-block",
          marginRight: rightSpace,
          opacity,
          transform: `translateY(${translateY}px) scale(${scale})`,
          filter: blur > 0.15 ? `blur(${blur}px)` : "none",
          verticalAlign: "baseline",
        }}
      >
        {!insideSharedBox && span.highlightBoxColor && (
          <span
            style={{
              position: "absolute",
              inset: "-4px -16px",
              backgroundColor: span.highlightBoxColor,
              borderRadius: 8,
              transformOrigin: "left center",
              transform: `scaleX(${highlightProgress})`,
              zIndex: 0,
              boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
            }}
          />
        )}

        <span
          style={{
            position: "relative",
            zIndex: 1,
            fontFamily: getFontFamily(span.font),
            fontSize: span.size || 64,
            color: resolvedColor,
            letterSpacing: span.tracking || "-0.02em",
            fontWeight:
              span.font === "prestige" || span.font === "monument"
                ? 900
                : span.font === "human"
                  ? 700
                  : 800,
            lineHeight: 1.12,
          }}
        >
          {span.text}
        </span>

        {span.underlineColor && (
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: -6,
              height: 5,
              backgroundColor: span.underlineColor,
              borderRadius: 3,
              transformOrigin: "left center",
              transform: `scaleX(${underlineProgress})`,
              zIndex: 2,
            }}
          />
        )}

        {span.strikethroughColor && (
          <span
            style={{
              position: "absolute",
              left: "-4%",
              right: "-4%",
              top: "54%",
              height: 4,
              backgroundColor: span.strikethroughColor,
              borderRadius: 2,
              transformOrigin: "left center",
              transform: `scaleX(${strikeProgress})`,
              zIndex: 2,
            }}
          />
        )}
      </span>
    );
  };

  // Group consecutive spans that share the exact same highlightBoxColor into ONE seamless highlight pill
  const renderGroupedSpans = (
    spans: TextSpan[],
    isFirstLine: boolean,
    fallbackDelay: number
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
          const groupStart = group[0].highlightFrameOffset ?? group[0].sceneFrameOffset ?? beatStartFrame;
          const groupProgress = interpolate(frame, [groupStart, groupStart + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT_QUART,
          });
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
              {group.map((gSpan, gIdx) =>
                renderSingleWord(
                  gSpan,
                  i + gIdx,
                  isFirstLine && i + gIdx === 0,
                  fallbackDelay,
                  true
                )
              )}
            </span>
          );
          i = j;
          continue;
        }
      }

      // Single span (not merged into a multi-word pill)
      const needsLeftPad = i > 0 && current.highlightBoxColor && !spans[i - 1].highlightBoxColor;
      const singleFontSize = current.size || 64;
      nodes.push(
        <span
          key={`single-${i}`}
          style={{
            display: "inline-block",
            marginLeft: needsLeftPad ? Math.round(singleFontSize * 0.16) : 0,
          }}
        >
          {renderSingleWord(
            current,
            i,
            isFirstLine && i === 0,
            fallbackDelay,
            false
          )}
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

    if (spans && spans.length > 0) {
      return (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            textAlign: "center",
            marginBottom: lineIndex < 3 ? 16 : 0,
          }}
        >
          {renderGroupedSpans(spans, lineIndex === 1, fallbackDelay)}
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
          justifyContent: "center",
          alignItems: "baseline",
          textAlign: "center",
          marginBottom: lineIndex < 3 ? 16 : 0,
        }}
      >
        {renderSingleWord(singleSpan, 0, lineIndex === 1, fallbackDelay, false)}
      </div>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 540,
        left: 0,
        right: 0,
        height: 420,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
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
