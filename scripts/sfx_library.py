"""
sfx_library.py — Curated Studio SFX Catalog, Resampler & Stem Placement Helper
==============================================================================
Loads, resamples (48 kHz -> target sample rate), stereo-pans, and places the
curated studio WAV sound effects in `public/audio/sfx/` onto stereo SFX stems
for `scripts/audio_mixer.py` (`smart_mix_stems`).

Categories in `public/audio/sfx/`:
  - c01_transitions:   whooshes, paper glides, glass swipes, whip cuts
  - c02_tactile_clicks: keycap thocks, rotary detents, split-flap clacks, shutters
  - c03_ui_pops:       wooden pops, droplet blips, bubble staggers, sticker stamps
  - c04_data_ticks:    odometer rolls, chart risers, code glides, terminal typing
  - c05_payoff_chimes: warm glass fifths, synth confirms, success sparks, bell pings
  - c06_subtle_impacts: keynote sub hits, analog error buzzes, editorial chord swells
"""

from __future__ import annotations

from functools import lru_cache
from math import gcd
from pathlib import Path
from typing import Optional

import numpy as np
import scipy.signal
import soundfile as sf

SFX_DIR = Path(__file__).resolve().parent.parent / "public" / "audio" / "sfx"

# Canonical metadata for every file in public/audio/sfx/
SFX_CATALOG: dict[str, dict] = {
    "c01_transitions__01_silk_air_whoosh_fast": {
        "filename": "c01_transitions__01_silk_air_whoosh_fast.wav",
        "category": "transitions",
        "role": "transition",
        "duration_s": 0.34,
        "recommended_gain": 0.85,
        "description": "Fast airy silk whoosh for scene wipes and whip transitions.",
    },
    "c01_transitions__02_warm_paper_glide": {
        "filename": "c01_transitions__02_warm_paper_glide.wav",
        "category": "transitions",
        "role": "transition",
        "duration_s": 0.46,
        "recommended_gain": 0.85,
        "description": "Soft tactile paper slide for document, card, or editorial reveals.",
    },
    "c01_transitions__03_frosted_glass_shimmer_swipe": {
        "filename": "c01_transitions__03_frosted_glass_shimmer_swipe.wav",
        "category": "transitions",
        "role": "transition",
        "duration_s": 0.54,
        "recommended_gain": 0.80,
        "description": "Bright glass shimmer swipe for epiphany flashes and clean sweeps.",
    },
    "c01_transitions__04_clean_whip_cut": {
        "filename": "c01_transitions__04_clean_whip_cut.wav",
        "category": "transitions",
        "role": "transition",
        "duration_s": 0.23,
        "recommended_gain": 0.90,
        "description": "Tight snappy whip cut for fast narrative pivots ('but', 'however').",
    },
    "c02_tactile_clicks__01_ceramic_keycap_thock": {
        "filename": "c02_tactile_clicks__01_ceramic_keycap_thock.wav",
        "category": "tactile_clicks",
        "role": "accent",
        "duration_s": 0.15,
        "recommended_gain": 0.55,
        "description": "Warm ceramic mechanical keycap thock for word snaps and badges.",
    },
    "c02_tactile_clicks__02_braun_rotary_detent": {
        "filename": "c02_tactile_clicks__02_braun_rotary_detent.wav",
        "category": "tactile_clicks",
        "role": "accent",
        "duration_s": 0.11,
        "recommended_gain": 0.50,
        "description": "Crisp analog dial click for stepped counters, toggles, or numbers.",
    },
    "c02_tactile_clicks__03_split_flap_double_clack": {
        "filename": "c02_tactile_clicks__03_split_flap_double_clack.wav",
        "category": "tactile_clicks",
        "role": "accent",
        "duration_s": 0.24,
        "recommended_gain": 0.55,
        "description": "Double split-flap mechanical clack for price/number flips.",
    },
    "c02_tactile_clicks__04_camera_shutter_snap": {
        "filename": "c02_tactile_clicks__04_camera_shutter_snap.wav",
        "category": "tactile_clicks",
        "role": "accent",
        "duration_s": 0.18,
        "recommended_gain": 0.55,
        "description": "Sharp camera shutter snap for photo card locks and cutouts.",
    },
    "c03_ui_pops__01_soft_wooden_pop": {
        "filename": "c03_ui_pops__01_soft_wooden_pop.wav",
        "category": "ui_pops",
        "role": "accent",
        "duration_s": 0.16,
        "recommended_gain": 0.55,
        "description": "Friendly wooden pop for ELI10 props, coins, and pill badges.",
    },
    "c03_ui_pops__02_water_droplet_blip": {
        "filename": "c03_ui_pops__02_water_droplet_blip.wav",
        "category": "ui_pops",
        "role": "accent",
        "duration_s": 0.19,
        "recommended_gain": 0.50,
        "description": "Playful liquid blip for small callouts, sparks, and curiosity beats.",
    },
    "c03_ui_pops__03_double_bubble_stagger": {
        "filename": "c03_ui_pops__03_double_bubble_stagger.wav",
        "category": "ui_pops",
        "role": "accent",
        "duration_s": 0.28,
        "recommended_gain": 0.55,
        "description": "Two-beat staggered bubble pop for paired comparisons or lists.",
    },
    "c03_ui_pops__04_brutalist_sticker_stamp": {
        "filename": "c03_ui_pops__04_brutalist_sticker_stamp.wav",
        "category": "ui_pops",
        "role": "accent",
        "duration_s": 0.23,
        "recommended_gain": 0.65,
        "description": "Punchy sticker stamp thwack for slam words and highlight stamps.",
    },
    "c04_data_ticks__01_precision_odometer_roll": {
        "filename": "c04_data_ticks__01_precision_odometer_roll.wav",
        "category": "data_ticks",
        "role": "accent",
        "duration_s": 0.88,
        "recommended_gain": 0.50,
        "description": "Rolling precision odometer ticks for counting-up money or timers.",
    },
    "c04_data_ticks__02_velvet_chart_riser_ticks": {
        "filename": "c04_data_ticks__02_velvet_chart_riser_ticks.wav",
        "category": "data_ticks",
        "role": "accent",
        "duration_s": 0.74,
        "recommended_gain": 0.50,
        "description": "Ascending soft ticks for rising bars, compound curves, or ladders.",
    },
    "c04_data_ticks__03_code_spotlight_glide": {
        "filename": "c04_data_ticks__03_code_spotlight_glide.wav",
        "category": "data_ticks",
        "role": "accent",
        "duration_s": 0.40,
        "recommended_gain": 0.50,
        "description": "Smooth focus glide for highlight sweeps and callout spotlights.",
    },
    "c04_data_ticks__04_terminal_burst_type": {
        "filename": "c04_data_ticks__04_terminal_burst_type.wav",
        "category": "data_ticks",
        "role": "accent",
        "duration_s": 0.68,
        "recommended_gain": 0.45,
        "description": "Rapid mechanical typing burst for type_strike words and tech scenes.",
    },
    "c05_payoff_chimes__01_warm_glass_fifth": {
        "filename": "c05_payoff_chimes__01_warm_glass_fifth.wav",
        "category": "payoff_chimes",
        "role": "transition",
        "duration_s": 0.96,
        "recommended_gain": 0.65,
        "description": "Warm harmonic fifth chime for aha moments and gentle conclusions.",
    },
    "c05_payoff_chimes__02_teenage_eng_synth_confirm": {
        "filename": "c05_payoff_chimes__02_teenage_eng_synth_confirm.wav",
        "category": "payoff_chimes",
        "role": "accent",
        "duration_s": 0.68,
        "recommended_gain": 0.60,
        "description": "Clean synth confirmation chime for verified takeaways and wins.",
    },
    "c05_payoff_chimes__03_emerald_success_spark": {
        "filename": "c05_payoff_chimes__03_emerald_success_spark.wav",
        "category": "payoff_chimes",
        "role": "transition",
        "duration_s": 0.82,
        "recommended_gain": 0.65,
        "description": "Bright upward sparkle for payoff reveals and positive outcomes.",
    },
    "c05_payoff_chimes__04_minimal_bell_ping": {
        "filename": "c05_payoff_chimes__04_minimal_bell_ping.wav",
        "category": "payoff_chimes",
        "role": "accent",
        "duration_s": 1.10,
        "recommended_gain": 0.55,
        "description": "Single minimal bell ping for crisp emphasis or final reflection.",
    },
    "c06_subtle_impacts__01_clean_keynote_sub_hit": {
        "filename": "c06_subtle_impacts__01_clean_keynote_sub_hit.wav",
        "category": "subtle_impacts",
        "role": "transition",
        "duration_s": 0.85,
        "recommended_gain": 0.85,
        "description": "Controlled sub-bass keynote impact for hooks, drops, and heavy pivots.",
    },
    "c06_subtle_impacts__03_soft_analog_error_buzz": {
        "filename": "c06_subtle_impacts__03_soft_analog_error_buzz.wav",
        "category": "subtle_impacts",
        "role": "accent",
        "duration_s": 0.38,
        "recommended_gain": 0.55,
        "description": "Warm analog error buzz for myth-busting, traps, or wrong turns.",
    },
    "c06_subtle_impacts__04_warm_editorial_chord_swell": {
        "filename": "c06_subtle_impacts__04_warm_editorial_chord_swell.wav",
        "category": "subtle_impacts",
        "role": "transition",
        "duration_s": 1.50,
        "recommended_gain": 0.65,
        "description": "Lush editorial chord swell for scene bridges and closing resolutions.",
    },
}

