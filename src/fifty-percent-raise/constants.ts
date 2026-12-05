export const COLORS = {
  voidBlack: "#080808",
  studioWhite: "#EBEBEB",
  deepCobalt: "#0A2540",
  electricCyan: "#00E5FF",
  wealthGold: "#F5BA42",
  warningCoral: "#E5484D",
  darkSurface: "#141414",
  metalBevel: "#FFD97D",
  metalShadow: "#8A5A0A",
  glassRim: "rgba(255, 255, 255, 0.4)",
  glassFill: "rgba(255, 255, 255, 0.08)",
  cardBorder: "rgba(255, 255, 255, 0.12)",
};

export const TIMING = {
  fps: 60,
  sceneFrames: 87, // 1.45 seconds per scene
  totalScenes: 42,
  totalFrames: 3654, // 60.9 seconds
  width: 1080,
  height: 1920,
};

export type EnvironmentType = "dark-void" | "light-studio" | "jewel-tone";

export type TransitionType =
  | "diagonal-slice"
  | "black-hole-iris"
  | "whip-pan"
  | "floor-dive"
  | "epiphany-flash"
  | "z-tumble"
  | "none";

export interface SceneTypography {
  line1: {
    text: string;
    style: "sans" | "serif" | "gothic" | "brush";
    color?: string;
    size?: number;
    tracking?: string;
  };
  line2?: {
    text: string;
    style: "sans" | "serif" | "gothic" | "brush";
    color?: string;
    size?: number;
    tracking?: string;
  };
  connector?: {
    text: string;
    color?: string;
  };
  highlight?: {
    text: string;
    color: string;
  };
  disclosure?: string;
  mark?: string;
}

export interface SceneData {
  id: number;
  act: number;
  title: string;
  spokenLine: string;
  environment: EnvironmentType;
  transitionEffect: TransitionType;
  transitionAccent?: string;
  typography: SceneTypography;
  propType: string;
}

