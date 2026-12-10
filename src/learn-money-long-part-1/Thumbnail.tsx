import React from "react";
import { Img, staticFile } from "remotion";
import { ThumbnailStage } from "../kit/longform/ThumbnailStage";
import { FONTS } from "../kit/scene/fonts";

/**
 * High-CTR 1280x720 YouTube Thumbnail for "Learn Money Like a Baby... Part 1"
 * Follows VidIQ breakout framework:
 * - Three-Element Rule: Portrait cutout + 5-word curiosity hook + crisp visual proof
 * - Clean upper-two-thirds framing away from bottom-right duration clock
 * - Mobile-first bold elements legible even at 160px feed width
 */
export const LearnMoneyLongPart1Thumbnail: React.FC = () => {
  return (
    <ThumbnailStage
      surface="dark"
      glowColor="#00E5FF"
      heroSide="right"
      portraitSrc="assets/learn-money-long-part-1/thumb_host_cutout.png"
      portraitWidth={600}
      portraitBottomOffset={-20}
      portraitSideOffset={-16}
      hookLines={[
        {
          text: "CASH MELTS",
          size: 132,
          color: "#FFFFFF",
          fontRole: "monument",
        },
        {
          text: "3 JARS = $227K",
          size: 94,
          color: "#FFFFFF",
          badgeBg: "#D32F2F",
          badgeBorder: "#FF6B6B",
          skewDeg: -1.6,
          fontRole: "monument",
        },
      ]}
      propSlot={
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            marginBottom: 16,
          }}
        >
          {/* Left Card: $100 Cash Shrinking (-50%) */}
          <div
            style={{
              width: 288,
              height: 228,
              borderRadius: 24,
              background:
                "linear-gradient(155deg, rgba(46,16,18,0.95) 0%, rgba(18,11,13,0.97) 100%)",
              border: "3px solid #FF5252",
              boxShadow:
                "0 20px 44px rgba(0,0,0,0.65), 0 0 28px rgba(211,47,47,0.38)",
              padding: "14px 18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Img
              src={staticFile(
                "assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png"
              )}
              style={{
                width: 218,
                height: 122,
                objectFit: "contain",
                filter:
                  "drop-shadow(0 8px 18px rgba(0,0,0,0.75)) saturate(0.85)",
              }}
            />

            <div
              style={{
                fontFamily: FONTS.monument,
                fontSize: 48,
                color: "#FF5252",
                lineHeight: 1,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                textShadow: "0 4px 14px rgba(0,0,0,0.6)",
              }}
            >
              $100 → $50
            </div>
          </div>

          {/* Crisp Cyan Connector Arrow */}
          <svg width="54" height="54" viewBox="0 0 56 56" fill="none">
            <path
              d="M8 28H44M44 28L30 14M44 28L30 42"
              stroke="#00E5FF"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Right Card: 3-Jar Growth Curve -> $227K */}
          <div
            style={{
              width: 288,
              height: 228,
              borderRadius: 24,
              background:
                "linear-gradient(155deg, rgba(10,42,36,0.96) 0%, rgba(9,18,22,0.97) 100%)",
              border: "3px solid #22A06B",
              boxShadow:
                "0 20px 44px rgba(0,0,0,0.65), 0 0 32px rgba(34,160,107,0.42)",
              padding: "14px 18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <svg width="244" height="112" viewBox="0 0 244 112" fill="none">
              <path
                d="M12 96 C78 90, 140 66, 230 14"
                stroke="#00E5FF"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              <circle cx="230" cy="14" r="10" fill="#FFF0BD" />
              <line
                x1="12"
                y1="96"
                x2="230"
                y2="74"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="3.5"
                strokeDasharray="7 7"
              />
            </svg>

            <div
              style={{
                fontFamily: FONTS.monument,
                fontSize: 48,
                color: "#FFF0BD",
                lineHeight: 1,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                textShadow: "0 4px 14px rgba(0,0,0,0.6)",
              }}
            >
              6X SNOWBALL
            </div>
          </div>
        </div>
      }
    />
  );
};
