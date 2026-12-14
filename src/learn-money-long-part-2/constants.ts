export interface EssaySceneDef {
  id: number;
  slug: string;
  chapterTitle?: string;
  startFrame: number;
  durationFrames: number;
}

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 60,
  totalFrames: 21900, // 365.00s
  audioSrc: "audio/learn-money-long-part-2/master_audio.mp3",
} as const;

// Silent visual showcase windows (60 FPS timeline frames)
export const SILENT_SHOWCASE_1 = {
  startFrame: 10172, // 169.53s
  endFrame: 10532, // 175.53s
} as const;

export const SILENT_SHOWCASE_2 = {
  startFrame: 14183, // 236.38s
  endFrame: 14543, // 242.38s
} as const;

export const SCENES: EssaySceneDef[] = [
  {
    id: 0,
    slug: "hook-paycheck-mystery",
    startFrame: 0,
    durationFrames: 1779,
  },
  {
    id: 1,
    slug: "bucket-one-two-tax-jars",
    chapterTitle: "1 Bucket one: the two tax jars",
    startFrame: 1779,
    durationFrames: 4751,
  },
  {
    id: 2,
    slug: "bucket-two-employer-match",
    chapterTitle: "2 Bucket two: the employer match",
    startFrame: 6530,
    durationFrames: 4684,
  },
  {
    id: 3,
    slug: "bucket-three-seed-vs-tree",
    chapterTitle: "3 Bucket three: seed vs. tree",
    startFrame: 11214,
    durationFrames: 4341,
  },
  {
    id: 4,
    slug: "bucket-three-hsa-vault",
    chapterTitle: "4 The three-lock doctor vault",
    startFrame: 15555,
    durationFrames: 2076,
  },
  {
    id: 5,
    slug: "bucket-four-payday-map",
    chapterTitle: "5 The four-step payday map",
    startFrame: 17631,
    durationFrames: 2031,
  },
  {
    id: 6,
    slug: "verdict-bookend-outro",
    chapterTitle: "6 The payday rule and what comes next",
    startFrame: 19662,
    durationFrames: 2238,
  },
];
