#!/usr/bin/env python3
"""
Minimalist Centered Hybrid Long-Form Audio Engineering for learn-money-long-part-2:
"Where Every Paycheck Dollar Goes (4 Hidden Buckets)"
- 336.00s @ 48 kHz Stereo (328.48s unshifted Whisper speech + 7.52s calm resolving tail)
- Warm 68 BPM low-pass Lo-Fi Rhodes bed entering smoothly at 0.80s
- Ultra-restrained micro-tactile studio accents at key visual transitions only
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
TOTAL_DURATION_SEC = 336.00  # 20,160 frames @ 60 FPS
TOTAL_SAMPLES = int(TOTAL_DURATION_SEC * SAMPLE_RATE)

OUT_DIR = "/home/phyroosh/anymyn/public/audio/learn-money-long-part-2"
RAW_MP3 = "/home/phyroosh/anymyn/videos/learn-money-long-part-2/audio/voiceover_gemini_original.mp3"
RAW_48K_WAV = "/home/phyroosh/anymyn/videos/learn-money-long-part-2/audio/voiceover_48k_mono.wav"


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

    # Warm 68 BPM low-pass Lo-Fi Rhodes bed entering cleanly at 0.80s
    music_stereo = build_lofi_chillhop_bed(
        duration_sec=TOTAL_DURATION_SEC, sr=SAMPLE_RATE, bpm=68.0, seed=707
    )

    sfx_l = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    sfx_r = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    tactile_cues = [
        ("pop", 0.35, 0.18),       # $1,000 Paycheck Envelope
        ("blip", 6.50, 0.18),      # -$220 slice
        ("pop", 14.75, 0.20),      # Boss desk Emerald transition
        ("thock", 29.65, 0.20),    # Bucket 1 Pizza Box
        ("blip", 49.18, 0.18),     # Jar 1 Fire Truck / Roads
        ("thock", 65.50, 0.20),    # Jar 2 8 cents Grandpa Club
        ("blip", 85.30, 0.18),     # Cold pizza spring tax check
        ("pop", 108.83, 0.20),     # Bucket 2 401(k) Boss Match
        ("thock", 137.18, 0.20),   # $160 + $160 match
        ("blip", 165.16, 0.18),    # $720,000+ Double reveal
        ("pop", 180.90, 0.20),     # Bucket 3 Tax-Proof Lunchboxes
        ("thock", 193.44, 0.20),   # Acorn $1K -> Oak $17K
        ("blip", 251.68, 0.18),    # 3-Lock Doctor HSA Kit
        ("pop", 281.85, 0.20),     # Bucket 4 4-Step Payday Map
        ("blip", 319.26, 0.18),    # Pocket Rule bookend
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
