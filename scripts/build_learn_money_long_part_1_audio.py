#!/usr/bin/env python3
"""
Minimalist Centered Hybrid Long-Form Audio Engineering for learn-money-long-part-1:
"Learn Money Like a Baby (Long-Form) — Ep. 1: The Whole Money Game From Zero"
- 336.00s @ 48 kHz Stereo
- Warm 68 BPM low-pass Lo-Fi Rhodes bed entering smoothly at 0.80s
- Ultra-restrained micro-tactile studio accents at major visual transitions (zero buzz/swoosh spam)
- Mastered via smart_mix_hybrid_longform to -13.5 LUFS / -0.5 dBFS True Peak
"""

from __future__ import annotations

import os
import subprocess
import sys
from math import gcd
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_hybrid_longform
from essay_lofi_bed import build_lofi_chillhop_bed
from sfx_library import place_sfx

SAMPLE_RATE = 48000
TOTAL_DURATION_SEC = 336.00  # 20,160 frames @ 60 FPS (333.32s speech end + 2.68s resolving tail)
TOTAL_SAMPLES = int(TOTAL_DURATION_SEC * SAMPLE_RATE)

OUT_DIR = "/home/phyroosh/anymyn/public/audio/learn-money-long-part-1"
RAW_MP3 = "/home/phyroosh/anymyn/videos/learn-money-long-part-1/audio/voiceover_gemini_original.mp3"
RAW_48K_WAV = "/home/phyroosh/anymyn/videos/learn-money-long-part-1/audio/voiceover_48k_mono.wav"


def main() -> int:
    os.makedirs(OUT_DIR, exist_ok=True)
    if not os.path.exists(RAW_48K_WAV):
        subprocess.run(
            ["ffmpeg", "-y", "-i", RAW_MP3, "-ar", str(SAMPLE_RATE), "-ac", "1", RAW_48K_WAV],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    raw_audio, raw_sr = sf.read(RAW_48K_WAV, dtype="float32")
    if raw_audio.ndim > 1:
        raw_audio = np.mean(raw_audio, axis=1)

    if raw_sr != SAMPLE_RATE:
        g = gcd(SAMPLE_RATE, raw_sr)
        voice_mono = scipy.signal.resample_poly(
            raw_audio, SAMPLE_RATE // g, raw_sr // g
        ).astype(np.float32)
    else:
        voice_mono = raw_audio.astype(np.float32)

    aligned_voice = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    copy_len = min(len(voice_mono), TOTAL_SAMPLES)
    aligned_voice[:copy_len] = voice_mono[:copy_len]

    voice_wav_path = os.path.join(OUT_DIR, "voiceover_aligned.wav")
    sf.write(voice_wav_path, aligned_voice, SAMPLE_RATE)
    print(f"Saved aligned 48 kHz voiceover ({TOTAL_DURATION_SEC:.2f}s) -> {voice_wav_path}")

    # Warm 68 BPM low-pass Lo-Fi Rhodes bed entering smoothly at 0.80s
    music_stereo = build_lofi_chillhop_bed(
        duration_sec=TOTAL_DURATION_SEC, sr=SAMPLE_RATE, bpm=68.0, seed=501
    )

    # Restrained micro-tactile cues at key visual transitions only
    sfx_l = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    sfx_r = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    tactile_cues = [
        ("pop", 0.35, 0.18),      # Glass box intro
        ("thock", 17.36, 0.20),   # Grocery cart comparison
        ("blip", 37.44, 0.18),    # Melting ice cube / Rule 1
        ("pop", 44.30, 0.20),     # Chapter 2: Sleepy bank
        ("thock", 64.56, 0.20),   # High-yield Shield Jar
        ("pop", 92.10, 0.20),     # Chapter 3: Uphill Debt Snowball
        ("thock", 108.64, 0.20),  # $1,000 Gaming Setup
        ("blip", 147.40, 0.18),   # Nearly $1,800 paid
        ("pop", 158.40, 0.20),    # Chapter 4: 500-Company Snowball flip
        ("thock", 176.78, 0.20),  # Picnic basket (Index Fund)
        ("blip", 216.90, 0.18),   # 30-year snowball ($220K+)
        ("pop", 244.30, 0.20),    # Chapter 5: 3 Kitchen Jars
        ("thock", 263.20, 0.20),  # 3 clear glass jars (50/30/20)
        ("blip", 319.42, 0.18),   # Final pocket rule
    ]
    for name, t_sec, gain in tactile_cues:
        place_sfx(sfx_l, sfx_r, name, t_sec=t_sec, gain=gain, sr=SAMPLE_RATE)
    sfx_stem = np.column_stack([sfx_l, sfx_r]).astype(np.float32)

    master_wav = os.path.join(OUT_DIR, "master_audio.wav")
    master_mp3 = os.path.join(OUT_DIR, "master_audio.mp3")

    _, telemetry = smart_mix_hybrid_longform(
        voice=aligned_voice,
        music=music_stereo,
        sfx=sfx_stem,
        sr=SAMPLE_RATE,
        music_delay_sec=0.80,
        music_fade_in_sec=0.85,
        music_fade_out_sec=0.60,
        output_wav_path=master_wav,
        output_mp3_path=master_mp3,
    )
    print_telemetry_report(telemetry)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
