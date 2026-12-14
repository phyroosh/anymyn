import React from "react";
import { Img, staticFile } from "remotion";
import { ThumbnailStage } from "../kit/longform/ThumbnailStage";
import { FONTS } from "../kit/scene/fonts";

/**
 * 10/10 High-CTR 1280x720 YouTube Thumbnail for "Where Every Paycheck Dollar Goes (4 Hidden Buckets)"
 * Matches Part 1's proven VidIQ Three-Element formula:
 * - Expressive studio host portrait cutout (upper-right third)
 * - 4-word bold Monument curiosity hook ("WHERE DID / $220 GO?")
 * - Two high-contrast real-cutout proof cards ($1,000 -> $780 vs 4 JARS = +$364K)
 */
export const LearnMoneyLongPart2Thumbnail: React.FC = () => {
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
          text: "WHERE DID",
          size: 126,
          color: "#FFFFFF",
          fontRole: "monument",
        },
        {
          text: "$220 GO?",
          size: 108,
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
          {/* Left Card: $1,000 Cash Shrinking to $780 */}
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
                  "drop-shadow(0 8px 18px rgba(0,0,0,0.75)) saturate(0.9)",
              }}
            />

            <div
              style={{
                fontFamily: FONTS.monument,
                fontSize: 44,
                color: "#FF5252",
                lineHeight: 1,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                textShadow: "0 4px 14px rgba(0,0,0,0.6)",
              }}
            >
              $1,000 → $780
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

          {/* Right Card: Glass Jar Cutout + 4 BUCKETS */}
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
            <Img
              src={staticFile(
                "assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png"
              )}
              style={{
                width: 170,
                height: 126,
                objectFit: "contain",
                filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.75))",
              }}
            />

            <div
              style={{
                fontFamily: FONTS.monument,
                fontSize: 46,
                color: "#FFF0BD",
                lineHeight: 1,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                textShadow: "0 4px 14px rgba(0,0,0,0.6)",
              }}
            >
              4 BUCKETS
            </div>
          </div>
        </div>
      }
    />
  );
};
