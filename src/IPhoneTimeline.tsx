import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneCard } from "./PhoneCard";
import { IPhoneItem, IPHONE_TIMELINE_DATA } from "./timelineData";
import { TitleCard } from "./TitleCard";

const ITEM_SPACING = 540;
const START_FRAME = 45;
const PAN_END_FRAME = 920;
const ZOOM_START_FRAME = 935;
const ZOOM_END_FRAME = 1035;
const TITLE_START_FRAME = 1030;
const RAIL_Y = 585;

export const IPhoneTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalItems = IPHONE_TIMELINE_DATA.length;
  const maxTimelineX = (totalItems - 1) * ITEM_SPACING;
  const midTimelineX = maxTimelineX / 2;

  // 1. Calculate camera position during timeline pan
  const cameraX = useMemo(() => {
    if (frame <= START_FRAME) {
      return 0;
    }

    if (frame >= ZOOM_END_FRAME) {
      return midTimelineX;
    }

    if (frame >= ZOOM_START_FRAME) {
      // Transition from last item (maxTimelineX) to center of timeline (midTimelineX)
      return interpolate(
        frame,
        [ZOOM_START_FRAME, ZOOM_END_FRAME],
        [maxTimelineX, midTimelineX],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }
      );
    }

    if (frame >= PAN_END_FRAME) {
      return maxTimelineX;
    }

    // Between START_FRAME and PAN_END_FRAME:
    // Move across the 18 items with gentle lingers on each phone
    const totalPanFrames = PAN_END_FRAME - START_FRAME;
    const framesPerItem = totalPanFrames / (totalItems - 1);

    const relPanFrame = frame - START_FRAME;
    const currentStepIndex = Math.min(
      totalItems - 2,
      Math.floor(relPanFrame / framesPerItem)
    );
    const stepProgress = (relPanFrame % framesPerItem) / framesPerItem;

    const startX = currentStepIndex * ITEM_SPACING;
    const nextX = (currentStepIndex + 1) * ITEM_SPACING;

    // Linger on item for the first 25% of the frame window, then glide smoothly to next
    const lingerRatio = 0.25;
    if (stepProgress <= lingerRatio) {
      return startX;
    }

    const moveRatio = (stepProgress - lingerRatio) / (1 - lingerRatio);
    const smoothEased = Easing.bezier(0.22, 1, 0.36, 1)(moveRatio);

    return startX + (nextX - startX) * smoothEased;
  }, [frame, maxTimelineX, midTimelineX, totalItems]);

  // 2. Camera Zoom scale
  const zoomScale = useMemo(() => {
    if (frame < ZOOM_START_FRAME) {
      return 1.0;
    }
    // Zoom out so that entire timeline (~9600px) fits into 1920 width
    return interpolate(frame, [ZOOM_START_FRAME, ZOOM_END_FRAME], [1.0, 0.185], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
  }, [frame]);

  // 3. Screen vertical center for the rail
  const screenRailY = useMemo(() => {
    if (frame < ZOOM_START_FRAME) {
      return RAIL_Y; // 585
    }
    // Lower the rail to Y = 780 in overview to give the Title Card stage presence
    return interpolate(frame, [ZOOM_START_FRAME, ZOOM_END_FRAME], [RAIL_Y, 780], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
  }, [frame]);

  const isOverview = zoomScale < 0.65;

  // Header fade-out during zoom-out
  const headerOpacity = interpolate(
    frame,
    [ZOOM_START_FRAME - 15, ZOOM_START_FRAME + 15],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#05070e",
        overflow: "hidden",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif",
      }}
    >
      {/* Dynamic Keynote Background Lighting */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 35%, rgba(41, 151, 255, 0.08) 0%, rgba(15, 23, 42, 0.5) 45%, #05070e 85%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Grid Accent Pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          backgroundPosition: "center center",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      {/* Top Keynote Header Bar */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerOpacity,
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#2997ff",
              boxShadow: "0 0 10px #2997ff",
            }}
          />
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#94a3b8",
            }}
          >
            Apple Keynote Archive • iPhone Flagships
          </span>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "0.08em",
            color: "#64748b",
            textTransform: "uppercase",
          }}
        >
          2007 — 2024 • 18 Generations
        </div>
      </div>

      {/* Main World Container with Clean Camera Translation and Zoom */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(960px, ${screenRailY}px) scale(${zoomScale}) translate(${-cameraX}px, ${-RAIL_Y}px)`,
          pointerEvents: "none",
        }}
      >
        {/* Horizontal Timeline Rail */}
        <div
          style={{
            position: "absolute",
            left: -500,
            top: RAIL_Y,
            width: maxTimelineX + 1000,
            height: 2,
            backgroundColor: "rgba(51, 65, 85, 0.5)",
          }}
        />

        {/* Illuminated Blue Progress Rail */}
        <div
          style={{
            position: "absolute",
            left: -500,
            top: RAIL_Y - 1,
            width: isOverview ? maxTimelineX + 1000 : cameraX + 500,
            height: 4,
            background:
              "linear-gradient(90deg, #2997ff 0%, #38bdf8 80%, #ffffff 100%)",
            boxShadow: "0 0 14px rgba(41, 151, 255, 0.8)",
          }}
        />

        {/* Render each iPhone on the Timeline */}
        {IPHONE_TIMELINE_DATA.map((item: IPhoneItem, index: number) => {
          const itemX = index * ITEM_SPACING;

          // Activation timing
          const totalPanFrames = PAN_END_FRAME - START_FRAME;
          const framesPerItem = totalPanFrames / (totalItems - 1);
          const activationFrame =
            index === 0 ? 0 : START_FRAME + index * framesPerItem;

          // Distance from camera center
          const distFromCamera = Math.abs(cameraX - itemX);
          const activeProgress = isOverview
            ? 0.75
            : Math.max(0, 1 - distFromCamera / 320);

          // Spring for marker and phone appearance
          const springRel = frame - (activationFrame - 15);
          const springVal =
            isOverview || frame >= ZOOM_START_FRAME
              ? 1
              : spring({
                  frame: Math.max(0, springRel),
                  fps,
                  config: {
                    damping: 13,
                    mass: 0.65,
                    stiffness: 110,
                  },
                });

          // Text animations
          const nameOpacity =
            isOverview || frame >= ZOOM_START_FRAME
              ? 1
              : interpolate(springRel, [6, 18], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

          const nameTranslateY =
            isOverview || frame >= ZOOM_START_FRAME
              ? 0
              : interpolate(springRel, [6, 20], [16, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                });

          const featureOpacity =
            isOverview || frame >= ZOOM_START_FRAME
              ? 1
              : interpolate(springRel, [12, 24], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

          const featureTranslateY =
            isOverview || frame >= ZOOM_START_FRAME
              ? 0
              : interpolate(springRel, [12, 26], [14, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                });

          return (
            <PhoneCard
              key={item.year}
              item={item}
              index={index}
              itemX={itemX}
              activeProgress={activeProgress}
              springScale={springVal}
              nameOpacity={nameOpacity}
              nameTranslateY={nameTranslateY}
              featureOpacity={featureOpacity}
              featureTranslateY={featureTranslateY}
              isOverview={isOverview}
            />
          );
        })}
      </div>

      {/* Ending Title Card */}
      <TitleCard startFrame={TITLE_START_FRAME} />
    </AbsoluteFill>
  );
};
