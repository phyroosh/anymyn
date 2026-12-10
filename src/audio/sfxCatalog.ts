import { staticFile } from "remotion";
import { TransitionType } from "../kit/scene/types";
import { SMART_VOLUMES } from "./volumeConfig";

export type SfxCategory =
  | "transitions"
  | "tactile_clicks"
  | "ui_pops"
  | "data_ticks"
  | "payoff_chimes"
  | "subtle_impacts";

export type SfxRole = "transition" | "accent";

export interface SfxEntry {
  readonly path: `audio/sfx/${string}.wav`;
  readonly category: SfxCategory;
  readonly role: SfxRole;
  readonly durationMs: number;
}

/**
 * Curated studio WAV sound effects in `public/audio/sfx/`.
 * Use with Remotion `<Audio src={getSfxSrc("whoosh")} volume={getSfxDefaultVolume("whoosh")} />`
 * or bake into episode master audio via `scripts/sfx_library.py`.
 */
export const SFX_CATALOG = {
  // c01_transitions
  whoosh: {
    path: "audio/sfx/c01_transitions__01_silk_air_whoosh_fast.wav",
    category: "transitions",
    role: "transition",
    durationMs: 340,
  },
  paperGlide: {
    path: "audio/sfx/c01_transitions__02_warm_paper_glide.wav",
    category: "transitions",
    role: "transition",
    durationMs: 460,
  },
  shimmerSwipe: {
    path: "audio/sfx/c01_transitions__03_frosted_glass_shimmer_swipe.wav",
    category: "transitions",
    role: "transition",
    durationMs: 540,
  },
  whipCut: {
    path: "audio/sfx/c01_transitions__04_clean_whip_cut.wav",
    category: "transitions",
    role: "transition",
    durationMs: 230,
  },

  // c02_tactile_clicks
  keycapThock: {
    path: "audio/sfx/c02_tactile_clicks__01_ceramic_keycap_thock.wav",
    category: "tactile_clicks",
    role: "accent",
    durationMs: 150,
  },
  rotaryDetent: {
    path: "audio/sfx/c02_tactile_clicks__02_braun_rotary_detent.wav",
    category: "tactile_clicks",
    role: "accent",
    durationMs: 110,
  },
  splitFlapClack: {
    path: "audio/sfx/c02_tactile_clicks__03_split_flap_double_clack.wav",
    category: "tactile_clicks",
    role: "accent",
    durationMs: 240,
  },
  shutterSnap: {
    path: "audio/sfx/c02_tactile_clicks__04_camera_shutter_snap.wav",
    category: "tactile_clicks",
    role: "accent",
    durationMs: 180,
  },

  // c03_ui_pops
  woodenPop: {
    path: "audio/sfx/c03_ui_pops__01_soft_wooden_pop.wav",
    category: "ui_pops",
    role: "accent",
    durationMs: 160,
  },
  dropletBlip: {
    path: "audio/sfx/c03_ui_pops__02_water_droplet_blip.wav",
    category: "ui_pops",
    role: "accent",
    durationMs: 190,
  },
  doubleBubble: {
    path: "audio/sfx/c03_ui_pops__03_double_bubble_stagger.wav",
    category: "ui_pops",
    role: "accent",
    durationMs: 280,
  },
  stickerStamp: {
    path: "audio/sfx/c03_ui_pops__04_brutalist_sticker_stamp.wav",
    category: "ui_pops",
    role: "accent",
    durationMs: 230,
  },

  // c04_data_ticks
  odometerRoll: {
    path: "audio/sfx/c04_data_ticks__01_precision_odometer_roll.wav",
    category: "data_ticks",
    role: "accent",
    durationMs: 880,
  },
  chartRiserTicks: {
    path: "audio/sfx/c04_data_ticks__02_velvet_chart_riser_ticks.wav",
    category: "data_ticks",
    role: "accent",
    durationMs: 740,
  },
  codeSpotlightGlide: {
    path: "audio/sfx/c04_data_ticks__03_code_spotlight_glide.wav",
    category: "data_ticks",
    role: "accent",
    durationMs: 400,
  },
  terminalBurstType: {
    path: "audio/sfx/c04_data_ticks__04_terminal_burst_type.wav",
    category: "data_ticks",
    role: "accent",
    durationMs: 680,
  },

  // c05_payoff_chimes
  warmGlassFifth: {
    path: "audio/sfx/c05_payoff_chimes__01_warm_glass_fifth.wav",
    category: "payoff_chimes",
    role: "transition",
    durationMs: 960,
  },
  synthConfirm: {
    path: "audio/sfx/c05_payoff_chimes__02_teenage_eng_synth_confirm.wav",
    category: "payoff_chimes",
    role: "accent",
    durationMs: 680,
  },
  emeraldSpark: {
    path: "audio/sfx/c05_payoff_chimes__03_emerald_success_spark.wav",
    category: "payoff_chimes",
    role: "transition",
    durationMs: 820,
  },
  minimalBellPing: {
    path: "audio/sfx/c05_payoff_chimes__04_minimal_bell_ping.wav",
    category: "payoff_chimes",
    role: "accent",
    durationMs: 1100,
  },

  // c06_subtle_impacts
  keynoteSubHit: {
    path: "audio/sfx/c06_subtle_impacts__01_clean_keynote_sub_hit.wav",
    category: "subtle_impacts",
    role: "transition",
    durationMs: 850,
  },
  analogErrorBuzz: {
    path: "audio/sfx/c06_subtle_impacts__03_soft_analog_error_buzz.wav",
    category: "subtle_impacts",
    role: "accent",
    durationMs: 380,
  },
  editorialChordSwell: {
    path: "audio/sfx/c06_subtle_impacts__04_warm_editorial_chord_swell.wav",
    category: "subtle_impacts",
    role: "transition",
    durationMs: 1500,
  },
} as const satisfies Record<string, SfxEntry>;

export type SfxId = keyof typeof SFX_CATALOG;

export const TRANSITION_SFX_ID: Record<TransitionType, SfxId> = {
  diagonal_slice: "paperGlide",
  black_hole_iris: "keynoteSubHit",
  whip_pan_right: "whipCut",
  whip_pan_left: "whipCut",
  floor_dive: "whoosh",
  epiphany_flash: "shimmerSwipe",
  z_tumble: "whoosh",
  resolving_fade: "editorialChordSwell",
};

export function getSfxSrc(id: SfxId): string {
  return staticFile(SFX_CATALOG[id].path);
}

export function getSfxDefaultVolume(id: SfxId): number {
  return SFX_CATALOG[id].role === "transition"
    ? SMART_VOLUMES.SFX_TRANSITION
    : SMART_VOLUMES.SFX_ACCENT;
}

export function getTransitionSfxId(transitionType: TransitionType): SfxId {
  return TRANSITION_SFX_ID[transitionType];
}