# Friendly short aliases for concise audio scripts
SFX_ALIASES: dict[str, str] = {
    # c01_transitions
    "whoosh": "c01_transitions__01_silk_air_whoosh_fast",
    "silk_whoosh": "c01_transitions__01_silk_air_whoosh_fast",
    "air_whoosh": "c01_transitions__01_silk_air_whoosh_fast",
    "paper": "c01_transitions__02_warm_paper_glide",
    "paper_glide": "c01_transitions__02_warm_paper_glide",
    "glide": "c01_transitions__02_warm_paper_glide",
    "shimmer_swipe": "c01_transitions__03_frosted_glass_shimmer_swipe",
    "glass_swipe": "c01_transitions__03_frosted_glass_shimmer_swipe",
    "shimmer": "c01_transitions__03_frosted_glass_shimmer_swipe",
    "whip": "c01_transitions__04_clean_whip_cut",
    "whip_cut": "c01_transitions__04_clean_whip_cut",
    # c02_tactile_clicks
    "thock": "c02_tactile_clicks__01_ceramic_keycap_thock",
    "keycap": "c02_tactile_clicks__01_ceramic_keycap_thock",
    "click": "c02_tactile_clicks__01_ceramic_keycap_thock",
    "rotary": "c02_tactile_clicks__02_braun_rotary_detent",
    "detent": "c02_tactile_clicks__02_braun_rotary_detent",
    "tick": "c02_tactile_clicks__02_braun_rotary_detent",
    "clack": "c02_tactile_clicks__03_split_flap_double_clack",
    "split_flap": "c02_tactile_clicks__03_split_flap_double_clack",
    "shutter": "c02_tactile_clicks__04_camera_shutter_snap",
    "snap": "c02_tactile_clicks__04_camera_shutter_snap",
    # c03_ui_pops
    "pop": "c03_ui_pops__01_soft_wooden_pop",
    "wood_pop": "c03_ui_pops__01_soft_wooden_pop",
    "blip": "c03_ui_pops__02_water_droplet_blip",
    "droplet": "c03_ui_pops__02_water_droplet_blip",
    "bubble": "c03_ui_pops__03_double_bubble_stagger",
    "double_bubble": "c03_ui_pops__03_double_bubble_stagger",
    "stamp": "c03_ui_pops__04_brutalist_sticker_stamp",
    "sticker_stamp": "c03_ui_pops__04_brutalist_sticker_stamp",
    # c04_data_ticks
    "odometer": "c04_data_ticks__01_precision_odometer_roll",
    "counter": "c04_data_ticks__01_precision_odometer_roll",
    "riser_ticks": "c04_data_ticks__02_velvet_chart_riser_ticks",
    "chart_ticks": "c04_data_ticks__02_velvet_chart_riser_ticks",
    "spotlight": "c04_data_ticks__03_code_spotlight_glide",
    "terminal": "c04_data_ticks__04_terminal_burst_type",
    "typing": "c04_data_ticks__04_terminal_burst_type",
    # c05_payoff_chimes
    "warm_chime": "c05_payoff_chimes__01_warm_glass_fifth",
    "chime": "c05_payoff_chimes__01_warm_glass_fifth",
    "confirm": "c05_payoff_chimes__02_teenage_eng_synth_confirm",
    "synth_confirm": "c05_payoff_chimes__02_teenage_eng_synth_confirm",
    "spark": "c05_payoff_chimes__03_emerald_success_spark",
    "emerald_spark": "c05_payoff_chimes__03_emerald_success_spark",
    "success": "c05_payoff_chimes__03_emerald_success_spark",
    "bell": "c05_payoff_chimes__04_minimal_bell_ping",
    "ping": "c05_payoff_chimes__04_minimal_bell_ping",
    # c06_subtle_impacts
    "sub_hit": "c06_subtle_impacts__01_clean_keynote_sub_hit",
    "thud": "c06_subtle_impacts__01_clean_keynote_sub_hit",
    "impact": "c06_subtle_impacts__01_clean_keynote_sub_hit",
    "error": "c06_subtle_impacts__03_soft_analog_error_buzz",
    "error_buzz": "c06_subtle_impacts__03_soft_analog_error_buzz",
    "buzz": "c06_subtle_impacts__03_soft_analog_error_buzz",
    "chord_swell": "c06_subtle_impacts__04_warm_editorial_chord_swell",
    "swell": "c06_subtle_impacts__04_warm_editorial_chord_swell",
}

