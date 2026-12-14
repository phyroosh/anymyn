#!/usr/bin/env python3
"""
1-Minute Hybrid Showcase Audio Engineering for learn-money-long-part-2:
- 60.00s @ 48 kHz Stereo
- Warm 68 BPM low-pass Lo-Fi Rhodes bed entering smoothly at 0.80s (no 10s dry wait)
- Ultra-restrained micro-tactile studio accents at major visual transitions
- Mastered via smart_mix_stems to -13.5 LUFS
"""

from __future__ import annotations

import os
import subprocess
import sys
import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems
from essay_lofi_bed import build_lofi_chillhop_bed
from sfx_library import place_sfx

SAMPLE_RATE = 48000
DURATION_SEC = 60.00
TOTAL_SAMPLES = int(DURATION_SEC * SAMPLE_RATE)

OUT_DIR = "/home/phyroosh/anymyn/public/audio/learn-money-long-part-2"
RAW_48K_WAV = "/home/phyroosh/anymyn/videos/learn-money-long-part-2/audio/voiceover_48k_mono.wav"
RAW_MP3 = "/home/phyroosh/anymyn/videos/learn-money-long-part-2/audio/voiceover_gemini_original.mp3"


def main() -> int:
    os.makedirs(OUT_DIR, exist_ok=True)
    if not os.path.exists(RAW_48K_WAV):
        subprocess.run(
            ["ffmpeg", "-y", "-i", RAW_MP3, "-ar", str(SAMPLE_RATE), "-ac", "1", RAW_48K_WAV],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    raw_audio, _ = sf.read(RAW_48K_WAV, dtype="float32")
    if raw_audio.ndim > 1:
        raw_audio = np.mean(raw_audio, axis=1)

    voice = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    # 59.45s covers sentence 16 ("...calls 911.") cleanly before 0.55s resolving tail
    speech_end = int(59.60 * SAMPLE_RATE)
    voice[:speech_end] = raw_audio[:speech_end]
    fade_n = int(0.12 * SAMPLE_RATE)
    voice[speech_end - fade_n : speech_end] *= 0.5 * (1.0 + np.cos(np.linspace(0, np.pi, fade_n)))

    # Warm Lo-Fi bed entering cleanly at 0.80s (instead of 10s silence)
    music = build_lofi_chillhop_bed(DURATION_SEC, sr=SAMPLE_RATE, bpm=68.0, seed=707)
    m_rms = float(np.sqrt(np.mean(music ** 2)))
    if m_rms > 1e-6:
        music = np.clip(music * (0.22 / m_rms), -0.95, 0.95)
    d_idx = int(0.80 * SAMPLE_RATE)
    fi_n = int(0.85 * SAMPLE_RATE)
    fo_n = int(0.60 * SAMPLE_RATE)
    music[:d_idx] = 0.0
    music[d_idx : d_idx + fi_n] *= (0.5 * (1.0 - np.cos(np.linspace(0, np.pi, fi_n))))[:, None]
    music[-fo_n:] *= (0.5 * (1.0 + np.cos(np.linspace(0, np.pi, fo_n))))[:, None]

    # Ultra-restrained tactile accents (5 surgical cues only)
    sfx_l = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    sfx_r = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    place_sfx(sfx_l, sfx_r, "blip", t_sec=6.33, sr=SAMPLE_RATE, gain=0.18)    # -$220 slice
    place_sfx(sfx_l, sfx_r, "pop", t_sec=14.75, sr=SAMPLE_RATE, gain=0.20)    # Emerald surface switch
    place_sfx(sfx_l, sfx_r, "thock", t_sec=29.65, sr=SAMPLE_RATE, gain=0.22)  # Studio Pizza box
    place_sfx(sfx_l, sfx_r, "blip", t_sec=48.83, sr=SAMPLE_RATE, gain=0.18)   # Jar 1 Deep-Dive
    place_sfx(sfx_l, sfx_r, "pop", t_sec=56.08, sr=SAMPLE_RATE, gain=0.18)    # Red Fire Truck reveal
    sfx_stem = np.column_stack([sfx_l, sfx_r])

    out_wav = os.path.join(OUT_DIR, "hybrid_showcase_60s.wav")
    out_mp3 = os.path.join(OUT_DIR, "hybrid_showcase_60s.mp3")

    _, tel = smart_mix_stems(
        voice=voice,
        music=music,
        sfx=sfx_stem,
        sr=SAMPLE_RATE,
        music_un_ducked_dbfs=-14.0,
        music_ducked_dbfs=-23.5,
        sfx_accent_dbfs=-21.0,
        sfx_transition_dbfs=-15.0,
        target_lufs=-13.5,
        true_peak_dbfs=-0.5,
        output_wav_path=out_wav,
        output_mp3_path=out_mp3,
    )
    print_telemetry_report(tel)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
