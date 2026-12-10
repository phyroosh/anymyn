import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import {
  CalloutSpec,
  FittedFrameRect,
  getDefaultAccentForLuminance,
} from "./types";

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

export interface CalloutOverlayProps {
  callouts: CalloutSpec[];
  subjectRect: FittedFrameRect;
  luminance: LuminanceType;
  containerWidth?: number;
  containerHeight?: number;
}

/**
 * Animated SVG leader-line callouts and target rings anchored to subject coordinates
 * and synchronized to spoken narration word frame offsets.
 */
export const CalloutOverlay: React.FC<CalloutOverlayProps> = ({
  callouts,
  subjectRect,
  luminance,
  containerWidth = 900,
  containerHeight = 460,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!callouts.length) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 12,
      }}
    >
      {callouts.map((c) => {
        const start = c.triggerFrameOffset;
        const localT = Math.max(0, frame - start);
        const lineP = interpolate(frame, [start, start + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT_EXPO,
        });
        const badgeSpring = spring({
          frame: Math.max(0, frame - (start + 4)),
          fps,
          config: { damping: 16, stiffness: 220, mass: 0.7 },
        });

        const ax = Math.round(subjectRect.left + c.anchor.x * subjectRect.width);
        const ay = Math.round(subjectRect.top + c.anchor.y * subjectRect.height);

        // Keep pill and leader inside the Hero Action Box
        const targetX = Math.max(180, Math.min(containerWidth - 190, ax + c.labelOffset.dx));
        const targetY = Math.max(42, Math.min(containerHeight - 56, ay + c.labelOffset.dy));
        const elbowX = Math.round((ax + targetX) / 2);

        const accent = c.accentColor ?? getDefaultAccentForLuminance(luminance);
        const pathLen = 320;
        const pulseScale = 1 + Math.sin((localT / 20) * Math.PI) * 0.22;
        const showAfterTrigger = frame >= start;
        const opacity = showAfterTrigger
          ? interpolate(frame, [start, start + 6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;

        const alignRight = targetX < ax;
        const pillBg =
          luminance === "light" ? "rgba(25, 25, 25, 0.92)" : "rgba(12, 16, 20, 0.9)";
        const pillText = "#FFFFFF";

        return (
          <React.Fragment key={c.id}>
            <svg
              width={containerWidth}
              height={containerHeight}
              viewBox={`0 0 ${containerWidth} ${containerHeight}`}
              fill="none"
              style={{
                position: "absolute",
                inset: 0,
                opacity,
              }}
            >
              {/* Outer Pulsing Target Ring */}
              <circle
                cx={ax}
                cy={ay}
                r={14 * pulseScale}
                stroke={accent}
                strokeWidth="2"
                strokeOpacity={0.55}
              />
              {/* Inner Anchor Pin */}
              <circle cx={ax} cy={ay} r={5} fill={accent} />

              {/* Elbow Leader Line */}
              <path
                d={`M ${ax} ${ay} L ${elbowX} ${targetY} L ${targetX} ${targetY}`}
                stroke={accent}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLen}
                strokeDashoffset={pathLen * (1 - lineP)}
              />
            </svg>

            {/* Editorial Callout Pill */}
            <div
              style={{
                position: "absolute",
                left: alignRight ? undefined : targetX + 8,
                right: alignRight ? containerWidth - targetX + 8 : undefined,
                top: targetY - 22,
                opacity: frame >= start + 4 ? badgeSpring : 0,
                transform: `scale(${0.86 + badgeSpring * 0.14})`,
                transformOrigin: alignRight ? "right center" : "left center",
                backgroundColor: pillBg,
                border: `1.5px solid ${accent}`,
                borderRadius: 10,
                padding: "7px 14px",
                boxShadow: "0 10px 26px rgba(0,0,0,0.38)",
                whiteSpace: "nowrap",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.authority,
                  fontWeight: 800,
                  fontSize: 21,
                  letterSpacing: "0.02em",
                  color: pillText,
                  lineHeight: 1.1,
                }}
              >
                {c.label}
              </div>
              {c.sublabel && (
                <div
                  style={{
                    fontFamily: FONTS.authority,
                    fontWeight: 600,
                    fontSize: 14,
                    color: accent,
                    marginTop: 2,
                  }}
                >
                  {c.sublabel}
                </div>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
