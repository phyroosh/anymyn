---
name: motion-graphics-audio
description: Smart Audio Mixing, Dynamic Sidechain Ducking, and Leveling Engine for Motion Graphics
metadata:
  tags: audio, mixing, ducking, sfx, bgm, voiceover, loudness, remotion
---

# Motion Graphics Smart Audio Engineering

This skill provides standard operating procedures and code utilities for mixing Voiceover, Background Music (BGM), and Sound Effects (SFX) in Remotion motion graphics.

## Audio Engineering Hierarchy

1. **Voiceover is the Centerpiece (0 dB Ref)**:
   - Must be normalized to `-1.0 dBFS` true peak.
   - Active speech RMS must sit between `-16.0` and `-18.0 dBFS`.
   - Sub-80 Hz DC rumble / plosives must be filtered out with a high-pass filter.

2. **BGM / Music Bed (-16 to -20 dB below speech)**:
   - Carve vocal pocket with peaking notch EQ (-4.5 dB at 2.2 kHz, Q=1.2).
   - Un-ducked pause level: `-18.0 dBFS` (peak ~0.126).
   - Active speech ducked level: `-32.0 dBFS` (peak ~0.025, a -14 dB dynamic duck).
   - Fast attack (35ms), smooth release (350ms).

3. **SFX Transients (-12 to -18 dB below speech)**:
   - Speech-synchronous accents (clicks, pops, wipes while words are spoken): max `-18 to -20 dBFS`.
   - Transition impacts / whooshes (in sentence pauses): max `-9.0 dBFS`.
   - Brickwall ceiling with `tanh` soft saturation at `-6.0 dBFS`.

4. **Master Summing & Limiting**:
   - NEVER divide the entire master by peak (`master *= 0.96 / peak`).
   - Use `soft_knee_limiter` (C1 continuous soft saturation above 0.90) so vocal loudness is NEVER squashed by transients.

5. **Commercial YouTube Shorts Integrated Loudness & Vocal Dynamics (EBU R128)**:
   - Voiceover is leveled via `level_vocal_dynamics` (ratio 2.5:1, threshold -15 dBFS) boosting vocal body to active speech RMS of `-14.0 to -16.0 dBFS`.
   - The master output passes an EBU R128 loudness normalization filter (`loudnorm=I=-13.5:TP=-0.5:LRA=7.0`), achieving an integrated loudness of **`-13.5 LUFS` (±0.5 LUFS)** and True Peak of **`-0.5 dBFS`**.
   - This ensures full broadcast loudness parity with mobile vertical video standards without squashing vocal clarity.

## Curated Studio SFX Library (`public/audio/sfx/`)

All 23 studio-grade 48 kHz stereo `.wav` sound effects live in `public/audio/sfx/` (prefer these over raw synthesized beeps/whooshes):
- **Transitions (`c01_transitions`)**: `whoosh` (`silk_air_whoosh_fast`), `paper_glide`, `shimmer_swipe`, `whip` (`clean_whip_cut`)
- **Tactile Clicks (`c02_tactile_clicks`)**: `thock` (`ceramic_keycap_thock`), `rotary` (`braun_rotary_detent`), `clack` (`split_flap_double_clack`), `shutter` (`camera_shutter_snap`)
- **UI Pops (`c03_ui_pops`)**: `pop` (`soft_wooden_pop`), `blip` (`water_droplet_blip`), `bubble` (`double_bubble_stagger`), `stamp` (`brutalist_sticker_stamp`)
- **Data Ticks (`c04_data_ticks`)**: `odometer` (`precision_odometer_roll`), `riser_ticks` (`velvet_chart_riser_ticks`), `spotlight` (`code_spotlight_glide`), `terminal` (`terminal_burst_type`)
- **Payoff Chimes (`c05_payoff_chimes`)**: `warm_chime` (`warm_glass_fifth`), `confirm` (`teenage_eng_synth_confirm`), `spark` (`emerald_success_spark`), `bell` (`minimal_bell_ping`)
- **Subtle Impacts (`c06_subtle_impacts`)**: `sub_hit` (`clean_keynote_sub_hit`), `error_buzz` (`soft_analog_error_buzz`), `chord_swell` (`warm_editorial_chord_swell`)

Run `python3 scripts/sfx_library.py` to list all IDs, aliases, and durations.

## Python Integration (`scripts/audio_mixer.py` + `scripts/sfx_library.py`)

When generating audio in `scripts/build_<topic>_audio.py`:

```python
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report
from sfx_library import place_sfx, place_transition_sfx

# Place curated studio SFX onto stereo stem (auto-resamples 48 kHz -> sample_rate)
place_sfx(sfx_left, sfx_right, "pop", t_sec=0.45, sr=sample_rate)
place_transition_sfx(sfx_left, sfx_right, "whip_pan_right", t_sec=5.74, sr=sample_rate)

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stem,
    sfx=sfx_stem,
    sr=sample_rate,
    output_wav_path="public/audio/<topic>/master_audio.wav",
    output_mp3_path="public/audio/<topic>/master_audio.mp3"
)
print_telemetry_report(telemetry)
```

## Remotion JSX Integration (`src/audio/volumeConfig.ts` + `src/audio/sfxCatalog.ts`)

When layering audio directly in Remotion components:

```tsx
import { Audio, staticFile } from "remotion";
import { SMART_VOLUMES } from "../../audio/volumeConfig";
import { getSfxSrc, getSfxDefaultVolume } from "../../audio/sfxCatalog";

export const SoundDesign = () => (
  <>
    {/* Voiceover: Always 1.0 */}
    <Audio src={staticFile("audio/voiceover.mp3")} volume={SMART_VOLUMES.VOICE} />

    {/* BGM: Ambient bed */}
    <Audio src={staticFile("audio/ambient_bed.wav")} volume={SMART_VOLUMES.BGM_PAUSE} />

    {/* Speech-synchronous SFX accents */}
    <Audio src={getSfxSrc("keycapThock")} volume={getSfxDefaultVolume("keycapThock")} />

    {/* Scene transitions in pauses */}
    <Audio src={getSfxSrc("whoosh")} volume={getSfxDefaultVolume("whoosh")} />
  </>
);
```
