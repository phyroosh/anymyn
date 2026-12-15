export interface HybridPart2SceneMeta {
  id: number;
  slug: string;
  chapterTitle: string;
  startFrame: number;
  durationFrames: number;
  surface: "studio" | "sage" | "cream" | "sky";
}

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 60,
  totalFrames: 20160, // 336.00s @ 60 FPS (328.48s unshifted Whisper VO + 7.52s calm tail)
  audioSrc: "audio/learn-money-long-part-2/master_audio.mp3",
} as const;

export const SCENES: HybridPart2SceneMeta[] = [
  { id: 1, slug: "s01_paycheck_mystery", chapterTitle: "The $1,000 Paycheck Mystery", startFrame: 0, durationFrames: 885, surface: "studio" },
  { id: 2, slug: "s02_four_simple_kitchen_jars", chapterTitle: "Four Simple Kitchen Jars", startFrame: 885, durationFrames: 894, surface: "sage" },
  { id: 3, slug: "s03_bucket1_pizza_tax_jars", chapterTitle: "Bucket 1: The Two Tax Jars", startFrame: 1779, durationFrames: 1151, surface: "cream" },
  { id: 4, slug: "s04_bucket1_fire_truck_and_cold_pizza", chapterTitle: "Where Tax Slices Go & Cold Pizza", startFrame: 2930, durationFrames: 3600, surface: "sky" },
  { id: 5, slug: "s05_bucket2_401k_boss_match", chapterTitle: "Bucket 2: The 401(k) Boss Match", startFrame: 6530, durationFrames: 4324, surface: "sage" },
  { id: 6, slug: "s06_bucket3_acorn_oak_and_hsa", chapterTitle: "Bucket 3: Tax-Proof Lunchboxes", startFrame: 10854, durationFrames: 6057, surface: "cream" },
  { id: 7, slug: "s07_bucket4_payday_map_bookend", chapterTitle: "Bucket 4: Your 4-Step Payday Map", startFrame: 16911, durationFrames: 3249, surface: "studio" },
];
