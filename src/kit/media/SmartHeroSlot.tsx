import React from "react";
import { LuminanceType } from "../scene/types";
import { CalloutOverlay } from "./CalloutOverlay";
import { CutoutSubject } from "./CutoutSubject";
import { MaskedPhotoCard } from "./MaskedPhotoCard";
import { ParallaxComposite } from "./ParallaxComposite";
import { SplitCompareVisual } from "./SplitCompareVisual";
import {
  computeFittedRect,
  EntranceStyle,
  getDefaultAccentForLuminance,
  RevealStyle,
  SceneAssetBundle,
} from "./types";

export interface SmartHeroSlotProps {
  bundle?: SceneAssetBundle;
  luminance: LuminanceType;
  durationFrames: number;
  revealStyle?: RevealStyle;
  entranceStyle?: EntranceStyle;
  midgroundAccents?: React.ReactNode;
  foregroundOverlay?: React.ReactNode;
  showOutline?: boolean;
  outlineColor?: string;
  accentColor?: string;
  cutoutMaxWidth?: number;
  cutoutMaxHeight?: number;
  containerWidth?: number;
  containerHeight?: number;
  showFrameReticles?: boolean;
  showAttribution?: boolean;
  fallback: React.ReactNode;
}

/**
 * Drop-in hero visual composer: renders prepared real-world photography/cutouts
 * when a vetted SceneAssetBundle is present, or gracefully falls back to SVG.
 */
export const SmartHeroSlot: React.FC<SmartHeroSlotProps> = ({
  bundle,
  luminance,
  durationFrames,
  revealStyle = "diagonal_wipe",
  entranceStyle = "spring_pop",
  midgroundAccents,
  foregroundOverlay,
  showOutline = true,
  outlineColor,
  accentColor: customAccentColor,
  cutoutMaxWidth = 540,
  cutoutMaxHeight = 420,
  containerWidth = 900,
  containerHeight = 460,
  showFrameReticles = true,
  showAttribution = false,
  fallback,
}) => {
  if (!bundle || bundle.mode === "pure_svg") {
    return <>{fallback}</>;
  }

  const { mode, primary, environmentPlate, supporting = [], callouts = [] } = bundle;
  const accentColor = customAccentColor ?? getDefaultAccentForLuminance(luminance);

  if (mode === "parallax_composite") {
    return (
      <ParallaxComposite
        primary={primary}
        environmentPlate={environmentPlate}
        luminance={luminance}
        durationFrames={durationFrames}
        callouts={callouts}
        revealStyle={revealStyle}
        entrance={entranceStyle}
        midgroundAccents={midgroundAccents}
        showOutline={showOutline}
        containerWidth={containerWidth}
        containerHeight={containerHeight}
      />
    );
  }

  if (mode === "split_compare") {
    return (
      <SplitCompareVisual
        leftAsset={primary}
        rightAsset={supporting[0]}
        rightCustomSlot={supporting[0] ? undefined : fallback}
        luminance={luminance}
        durationFrames={durationFrames}
        accentColor={accentColor}
        containerWidth={containerWidth}
        containerHeight={containerHeight}
        showFrameReticles={showFrameReticles}
      />
    );
  }

  if (mode === "hero_cutout" || (mode === "hybrid_photo_svg" && primary.isCutout)) {
    const fittedRect = computeFittedRect(
      primary.width,
      primary.height,
      cutoutMaxWidth,
      cutoutMaxHeight,
      containerWidth,
      containerHeight
    );
    const cx = Math.round(containerWidth / 2);
    const cy = Math.round(containerHeight / 2);
    const outerR = Math.round(Math.min(containerWidth, containerHeight) * 0.38);
    const innerR = Math.round(Math.min(containerWidth, containerHeight) * 0.28);
    return (
      <div style={{ position: "relative", width: containerWidth, height: containerHeight, overflow: "visible" }}>
        {/* Optional SVG Graphic Backdrop behind Cutout */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {midgroundAccents ?? (
            <svg width={containerWidth} height={containerHeight} viewBox={`0 0 ${containerWidth} ${containerHeight}`} fill="none">
              <circle
                cx={cx}
                cy={cy}
                r={outerR}
                stroke={accentColor}
                strokeOpacity="0.24"
                strokeWidth="2"
                strokeDasharray="8 12"
              />
              <circle
                cx={cx}
                cy={cy}
                r={innerR}
                fill={accentColor}
                fillOpacity={luminance === "light" ? "0.06" : "0.08"}
              />
            </svg>
          )}
        </div>

        <CutoutSubject
          asset={primary}
          luminance={luminance}
          entrance={entranceStyle}
          maxWidth={cutoutMaxWidth}
          maxHeight={cutoutMaxHeight}
          containerWidth={containerWidth}
          containerHeight={containerHeight}
          outlineColor={outlineColor}
          outlineWidth={showOutline ? 3 : 0}
        />

        {foregroundOverlay && (
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}>
            {foregroundOverlay}
          </div>
        )}

        <CalloutOverlay
          callouts={callouts}
          subjectRect={fittedRect}
          luminance={luminance}
          containerWidth={containerWidth}
          containerHeight={containerHeight}
        />
      </div>
    );
  }

  // Masked photographic editorial card (masked_card / non-cutout hybrid)
  const cardWidth = Math.min(760, containerWidth - 100);
  const cardHeight = Math.min(containerHeight - 40, 560);
  const cardRect = {
    left: Math.round((containerWidth - cardWidth) / 2),
    top: Math.round((containerHeight - cardHeight) / 2),
    width: cardWidth,
    height: cardHeight,
  };

  return (
    <div style={{ position: "relative", width: containerWidth, height: containerHeight, overflow: "visible" }}>
      <MaskedPhotoCard
        asset={primary}
        luminance={luminance}
        revealStyle={revealStyle}
        cardWidth={cardWidth}
        cardHeight={cardHeight}
        containerWidth={containerWidth}
        containerHeight={containerHeight}
        durationFrames={durationFrames}
        showFrameReticles={showFrameReticles}
        showAttribution={showAttribution}
      />
      {midgroundAccents && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}>
          {midgroundAccents}
        </div>
      )}
      {foregroundOverlay && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}>
          {foregroundOverlay}
        </div>
      )}
      <CalloutOverlay
        callouts={callouts}
        subjectRect={cardRect}
        luminance={luminance}
        containerWidth={containerWidth}
        containerHeight={containerHeight}
      />
    </div>
  );
};
