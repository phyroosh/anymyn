import React from "react";
import { Composition } from "remotion";
import { STUDY_CANVAS, STUDY_CANVAS_SHORT, StudyRenderPreset } from "../kit/study";
import {
  getFpsForPreset,
  STUDY_EPISODES,
  StudyJsonEpisode,
  StudyJsonEpisodeProps,
} from "./episodeRegistry";

export const StudyRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StudyJsonEpisode"
        component={StudyJsonEpisode}
        width={STUDY_CANVAS.width}
        height={STUDY_CANVAS.height}
        fps={getFpsForPreset("live")}
        durationInFrames={300}
        defaultProps={{ renderPreset: "live" as StudyRenderPreset }}
        calculateMetadata={({ props }) => {
          const typed = props as StudyJsonEpisodeProps;
          const resolvedFps = getFpsForPreset(typed.renderPreset ?? "live");
          const durSec = Math.max(1, Number(typed.episodeData?.durationSec || 10));
          return {
            fps: resolvedFps,
            durationInFrames: Math.max(1, Math.round(durSec * resolvedFps)),
            width: STUDY_CANVAS.width,
            height: STUDY_CANVAS.height,
          };
        }}
      />

      <Composition
        id="StudyJsonConceptShort"
        component={StudyJsonEpisode}
        width={STUDY_CANVAS_SHORT.width}
        height={STUDY_CANVAS_SHORT.height}
        fps={getFpsForPreset("live")}
        durationInFrames={1800}
        defaultProps={{ renderPreset: "live" as StudyRenderPreset }}
        calculateMetadata={({ props }) => {
          const typed = props as StudyJsonEpisodeProps;
          const resolvedFps = getFpsForPreset(typed.renderPreset ?? "live");
          const durSec = Math.max(1, Number(typed.episodeData?.durationSec || 10));
          return {
            fps: resolvedFps,
            durationInFrames: Math.max(1, Math.round(durSec * resolvedFps)),
            width: STUDY_CANVAS_SHORT.width,
            height: STUDY_CANVAS_SHORT.height,
          };
        }}
      />

      {STUDY_EPISODES.map((ep) => (
        <Composition
          key={ep.compositionId}
          id={ep.compositionId}
          component={ep.component}
          width={STUDY_CANVAS.width}
          height={STUDY_CANVAS.height}
          fps={getFpsForPreset(ep.defaultPreset)}
          durationInFrames={Math.max(
            1,
            Math.round(ep.durationSec * getFpsForPreset(ep.defaultPreset))
          )}
          defaultProps={{ renderPreset: ep.defaultPreset as StudyRenderPreset }}
          calculateMetadata={({ props }) => {
            const resolvedFps = getFpsForPreset(
              (props as { renderPreset?: StudyRenderPreset }).renderPreset ??
                ep.defaultPreset
            );
            return {
              fps: resolvedFps,
              durationInFrames: Math.max(1, Math.round(ep.durationSec * resolvedFps)),
              width: STUDY_CANVAS.width,
              height: STUDY_CANVAS.height,
            };
          }}
        />
      ))}
    </>
  );
};