# Maps `src/kit/scene/types.ts` TransitionType -> curated SFX key
TRANSITION_SFX_MAP: dict[str, str] = {
    "diagonal_slice": "c01_transitions__02_warm_paper_glide",
    "black_hole_iris": "c06_subtle_impacts__01_clean_keynote_sub_hit",
    "whip_pan_right": "c01_transitions__04_clean_whip_cut",
    "whip_pan_left": "c01_transitions__04_clean_whip_cut",
    "floor_dive": "c01_transitions__01_silk_air_whoosh_fast",
    "epiphany_flash": "c01_transitions__03_frosted_glass_shimmer_swipe",
    "z_tumble": "c01_transitions__01_silk_air_whoosh_fast",
    "resolving_fade": "c06_subtle_impacts__04_warm_editorial_chord_swell",
}


def resolve_sfx(name_or_alias: str) -> tuple[str, Path]:
    """Resolve an alias, canonical ID, or filename into `(canonical_id, Path)`."""
    raw = name_or_alias.strip()
    stem = raw[:-4] if raw.lower().endswith(".wav") else raw

    if stem in SFX_CATALOG:
        path = SFX_DIR / SFX_CATALOG[stem]["filename"]
    elif stem in SFX_ALIASES:
        stem = SFX_ALIASES[stem]
        path = SFX_DIR / SFX_CATALOG[stem]["filename"]
    else:
        matches = [k for k in SFX_CATALOG if stem.lower() in k.lower()]
        if len(matches) == 1:
            stem = matches[0]
            path = SFX_DIR / SFX_CATALOG[stem]["filename"]
        else:
            available = ", ".join(sorted(SFX_ALIASES.keys()))
            raise KeyError(
                f"Unknown SFX '{name_or_alias}'. Available aliases: {available}"
            )

    if not path.is_file():
        raise FileNotFoundError(f"SFX file missing on disk: {path}")
    return stem, path


