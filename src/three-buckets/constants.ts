export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3570, // exactly 59.50 seconds
};

export const COLORS = {
  darkVoid: "#080808",
  lightStudio: "#EBEBEB",
  studioContactShadow: "#C8C8C8",
  textCharcoal: "#191919",
  textWhite: "#FFFFFF",
  emeraldCanvas: "#085B3A",
  emeraldShadow: "#053B25",
  mintGreen: "#22A06B",
  crimsonRed: "#D32F2F",
  electricCyan: "#00E5FF",
  cyanAccent: "#38E1E5",
  warmGold: "#FFF0BD",
};

export interface SceneConfig {
  id: number;
  title: string;
  beat: string;
  environment: "dark_void" | "light_studio" | "emerald_canvas";
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
  narration: string;
  transitionOut: {
    type:
      | "diagonal_slice"
      | "black_hole_iris"
      | "diagonal_slice_rev"
      | "whip_pan_right"
      | "floor_dive"
      | "whip_tilt_down"
      | "epiphany_flash"
      | "whip_pan_left"
      | "z_tumble"
      | "resolving_fade";
    durationFrames: number;
  };
}

export const SCENES: SceneConfig[] = [
  {
    id: 1,
    title: "The Contrarian Verdict",
    beat: "The Hook",
    environment: "dark_void",
    startFrame: 0,
    endFrame: 300,
    durationInFrames: 301,
    narration: "The worst thing you can do for your budget is track every single rupee you spend.",
    transitionOut: {
      type: "diagonal_slice",
      durationFrames: 12,
    },
  },
  {
    id: 2,
    title: "The Receipt Treadmill",
    beat: "The Tension (Part I — Exhaustion)",
    environment: "light_studio",
    startFrame: 301,
    endFrame: 614,
    durationInFrames: 314,
    narration: "Logging 300 tiny expenses a month drains your willpower until you quit.",
    transitionOut: {
      type: "black_hole_iris",
      durationFrames: 8,
    },
  },
  {
    id: 3,
    title: "The Commingled Lie",
    beat: "The Tension (Part II — Deception)",
    environment: "dark_void",
    startFrame: 615,
    endFrame: 972,
    durationInFrames: 358,
    narration: "Worse, when rent, groceries, and fun share one bank account, your balance lies to you.",
    transitionOut: {
      type: "diagonal_slice_rev",
      durationFrames: 12,
    },
  },
  {
    id: 4,
    title: "The Quiet Dinner Theft",
    beat: "The Tension (Part III — Concrete Friction)",
    environment: "light_studio",
    startFrame: 973,
    endFrame: 1189,
    durationInFrames: 217,
    narration: "One casual dinner quietly steals from your bills.",
    transitionOut: {
      type: "whip_pan_right",
      durationFrames: 10,
    },
  },
  {
    id: 5,
    title: "The Three-Bucket Pivot",
    beat: "The Pivot",
    environment: "emerald_canvas",
    startFrame: 1190,
    endFrame: 1560,
    durationInFrames: 371,
    narration: "Instead of tracking every purchase, split your paycheck into three simple buckets the moment it arrives.",
    transitionOut: {
      type: "floor_dive",
      durationFrames: 12,
    },
  },
  {
    id: 6,
    title: "The 50 / 30 / 20 Architecture",
    beat: "The Bridge",
    environment: "light_studio",
    startFrame: 1561,
    endFrame: 1892,
    durationInFrames: 332,
    narration: "50% for your needs, 30% for your wants, and 20% for future you.",
    transitionOut: {
      type: "black_hole_iris",
      durationFrames: 8,
    },
  },
  {
    id: 7,
    title: "The 30,000 Foundation",
    beat: "The Climb (Part I — Grounding Needs)",
    environment: "dark_void",
    startFrame: 1893,
    endFrame: 2184,
    durationInFrames: 292,
    narration: "On 60,000 rupees a month, 30,000 covers your rent and food.",
    transitionOut: {
      type: "diagonal_slice",
      durationFrames: 12,
    },
  },
  {
    id: 8,
    title: "The Unlogged Espresso",
    beat: "The Climb (Part II — Guilt-Free Freedom)",
    environment: "light_studio",
    startFrame: 2185,
    endFrame: 2548,
    durationInFrames: 364,
    narration: "18,000 fills your wants bucket to spend completely guilt-free, without logging a single coffee.",
    transitionOut: {
      type: "whip_tilt_down",
      durationFrames: 10,
    },
  },
  {
    id: 9,
    title: "The 12,000 Vault",
    beat: "The Climb (Part III — Future Security)",
    environment: "dark_void",
    startFrame: 2549,
    endFrame: 2725,
    durationInFrames: 177,
    narration: "And 12,000 locks away for your future.",
    transitionOut: {
      type: "epiphany_flash",
      durationFrames: 10,
    },
  },
  {
    id: 10,
    title: "The 50% Warning Gauge",
    beat: "The Revelation",
    environment: "light_studio",
    startFrame: 2726,
    endFrame: 3106,
    durationInFrames: 381,
    narration: "Best of all, if essential bills ever creep past 50%, you spot the warning light before debt can start.",
    transitionOut: {
      type: "whip_pan_left",
      durationFrames: 10,
    },
  },
  {
    id: 11,
    title: "Three Clear Walls",
    beat: "The Climb / Final Command",
    environment: "emerald_canvas",
    startFrame: 3107,
    endFrame: 3386,
    durationInFrames: 280,
    narration: "Stop chasing every receipt. Build three clear walls for your money,",
    transitionOut: {
      type: "z_tumble",
      durationFrames: 14,
    },
  },
  {
    id: 12,
    title: "Let The Buckets Do The Budgeting",
    beat: "The Resolution",
    environment: "dark_void",
    startFrame: 3387,
    endFrame: 3570,
    durationInFrames: 184,
    narration: "and let the buckets do the budgeting.",
    transitionOut: {
      type: "resolving_fade",
      durationFrames: 45,
    },
  },
];
