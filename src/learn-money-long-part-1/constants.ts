export interface HybridPart1SceneMeta {
  id: number;
  slug: string;
  chapterTitle: string;
  startFrame: number;
  durationFrames: number;
  surface: "void" | "studio" | "emerald";
}

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 60,
  totalFrames: 20160, // 336.00s @ 60 FPS (333.32s Whisper VO + 2.68s clean tail)
  audioSrc: "audio/learn-money-long-part-1/master_audio.mp3",
} as const;

export const SCENES: HybridPart1SceneMeta[] = [
  { id: 1, slug: "s01_glass_box_melting_cash", chapterTitle: "Rule 1: Why Sitting Cash Melts", startFrame: 0, durationFrames: 2658, surface: "void" },
  { id: 2, slug: "s02_sleepy_bank_vs_shield_jar", chapterTitle: "Sleepy Banks vs. Shield Jars", startFrame: 2658, durationFrames: 2868, surface: "studio" },
  { id: 3, slug: "s03_uphill_debt_snowball", chapterTitle: "Rule 2: The Uphill Debt Snowball", startFrame: 5526, durationFrames: 3978, surface: "void" },
  { id: 4, slug: "s04_500_company_snowball", chapterTitle: "Rule 3: The 500-Company Snowball", startFrame: 9504, durationFrames: 5154, surface: "emerald" },
  { id: 5, slug: "s05_three_kitchen_jars", chapterTitle: "Rule 4: The Three Kitchen Jars", startFrame: 14658, durationFrames: 4482, surface: "studio" },
  { id: 6, slug: "s06_pocket_rule_bookend", chapterTitle: "The Pocket Rule", startFrame: 19140, durationFrames: 1020, surface: "void" },
];
