import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { LuminanceType } from "../scene/types";
import { CalloutOverlay } from "./CalloutOverlay";
import { CutoutSubject } from "./CutoutSubject";
import { MaskedPhotoCard } from "./MaskedPhotoCard";
import {
  CalloutSpec,
  computeFittedRect,
  EntranceStyle,
  getDefaultAccentForLuminance,
  PreparedAssetRef,
  RevealStyle,
} from "./types";

export interface ParallaxCompositeProps {
  primary: PreparedAssetRef;
  environmentPlate?: PreparedAssetRef;
  luminance: LuminanceType;
  durationFrames: number;
  callouts?: CalloutSpec[];
  revealStyle?: RevealStyle;
  entrance?: EntranceStyle;
  midgroundAccents?: React.ReactNode;
  showOutline?: boolean;
  containerWidth?: number;
  containerHeight?: number;
}

/**
 * Multi-plane 2.5D motion stage layering an environment photo plate,
 * graphic vector accents, a foreground cutout subject, and synced callouts.
 */
export const ParallaxComposite: React.FC<ParallaxCompositeProps> = ({
  primary,
  environmentPlate,
  luminance,
  durationFrames,
  callouts = [],
  revealStyle = "rounded_card",
  entrance = "spring_pop",
  midgroundAccents,
  showOutline = true,
  containerWidth = 900,
  containerHeight = 460,
}) => {
  const frame = useCurrentFrame();

  const driftProgress = interpolate(frame, [0, durationFrames], [-1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bgShiftX = driftProgress * 8;
  const midShiftX = driftProgress * 16;
  const fgShiftX = driftProgress * 26;

  const maxSubjectW = Math.round(containerWidth * 0.58);
  const maxSubjectH = Math.round(containerHeight * 0.93);
  const subjectRect = computeFittedRect(
    primary.width,
    primary.height,
    maxSubjectW,
    maxSubjectH,
    containerWidth,
    containerHeight
  );
  const accentColor = getDefaultAccentForLuminance(luminance);

  return (
    <div
      style={{
        position: "relative",
        width: containerWidth,
        height: containerHeight,
        overflow: "visible",
      }}
    >
      {/* Plane 1: Background Environment Photo Plate (0.35x Parallax) */}
      {environmentPlate && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${bgShiftX}px)`,
          }}
        >
          <MaskedPhotoCard
            asset={environmentPlate}
            luminance={luminance}
            revealStyle={revealStyle}
            cardWidth={containerWidth - 80}
            cardHeight={containerHeight - 80}
            top={40}
            left={40}
            containerWidth={containerWidth}
            containerHeight={containerHeight}
            durationFrames={durationFrames}
            dimOverlay={luminance === "light" ? 0.22 : 0.36}
            useBlurredPlate={Boolean(environmentPlate.plateSrc)}
            showFrameReticles={false}
          />
        </div>
      )}

      {/* Plane 2: Midground Graphic Shapes & Studio Accents (0.70x Parallax) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${midShiftX}px)`,
          pointerEvents: "none",
        }}
      >
        {midgroundAccents ?? (
          <svg
            width={containerWidth}
            height={containerHeight}
            viewBox={`0 0 ${containerWidth} ${containerHeight}`}
            fill="none"
            style={{ position: "absolute", inset: 0 }}
          >
            <circle
              cx={containerWidth / 2}
              cy={containerHeight / 2}
              r={Math.round(Math.min(containerWidth, containerHeight) * 0.4)}
              stroke={accentColor}
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            <circle
              cx={containerWidth / 2}
              cy={containerHeight / 2}
              r={Math.round(Math.min(containerWidth, containerHeight) * 0.3)}
              stroke={luminance === "light" ? "rgba(25,25,25,0.12)" : "rgba(255,255,255,0.14)"}
              strokeWidth="1.5"
            />
          </svg>
        )}
      </div>

      {/* Plane 3: Foreground Hero Cutout Subject (1.08x Parallax) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${fgShiftX}px)`,
        }}
      >
        <CutoutSubject
          asset={primary}
          luminance={luminance}
          entrance={entrance}
          maxWidth={maxSubjectW}
          maxHeight={maxSubjectH}
          containerWidth={containerWidth}
          containerHeight={containerHeight}
          outlineWidth={showOutline ? 2.8 : 0}
          showFloorShadow={true}
        />

        {/* Plane 4: Word-Synced Editorial Callouts */}
        <CalloutOverlay
          callouts={callouts}
          subjectRect={subjectRect}
          luminance={luminance}
          containerWidth={containerWidth}
          containerHeight={containerHeight}
        />
      </div>
    </div>
  );
};