def _apply_edge_fades(arr: np.ndarray, fade_samples: int) -> np.ndarray:
    if fade_samples <= 0 or len(arr) < fade_samples * 2:
        return arr
    out = arr.copy()
    t = np.linspace(0.0, np.pi, fade_samples, dtype=np.float32)
    out[:fade_samples] *= 0.5 * (1.0 - np.cos(t))
    out[-fade_samples:] *= 0.5 * (1.0 + np.cos(t))
    return out


@lru_cache(maxsize=64)
def _load_resampled_stereo(canonical_id: str, target_sr: int) -> tuple[np.ndarray, np.ndarray]:
    _, path = resolve_sfx(canonical_id)
    data, src_sr = sf.read(str(path), dtype="float32")
    if data.ndim == 1:
        left = data
        right = data.copy()
    else:
        left = data[:, 0]
        right = data[:, 1] if data.shape[1] > 1 else data[:, 0].copy()

    if src_sr != target_sr:
        g = gcd(target_sr, src_sr)
        up, down = target_sr // g, src_sr // g
        left = scipy.signal.resample_poly(left, up, down).astype(np.float32)
        right = scipy.signal.resample_poly(right, up, down).astype(np.float32)
    else:
        left = left.astype(np.float32)
        right = right.astype(np.float32)

    return left, right


