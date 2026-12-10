import React from "react";
import { PRESET_FPS, StudyRenderPreset } from "../kit/study";
import {
  StudyJsonEpisode,
  StudyJsonEpisodeProps,
} from "./StudyJsonEpisode";
import {
  EP01_DURATION_SEC,
  Ep01Acceleration,
  Ep01AccelerationProps,
} from "./sample-kinematics/Ep01Acceleration";

export { StudyJsonEpisode };
export type { StudyJsonEpisodeProps };

export interface StudyEpisodeEntry {
  episodeId: string;
  courseSlug: string;
  compositionId: string;
  title: string;
  durationSec: number;
  defaultPreset: StudyRenderPreset;
  component: React.FC<Ep01AccelerationProps>;
}

export const STUDY_EPISODES: StudyEpisodeEntry[] = [
  {
    episodeId: "sample-kinematics-ep01",
    courseSlug: "sample-kinematics",
    compositionId: "StudySampleKinematicsEp01",
    title: "Acceleration From Scratch (Toy Car Intuition)",
    durationSec: EP01_DURATION_SEC,
    defaultPreset: "live",
    component: Ep01Acceleration,
  },
];

export const getStudyEpisodeEntry = (
  episodeId: string
): StudyEpisodeEntry | undefined =>
  STUDY_EPISODES.find((ep) => ep.episodeId === episodeId);

export const getFpsForPreset = (preset?: StudyRenderPreset): number =>
  PRESET_FPS[preset ?? "live"];
