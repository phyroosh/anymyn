import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SafeZoneContainer } from "../scene/SafeZoneContainer";
import { SceneTransitionOverlay } from "../scene/Transitions";
import { TypographyStack } from "../scene/Typography";
import { FONTS } from "../scene/fonts";
import { SceneMeta } from "../scene/types";
import {
  getStudyPalette,
  secToFrame,
  STUDY_CANVAS,
  STUDY_CANVAS_SHORT,
  StudySceneMeta,
} from "./types";

export interface StudySceneRendererProps {
  scene: StudySceneMeta;
  stageContent: React.ReactNode;
  showTypography?: boolean;
}

/**
 * Composable 16:9 Study Stage renderer.
 * Dynamically maps seconds-based StudySceneMeta onto runtime fps (24/30/60)
 * while preserving SafeZoneContainer and Zero-Blank-Frame invariants.
 */
export const StudySceneRenderer: React.FC<StudySceneRendererProps> = ({
  scene,
  stageContent,
  showTypography = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const palette = getStudyPalette(scene.luminance);
  const isPortrait = height > width || scene.format === "shortform";
  const canvasCfg = isPortrait ? STUDY_CANVAS_SHORT : STUDY_CANVAS;

  const durationFrames = Math.max(1, secToFrame(scene.durationSec, fps));
  const transFrames = secToFrame(scene.transitionDurationSec ?? 0.2, fps);
  const transitionStart = Math.max(0, durationFrames - transFrames);
  const transitionProgress =
    transFrames > 0 && frame >= transitionStart
      ? Math.min(1, Math.max(0, (frame - transitionStart) / transFrames))
      : 0;

  const layout = scene.widescreenLayout ?? "split_hero_left";
  const hasLines =
    showTypography &&
    ((scene.lines.spans1?.length ?? 0) > 0 || (scene.lines.spans2?.length ?? 0) > 0);

  const compatSceneMeta: SceneMeta = {
    ...scene,
    startFrame: secToFrame(scene.startSec, fps),
    durationFrames,
    transitionDuration: transFrames,
  };

  let stageLeft = 0;
  let stageTop = 70;
  let stageW = 940;
  let stageH = 780;

  let typoLeft = 980;
  let typoTop = 190;
  let typoW = 680;
  let typoH = 520;
  let typoAlign: "left" | "center" | "right" = "left";

  if (isPortrait) {
    typoAlign = "center";
    if (layout === "typo_hero" || !stageContent) {
      typoLeft = 24;
      typoTop = 180;
      typoW = canvasCfg.actionWidth - 48;
      typoH = 920;
    } else if (!hasLines) {
      stageLeft = 0;
      stageTop = 84;
      stageW = canvasCfg.actionWidth;
      stageH = canvasCfg.actionHeight - 130;
    } else {
      stageLeft = 0;
      stageTop = 84;
      stageW = canvasCfg.actionWidth;
      stageH = 900;

      typoLeft = 20;
      typoTop = 1020;
      typoW = canvasCfg.actionWidth - 40;
      typoH = 620;
    }
  } else if (layout === "split_hero_right") {
    typoLeft = 20;
    typoW = 680;
    stageLeft = 740;
    stageW = 940;
  } else if (layout === "stacked_cinema") {
    stageLeft = 100;
    stageTop = 55;
    stageW = 1480;
    stageH = 520;

    typoLeft = 140;
    typoTop = 600;
    typoW = 1400;
    typoH = 290;
    typoAlign = "center";
  } else if (layout === "full_stage" || !hasLines) {
    stageLeft = 20;
    stageTop = 64;
    stageW = 1640;
    stageH = 820;
  } else if (layout === "typo_hero") {
    typoLeft = 100;
    typoTop = 170;
    typoW = 1480;
    typoH = 560;
    typoAlign = "center";
  }

  return (
    <AbsoluteFill>
      <SafeZoneContainer
        luminance={scene.luminance}
        durationFrames={durationFrames}
        cameraMotion={scene.cameraMotion ?? "static"}
        cameraImpulses={scene.cameraImpulses}
        width={canvasCfg.width}
        height={canvasCfg.height}
        safeMarginX={canvasCfg.marginX}
        safeMarginTop={canvasCfg.marginY}
        safeBoxWidth={canvasCfg.actionWidth}
        safeBoxHeight={canvasCfg.actionHeight}
        bloomTop={isPortrait ? 620 : 460}
        bloomLeft={isPortrait ? 540 : 960}
      >
        {scene.conceptBadge && (
          <div
            style={{
              position: "absolute",
              top: 4,
              left: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: palette.surface,
              border: `1.5px solid ${palette.border}`,
              fontFamily: FONTS.authority,
              fontSize: 20,
              fontWeight: 700,
              color: palette.cyan,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              zIndex: 20,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: palette.cyan,
                display: "inline-block",
              }}
            />
            {scene.conceptBadge}
          </div>
        )}

        {layout !== "typo_hero" && (
          <div
            style={{
              position: "absolute",
              top: stageTop,
              left: stageLeft,
              width: stageW,
              height: stageH,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {stageContent}
          </div>
        )}

        {hasLines && (
          <TypographyStack
            scene={compatSceneMeta}
            luminance={scene.luminance}
            top={typoTop}
            left={typoLeft}
            width={typoW}
            height={typoH}
            align={typoAlign}
          />
        )}
      </SafeZoneContainer>

      <SceneTransitionOverlay progress={transitionProgress} type={scene.transitionOut} />
    </AbsoluteFill>
  );
};