def load_sfx(
    name_or_alias: str,
    target_sr: int = 44100,
    pan: float = 0.0,
    max_dur: Optional[float] = None,
    fade_ms: float = 3.0,
) -> tuple[np.ndarray, np.ndarray]:
    """
    Load a curated SFX from `public/audio/sfx/`, resampled to `target_sr`.
    `pan` in [-1.0, 1.0] shifts stereo balance (0.0 preserves original stereo image).
    """
    canonical_id, _ = resolve_sfx(name_or_alias)
    left, right = _load_resampled_stereo(canonical_id, target_sr)
    left = left.copy()
    right = right.copy()

    if max_dur is not None and max_dur > 0:
        max_len = int(max_dur * target_sr)
        if max_len < len(left):
            left = left[:max_len]
            right = right[:max_len]

    fade_samples = int((fade_ms / 1000.0) * target_sr)
    left = _apply_edge_fades(left, fade_samples)
    right = _apply_edge_fades(right, fade_samples)

    pan_clamped = float(np.clip(pan, -1.0, 1.0))
    if abs(pan_clamped) > 1e-4:
        # Equal-power stereo balance weighting preserving overall energy
        l_gain = float(np.sqrt(2.0) * np.cos((pan_clamped + 1.0) * np.pi / 4.0))
        r_gain = float(np.sqrt(2.0) * np.sin((pan_clamped + 1.0) * np.pi / 4.0))
        left *= l_gain
        right *= r_gain

    return left, right


def place_sfx(
    sfx_left: np.ndarray,
    sfx_right: np.ndarray,
    name_or_alias: str,
    t_sec: float,
    gain: Optional[float] = None,
    sr: int = 44100,
    pan: float = 0.0,
    max_dur: Optional[float] = None,
) -> int:
    """
    Mix a curated SFX into pre-allocated `sfx_left` / `sfx_right` stems at `t_sec`.
    If `gain` is None, uses the catalog's `recommended_gain`.
    Returns the number of samples written.
    """
    canonical_id, _ = resolve_sfx(name_or_alias)
    effective_gain = (
        float(gain)
        if gain is not None
        else float(SFX_CATALOG[canonical_id]["recommended_gain"])
    )

    sig_l, sig_r = load_sfx(canonical_id, target_sr=sr, pan=pan, max_dur=max_dur)
    start = int(t_sec * sr)
    total = len(sfx_left)
    if start >= total:
        return 0

    src_offset = 0
    if start < 0:
        src_offset = -start
        start = 0

    avail_src = len(sig_l) - src_offset
    if avail_src <= 0:
        return 0

    length = min(avail_src, total - start)
    if length <= 0:
        return 0

    sfx_left[start : start + length] += sig_l[src_offset : src_offset + length] * effective_gain
    sfx_right[start : start + length] += sig_r[src_offset : src_offset + length] * effective_gain
    return length


def transition_sfx_for(transition_type: str) -> str:
    """Return the recommended curated SFX ID for a `TransitionType`."""
    return TRANSITION_SFX_MAP.get(transition_type, "c01_transitions__01_silk_air_whoosh_fast")


def place_transition_sfx(
    sfx_left: np.ndarray,
    sfx_right: np.ndarray,
    transition_type: str,
    t_sec: float,
    gain: Optional[float] = None,
    sr: int = 44100,
    pan: float = 0.0,
) -> int:
    """Place the curated SFX paired with a Remotion `TransitionType`."""
    if pan == 0.0:
        if transition_type == "whip_pan_right":
            pan = 0.25
        elif transition_type == "whip_pan_left":
            pan = -0.25
    return place_sfx(
        sfx_left,
        sfx_right,
        transition_sfx_for(transition_type),
        t_sec=t_sec,
        gain=gain,
        sr=sr,
        pan=pan,
    )


def list_sfx(category: Optional[str] = None) -> list[dict]:
    """Return catalog entries, optionally filtered by category."""
    items = []
    for key, meta in sorted(SFX_CATALOG.items()):
        if category and meta["category"] != category:
            continue
        aliases = sorted([a for a, target in SFX_ALIASES.items() if target == key])
        items.append({"id": key, "aliases": aliases, **meta})
    return items


if __name__ == "__main__":
    entries = list_sfx()
    print(f"ANYMYN Curated SFX Library ({len(entries)} files in {SFX_DIR}):")
    for item in entries:
        alias_str = ", ".join(item["aliases"])
        print(
            f"  • {item['id']} ({item['duration_s']:.2f}s, {item['role']}) "
            f"[{alias_str}] — {item['description']}"
        )
