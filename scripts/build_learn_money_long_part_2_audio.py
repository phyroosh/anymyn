#!/usr/bin/env python3
"""
Remotion Visual Choreographer + Hybrid Long-Form Audio Engineering for learn-money-long-part-2:
"Where Every Paycheck Dollar Goes (4 Hidden Buckets)"
- 336.00s @ 48 kHz Stereo (328.48s unshifted Whisper speech + 7.52s calm resolving tail)
- Warm 68 BPM low-pass Lo-Fi Rhodes bed entering smoothly at 0.80s
- Silky, tactile glass/paper/chime foley cues synced to smooth morph transitions (no harsh buzzes)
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

    music_stereo = build_lofi_chillhop_bed(
        duration_sec=TOTAL_DURATION_SEC, sr=SAMPLE_RATE, bpm=68.0, seed=707
    )

    sfx_l = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    sfx_r = np.zeros(TOTAL_SAMPLES, dtype=np.float32)

    # Silky glass/paper/chime foley cues synced to smooth morph beats
    silky_cues: list[tuple[str, float, float]] = [
        ("paper", 0.12, 0.22),
        ("pop", 3.42, 0.18),
        ("shimmer", 6.25, 0.20),      # Glass case gently dissolves
        ("odometer", 6.33, 0.18),     # Smooth gauge $1,000 -> $780
        ("paper", 9.58, 0.18),        # Not dropped / robbed
        ("warm_chime", 11.67, 0.18),  # $780 kept glass case

        ("pop", 14.75, 0.18),         # Boss desk glass jar
        ("success", 17.50, 0.18),     # Free bonus cash
        ("shimmer", 20.17, 0.20),     # Envelope squeeze
        ("blip", 25.50, 0.18),        # 4 kitchen jars glide in

        ("paper", 29.65, 0.20),       # Hot pizza glass case
        ("whoosh", 34.08, 0.18),      # 2 slices glide outward
        ("blip", 37.92, 0.18),        # 2 shared jars fill
        ("shimmer", 44.65, 0.18),     # Peek inside both jars

        ("thock", 48.83, 0.18),       # Jar 1
        ("shutter", 52.17, 0.18),     # Highway card
        ("whoosh", 55.83, 0.20),      # Fire truck glass case
        ("pop", 60.00, 0.18),         # Shared slices
        ("blip", 64.83, 0.18),        # Jar 2 8 cents
        ("warm_chime", 68.83, 0.18),  # Health & Grandpa Club
        ("paper", 72.50, 0.18),       # 50/50 split jars
        ("odometer", 77.92, 0.18),    # Smooth year roll
        ("shimmer", 92.50, 0.20),     # Surprise prize strikeout
        ("whoosh", 97.67, 0.18),      # Cold frosted pizza case
        ("warm_chime", 103.42, 0.18), # Bucket 1 complete

        ("pop", 108.83, 0.18),        # 8 warm slices
        ("shimmer", 112.17, 0.20),    # Boss's glass work jar
        ("pop", 123.33, 0.18),        # Your $160
        ("success", 126.83, 0.22),    # Boss +$160
        ("paper", 133.17, 0.18),      # Skip free cash?
        ("warm_chime", 136.83, 0.20), # 401(k) Match glass lock
        ("odometer", 148.67, 0.18),   # 500-company basket
        ("riser_ticks", 154.00, 0.18),# 30-year year roll
        ("odometer", 156.92, 0.18),   # Solo curve $364,692
        ("success", 165.08, 0.24),    # Boss match doubles to $729,384!
        ("warm_chime", 165.42, 0.18),
        ("chord_swell", 172.83, 0.20),

        ("shimmer", 185.08, 0.20),    # Future tax threat
        ("pop", 188.92, 0.18),        # 2 magic lunchboxes
        ("blip", 193.17, 0.18),       # Tiny $1,000 Acorn
        ("riser_ticks", 199.33, 0.18),# 30-year oak growth
        ("success", 199.83, 0.20),    # $17,449 Giant Oak
        ("thock", 207.42, 0.18),      # Choice 1: $200 now
        ("paper", 216.00, 0.18),      # Choice 2: ~$3,500
        ("shimmer", 224.83, 0.20),    # Strikeout Choice 2
        ("warm_chime", 230.50, 0.20), # Roth IRA Lunchbox
        ("odometer", 242.73, 0.18),   # $7,500 / yr gauge
        ("pop", 251.42, 0.18),        # Unicorn Piggy Bank HSA
        ("detent", 260.48, 0.20),     # Lock 1
        ("detent", 262.98, 0.20),     # Lock 2
        ("detent", 265.98, 0.20),     # Lock 3
        ("success", 270.48, 0.20),

        ("paper", 281.85, 0.20),      # 4-Step Payday March
        ("pop", 289.85, 0.18),        # Step 1
        ("blip", 295.10, 0.18),       # Step 2
        ("thock", 299.52, 0.18),      # Step 3
        ("odometer", 305.68, 0.18),   # Step 4
        ("success", 309.02, 0.22),    # Tacos & Pizza Fun Today
        ("shimmer", 315.77, 0.18),    # No messy spreadsheet
        ("chord_swell", 319.10, 0.24),# Serene Pocket Rule closing swell
    ]
    for name, t_sec, gain in silky_cues:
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
