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

## Python Integration (`scripts/audio_mixer.py`)

When generating audio in `scripts/build_<topic>_audio.py`:

```python
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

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

## Remotion JSX Integration (`src/audio/volumeConfig.ts`)

When layering audio directly in Remotion components:

```tsx
import { Audio, staticFile } from "remotion";
import { SMART_VOLUMES } from "../../audio/volumeConfig";

export const SoundDesign = () => (
  <>
    {/* Voiceover: Always 1.0 */}
    <Audio src={staticFile("audio/voiceover.mp3")} volume={SMART_VOLUMES.VOICE} />

    {/* BGM: Ambient bed */}
    <Audio src={staticFile("audio/ambient_bed.wav")} volume={SMART_VOLUMES.BGM_PAUSE} />

    {/* Speech-synchronous SFX accents */}
    <Audio src={staticFile("audio/click.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />

    {/* Scene transitions in pauses */}
    <Audio src={staticFile("audio/whoosh.wav")} volume={SMART_VOLUMES.SFX_TRANSITION} />
  </>
);
```
