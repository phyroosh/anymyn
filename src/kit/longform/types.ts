import { SceneMeta } from "../scene/types";

export const LONGFORM_SAFE_ZONE = {
  width: 1920,
  height: 1080,
  fps: 60,
  marginX: 120,
  marginY: 80,
  actionWidth: 1680, // X: 120..1800
  actionHeight: 920, // Y: 80..1000
} as const;

export type LongformWidescreenLayout =
  | "split_hero_left"
  | "split_hero_right"
  | "stacked_cinema"
  | "typo_hero";

export interface LongformSceneMeta extends SceneMeta {
  /** Optional chapter title for YouTube timestamps & scene_timing.json. */
  chapterTitle?: string;
  /** 16:9 widescreen spatial arrangement preserving ANYMYN's visual grammar. */
  widescreenLayout?: LongformWidescreenLayout;
}

export interface LongformVideoConfig {
  width: 1920;
  height: 1080;
  fps: 60;
  totalFrames: number;
  audioSrc?: string;
}