export const SCENES: SceneData[] = [
  // ACT I — THE FINANCIAL TRAP (00:00–00:05.80)
  {
    id: 1,
    act: 1,
    title: "The Golden Temptation",
    spokenLine: "Getting a twenty thousand",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.wealthGold,
    typography: {
      line1: { text: "₹20,000", style: "sans", color: COLORS.studioWhite, size: 104, tracking: "-0.04em" },
      line2: { text: "THE RAISE", style: "gothic", color: COLORS.wealthGold, size: 76, tracking: "0.22em" },
    },
    propType: "coin-stack-hero",
  },
  {
    id: 2,
    act: 1,
    title: "The Salary Jump",
    spokenLine: "rupee raise might be",
    environment: "light-studio",
    transitionEffect: "black-hole-iris",
    typography: {
      line1: { text: "60K → 80K", style: "sans", color: COLORS.voidBlack, size: 96, tracking: "-0.03em" },
      line2: { text: "might be", style: "brush", color: COLORS.wealthGold, size: 84 },
    },
    propType: "salary-envelopes",
  },
  {
    id: 3,
    act: 1,
    title: "The Expensive Mistake",
    spokenLine: "the most expensive mistake",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "the most", style: "sans", color: COLORS.studioWhite, size: 68 },
      line2: { text: "EXPENSIVE", style: "serif", color: COLORS.wealthGold, size: 110, tracking: "0.06em" },
      highlight: { text: "EXPENSIVE", color: COLORS.warningCoral },
    },
    propType: "glass-cracking-coins",
  },
  {
    id: 4,
    act: 1,
    title: "You Ever Make",
    spokenLine: "you ever make.",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "you ever make.", style: "sans", color: COLORS.studioWhite, size: 76, tracking: "-0.02em" },
      line2: { text: "MISTAKE", style: "gothic", color: COLORS.warningCoral, size: 120, tracking: "0.25em" },
    },
    propType: "oversized-coin-podium",
  },

  // ACT II — LIFESTYLE INFLATION (00:05.80–00:17.40)
  {
    id: 5,
    act: 2,
    title: "The New Salary",
    spokenLine: "When your pay jumps",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "WHEN YOUR PAY JUMPS", style: "sans", color: COLORS.voidBlack, size: 64, tracking: "-0.02em" },
      line2: { text: "60K → 80K", style: "gothic", color: COLORS.wealthGold, size: 110, tracking: "0.15em" },
    },
    propType: "salary-stack-rising",
  },
  {
    id: 6,
    act: 2,
    title: "The Illusion of Richness",
    spokenLine: "from sixty thousand to",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.wealthGold,
    typography: {
      line1: { text: "FROM 60,000", style: "sans", color: COLORS.studioWhite, size: 84, tracking: "-0.03em" },
      line2: { text: "TO...", style: "serif", color: COLORS.wealthGold, size: 96 },
    },
    propType: "silhouette-desk",
  },
  {
    id: 7,
    act: 2,
    title: "The Nicer Dinner",
    spokenLine: "eighty thousand rupees, you",
    environment: "light-studio",
    transitionEffect: "whip-pan",
    typography: {
      line1: { text: "NICER DINNERS", style: "sans", color: COLORS.voidBlack, size: 92, tracking: "-0.03em" },
      line2: { text: "and", style: "brush", color: COLORS.wealthGold, size: 80 },
    },
    propType: "dinner-plate",
  },
  {
    id: 8,
    act: 2,
    title: "You Don't Feel Richer",
    spokenLine: "don't feel richer.",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "DON'T FEEL", style: "sans", color: COLORS.studioWhite, size: 84 },
      line2: { text: "RICHER", style: "serif", color: COLORS.warningCoral, size: 120, tracking: "0.08em" },
    },
    propType: "empty-wallet-receipts",
  },
  {
    id: 9,
    act: 2,
    title: "The Apartment Expands",
    spokenLine: "Nicer dinners and a",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "A BIGGER", style: "sans", color: COLORS.studioWhite, size: 76 },
      line2: { text: "APARTMENT", style: "gothic", color: COLORS.wealthGold, size: 128, tracking: "0.24em" },
    },
    propType: "expanding-apartment",
  },
  {
    id: 10,
    act: 2,
    title: "The Lifestyle Upgrade",
    spokenLine: "bigger apartment silently expand",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "SILENTLY", style: "sans", color: COLORS.voidBlack, size: 78 },
      line2: { text: "EXPAND", style: "serif", color: COLORS.warningCoral, size: 112, tracking: "0.06em" },
    },
    propType: "table-items-growing",
  },
  {
    id: 11,
    act: 2,
    title: "Every Single New Rupee",
    spokenLine: "until every single new",
    environment: "dark-void",
    transitionEffect: "black-hole-iris",
    typography: {
      line1: { text: "EVERY SINGLE", style: "sans", color: COLORS.studioWhite, size: 80 },
      line2: { text: "NEW", style: "serif", color: COLORS.wealthGold, size: 112, tracking: "0.08em" },
    },
    propType: "rolling-coin-macro",
  },
  {
    id: 12,
    act: 2,
    title: "The Money Disappears",
    spokenLine: "rupee is gone.",
    environment: "light-studio",
    transitionEffect: "black-hole-iris",
    typography: {
      line1: { text: "RUPEE", style: "sans", color: COLORS.voidBlack, size: 88 },
      line2: { text: "GONE.", style: "serif", color: COLORS.warningCoral, size: 120, tracking: "0.06em" },
    },
    propType: "coin-off-table",
  },

  // ACT III — THE EMERGENCY BUFFER PROBLEM (00:17.40–00:29.00)
  {
    id: 13,
    act: 3,
    title: "The Emergency Buffer",
    spokenLine: "Worse, your ninety thousand",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "₹90,000", style: "sans", color: COLORS.studioWhite, size: 106, tracking: "-0.04em" },
      line2: { text: "EMERGENCY", style: "gothic", color: COLORS.warningCoral, size: 90, tracking: "0.22em" },
    },
    propType: "emergency-buffer-jar",
  },
  {
    id: 14,
    act: 3,
    title: "The Financial Safety Net",
    spokenLine: "rupee emergency buffer from",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "EMERGENCY BUFFER", style: "gothic", color: COLORS.studioWhite, size: 82, tracking: "0.18em" },
      line2: { text: "₹90,000", style: "sans", color: COLORS.wealthGold, size: 96 },
    },
    propType: "safety-net-shield",
  },
  {
    id: 15,
    act: 3,
    title: "The Part Three Callback",
    spokenLine: "Part Three now",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "PART THREE", style: "gothic", color: COLORS.voidBlack, size: 100, tracking: "0.22em" },
      line2: { text: "now", style: "brush", color: COLORS.wealthGold, size: 80 },
    },
    propType: "financial-journal",
  },
  {
    id: 16,
    act: 3,
    title: "Barely Two Months",
    spokenLine: "covers barely two months",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.warningCoral,
    typography: {
      line1: { text: "BARELY", style: "sans", color: COLORS.studioWhite, size: 80 },
      line2: { text: "TWO MONTHS", style: "gothic", color: COLORS.warningCoral, size: 108, tracking: "0.20em" },
    },
    propType: "towering-bills",
  },
  {
    id: 17,
    act: 3,
    title: "Higher Bills",
    spokenLine: "of higher bills.",
    environment: "light-studio",
    transitionEffect: "z-tumble",
    typography: {
      line1: { text: "HIGHER BILLS", style: "sans", color: COLORS.voidBlack, size: 84 },
      line2: { text: "TWO MONTHS", style: "gothic", color: COLORS.warningCoral, size: 76, tracking: "0.15em" },
      highlight: { text: "HIGHER BILLS", color: COLORS.warningCoral },
    },
    propType: "calendar-bills",
  },
  {
    id: 18,
    act: 3,
    title: "More Money",
    spokenLine: "You make more money,",
    environment: "dark-void",
    transitionEffect: "whip-pan",
    typography: {
      line1: { text: "YOU MAKE MORE", style: "sans", color: COLORS.studioWhite, size: 76 },
      line2: { text: "MONEY", style: "serif", color: COLORS.wealthGold, size: 120, tracking: "0.08em" },
    },
    propType: "growing-income-stack",
  },
  {
    id: 19,
    act: 3,
    title: "But Less Security",
    spokenLine: "but you are actually",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "MORE MONEY", style: "gothic", color: COLORS.wealthGold, size: 82, tracking: "0.15em" },
      line2: { text: "LESS SECURITY", style: "gothic", color: COLORS.warningCoral, size: 82, tracking: "0.15em" },
    },
    propType: "tipping-balance-scale",
  },
  {
    id: 20,
    act: 3,
    title: "Actually Less Safe",
    spokenLine: "less safe.",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "LESS", style: "sans", color: COLORS.voidBlack, size: 92 },
      line2: { text: "SAFE", style: "serif", color: COLORS.warningCoral, size: 136, tracking: "0.08em" },
    },
    propType: "cracking-protective-dome",
  },

  // ACT IV — THE 50% RAISE RULE (00:29.00–00:40.60)
  {
    id: 21,
    act: 4,
    title: "Stop the Leak",
    spokenLine: "To stop the leak,",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.wealthGold,
    typography: {
      line1: { text: "STOP THE", style: "sans", color: COLORS.studioWhite, size: 80 },
      line2: { text: "LEAK", style: "serif", color: COLORS.warningCoral, size: 132, tracking: "0.06em" },
    },
    propType: "leaking-pipe",
  },
  {
    id: 22,
    act: 4,
    title: "The Solution",
    spokenLine: "apply the fifty",
    environment: "light-studio",
    transitionEffect: "whip-pan",
    typography: {
      line1: { text: "APPLY THE", style: "sans", color: COLORS.voidBlack, size: 76 },
      line2: { text: "FIFTY", style: "serif", color: COLORS.wealthGold, size: 120, tracking: "0.08em" },
    },
    propType: "wrench-closing-valve",
  },
  {
    id: 23,
    act: 4,
    title: "Fifty Percent",
    spokenLine: "percent raise rule.",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "50%", style: "sans", color: COLORS.studioWhite, size: 140, tracking: "-0.04em" },
      line2: { text: "RAISE RULE", style: "gothic", color: COLORS.wealthGold, size: 84, tracking: "0.24em" },
    },
    propType: "precision-coin-divider",
  },
  {
    id: 24,
    act: 4,
    title: "The Fifty-Fifty Principle",
    spokenLine: "The day your hike",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "50 / 50", style: "sans", color: COLORS.studioWhite, size: 110, tracking: "-0.03em" },
      line2: { text: "THE RULE", style: "gothic", color: COLORS.wealthGold, size: 90, tracking: "0.22em" },
    },
    propType: "dual-channel-splitter",
  },
  {
    id: 25,
    act: 4,
    title: "Payday Arrives",
    spokenLine: "arrives, send exactly half",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "THE DAY YOUR HIKE ARRIVES", style: "sans", color: COLORS.voidBlack, size: 54, tracking: "-0.02em" },
      line2: { text: "PAYDAY", style: "gothic", color: COLORS.wealthGold, size: 116, tracking: "0.20em" },
    },
    propType: "payday-calendar-envelope",
  },
  {
    id: 26,
    act: 4,
    title: "Divide It Immediately",
    spokenLine: "into Future You,",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.electricCyan,
    typography: {
      line1: { text: "SEND EXACTLY HALF", style: "sans", color: COLORS.studioWhite, size: 68 },
      line2: { text: "into", style: "brush", color: COLORS.wealthGold, size: 84 },
    },
    propType: "hand-splitting-coins",
  },
  {
    id: 27,
    act: 4,
    title: "Future You",
    spokenLine: "and use the other",
    environment: "light-studio",
    transitionEffect: "black-hole-iris",
    typography: {
      line1: { text: "FUTURE YOU", style: "gothic", color: COLORS.voidBlack, size: 104, tracking: "0.18em" },
      line2: { text: "and", style: "brush", color: COLORS.wealthGold, size: 76 },
    },
    propType: "dual-labelled-jars",
  },
  {
    id: 28,
    act: 4,
    title: "Upgrade Your Lifestyle",
    spokenLine: "half to upgrade your lifestyle.",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "UPGRADE YOUR", style: "sans", color: COLORS.studioWhite, size: 76 },
      line2: { text: "LIFESTYLE", style: "serif", color: COLORS.wealthGold, size: 108, tracking: "0.06em" },
    },
    propType: "lifestyle-still-life",
  },

  // ACT V — PRESENT ENJOYMENT, FUTURE SECURITY (00:40.60–00:52.20)
  {
    id: 29,
    act: 5,
    title: "Ten Thousand for Today",
    spokenLine: "Ten thousand rupees",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "₹10,000", style: "sans", color: COLORS.wealthGold, size: 112, tracking: "-0.03em" },
      line2: { text: "FOR TODAY", style: "gothic", color: COLORS.studioWhite, size: 82, tracking: "0.22em" },
    },
    propType: "ten-k-gold-pedestal",
  },
  {
    id: 30,
    act: 5,
    title: "Everyday Fun",
    spokenLine: "boosts your everyday",
    environment: "light-studio",
    transitionEffect: "whip-pan",
    typography: {
      line1: { text: "EVERYDAY", style: "sans", color: COLORS.voidBlack, size: 84 },
      line2: { text: "FUN", style: "serif", color: COLORS.wealthGold, size: 120, tracking: "0.08em" },
    },
    propType: "coffee-dessert-ticket",
  },
  {
    id: 31,
    act: 5,
    title: "Completely Guilt-Free",
    spokenLine: "fun completely guilt-free.",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.wealthGold,
    typography: {
      line1: { text: "COMPLETELY", style: "sans", color: COLORS.studioWhite, size: 76 },
      line2: { text: "GUILT-FREE", style: "serif", color: COLORS.wealthGold, size: 104, tracking: "0.06em" },
    },
    propType: "guilt-free-stamp",
  },
  {
    id: 32,
    act: 5,
    title: "The Other Ten Thousand",
    spokenLine: "The other ten thousand",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "THE OTHER", style: "sans", color: COLORS.voidBlack, size: 76 },
      line2: { text: "₹10,000", style: "gothic", color: COLORS.wealthGold, size: 118, tracking: "0.18em" },
    },
    propType: "measured-equal-stacks",
  },
  {
    id: 33,
    act: 5,
    title: "Your Savings Increase",
    spokenLine: "pushes your savings to",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "YOUR SAVINGS", style: "sans", color: COLORS.studioWhite, size: 78 },
      line2: { text: "GO UP", style: "serif", color: COLORS.wealthGold, size: 116, tracking: "0.06em" },
    },
    propType: "savings-ledger-entry",
  },
  {
    id: 34,
    act: 5,
    title: "Twenty-Two Thousand Monthly",
    spokenLine: "twenty-two thousand a month,",
    environment: "jewel-tone",
    transitionEffect: "epiphany-flash",
    typography: {
      line1: { text: "₹22,000", style: "sans", color: COLORS.wealthGold, size: 108, tracking: "-0.03em" },
      line2: { text: "/ MONTH", style: "gothic", color: COLORS.studioWhite, size: 84, tracking: "0.24em" },
    },
    propType: "monthly-savings-jump",
  },
  {
    id: 35,
    act: 5,
    title: "Building Wealth",
    spokenLine: "building an extra eight",
    environment: "light-studio",
    transitionEffect: "floor-dive",
    typography: {
      line1: { text: "BUILDING AN EXTRA", style: "sans", color: COLORS.voidBlack, size: 68 },
      line2: { text: "EIGHT", style: "serif", color: COLORS.wealthGold, size: 120, tracking: "0.08em" },
    },
    propType: "five-calendar-blocks",
  },
  {
    id: 36,
    act: 5,
    title: "Eight Lakh Rupees",
    spokenLine: "lakh rupees in five years.",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.electricCyan,
    typography: {
      line1: { text: "₹8 LAKH", style: "serif", color: COLORS.wealthGold, size: 130, tracking: "0.06em" },
      line2: { text: "IN FIVE YEARS", style: "gothic", color: COLORS.studioWhite, size: 88, tracking: "0.22em" },
      disclosure: "*Illustrative projection at ~11% annualized return; not guaranteed.",
    },
    propType: "wealth-cylinder-scale",
  },

  // ACT VI — THE FINAL PRINCIPLE (00:52.20–01:00.90)
  {
    id: 37,
    act: 6,
    title: "Expenses Versus Income",
    spokenLine: "Never let your expenses",
    environment: "light-studio",
    transitionEffect: "whip-pan",
    typography: {
      line1: { text: "NEVER LET YOUR", style: "sans", color: COLORS.voidBlack, size: 70 },
      line2: { text: "EXPENSES", style: "gothic", color: COLORS.warningCoral, size: 116, tracking: "0.20em" },
    },
    propType: "racing-cars-top",
  },
  {
    id: 38,
    act: 6,
    title: "The Race",
    spokenLine: "race your income.",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.deepCobalt,
    typography: {
      line1: { text: "RACE YOUR", style: "sans", color: COLORS.studioWhite, size: 84 },
      line2: { text: "INCOME", style: "serif", color: COLORS.electricCyan, size: 124, tracking: "0.08em" },
    },
    propType: "racing-cars-side",
  },
  {
    id: 39,
    act: 6,
    title: "Split Every Raise",
    spokenLine: "Split every raise",
    environment: "jewel-tone",
    transitionEffect: "z-tumble",
    typography: {
      line1: { text: "SPLIT EVERY", style: "sans", color: COLORS.studioWhite, size: 78 },
      line2: { text: "RAISE", style: "gothic", color: COLORS.wealthGold, size: 128, tracking: "0.24em" },
    },
    propType: "coin-splitter-return",
  },
  {
    id: 40,
    act: 6,
    title: "In Half",
    spokenLine: "in half, and",
    environment: "dark-void",
    transitionEffect: "diagonal-slice",
    transitionAccent: COLORS.wealthGold,
    typography: {
      line1: { text: "IN HALF", style: "sans", color: COLORS.studioWhite, size: 110, tracking: "-0.03em" },
      line2: { text: "and", style: "brush", color: COLORS.wealthGold, size: 88 },
    },
    propType: "balanced-jars-overhead",
  },
  {
    id: 41,
    act: 6,
    title: "Your Future",
    spokenLine: "let your future",
    environment: "light-studio",
    transitionEffect: "z-tumble",
    typography: {
      line1: { text: "LET YOUR", style: "sans", color: COLORS.voidBlack, size: 84 },
      line2: { text: "FUTURE", style: "serif", color: COLORS.wealthGold, size: 124, tracking: "0.08em" },
    },
    propType: "plant-growth-pot",
  },
  {
    id: 42,
    act: 6,
    title: "Grow With You",
    spokenLine: "grow with you.",
    environment: "dark-void",
    transitionEffect: "none",
    typography: {
      line1: { text: "GROW", style: "serif", color: COLORS.wealthGold, size: 130, tracking: "0.06em" },
      line2: { text: "WITH YOU", style: "gothic", color: COLORS.studioWhite, size: 92, tracking: "0.24em" },
      mark: "50 / 50",
    },
    propType: "final-resolution-tableau",
  },
];
