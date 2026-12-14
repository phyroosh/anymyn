#!/usr/bin/env python3
"""
Zero-SFX Visual Essay Audio Engineering for learn-money-long-part-2:
"Where Every Paycheck Dollar Goes (4 Hidden Buckets)"
48 kHz Stereo | 10.0s dry intro | 68 BPM low-pass Lo-Fi Chillhop | 2x 6.0s silent showcases
Outputs public/audio/learn-money-long-part-2/master_audio.wav & .mp3 at -14.2 LUFS / -1.0 dBTP.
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
from audio_mixer import print_essay_telemetry_report, smart_mix_essay_stems
from essay_lofi_bed import build_lofi_chillhop_bed

SAMPLE_RATE = 48000
TOTAL_DURATION_SEC = 365.00  # 21,900 frames @ 60 FPS
TOTAL_SAMPLES = int(TOTAL_DURATION_SEC * SAMPLE_RATE)

# Exact Whisper [||] breath pause midpoints for two 6.00s silent visual showcases
SPLIT1_SEC = 169.53
GAP1_SEC = 6.00
SPLIT2_SEC = 230.38
GAP2_SEC = 6.00

SILENT_SHOWCASES = [
    (SPLIT1_SEC, SPLIT1_SEC + GAP1_SEC),                        # 169.53s - 175.53s
    (SPLIT2_SEC + GAP1_SEC, SPLIT2_SEC + GAP1_SEC + GAP2_SEC),  # 236.38s - 242.38s
]

OUT_DIR = "/home/phyroosh/anymyn/public/audio/learn-money-long-part-2"
RAW_MP3 = "/home/phyroosh/anymyn/videos/learn-money-long-part-2/audio/voiceover_gemini_original.mp3"
RAW_48K_WAV = "/home/phyroosh/anymyn/videos/learn-money-long-part-2/audio/voiceover_48k_mono.wav"


def _micro_fade(arr: np.ndarray, edge_samples: int = 240) -> np.ndarray:
    res = arr.copy()
    n = min(edge_samples, len(res) // 2)
    if n > 0:
        t = np.linspace(0.0, np.pi, n)
        res[:n] *= 0.5 * (1.0 - np.cos(t))
        res[-n:] *= 0.5 * (1.0 + np.cos(t))
    return res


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

    i_split1 = int(SPLIT1_SEC * SAMPLE_RATE)
    i_split2 = int(SPLIT2_SEC * SAMPLE_RATE)
    gap1_n = int(GAP1_SEC * SAMPLE_RATE)
    gap2_n = int(GAP2_SEC * SAMPLE_RATE)

    part1 = _micro_fade(voice_mono[:i_split1])
    part2 = _micro_fade(voice_mono[i_split1:i_split2])
    part3 = _micro_fade(voice_mono[i_split2:])

    aligned_voice = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
    cursor = 0
    for seg, post_gap in ((part1, gap1_n), (part2, gap2_n), (part3, 0)):
        end = min(TOTAL_SAMPLES, cursor + len(seg))
        aligned_voice[cursor:end] = seg[: end - cursor]
        cursor = end + post_gap

    voice_aligned_path = os.path.join(OUT_DIR, "voiceover_aligned.wav")
    sf.write(voice_aligned_path, aligned_voice, SAMPLE_RATE)
    print(f"Aligned 48 kHz voiceover -> {voice_aligned_path} ({TOTAL_DURATION_SEC:.2f}s)")

    music_stereo = build_lofi_chillhop_bed(
        duration_sec=TOTAL_DURATION_SEC, sr=SAMPLE_RATE, bpm=68.0, seed=707
    )

    master_wav = os.path.join(OUT_DIR, "master_audio.wav")
    master_mp3 = os.path.join(OUT_DIR, "master_audio.mp3")

    _, telemetry = smart_mix_essay_stems(
        voice=aligned_voice,
        music=music_stereo,
        sr=SAMPLE_RATE,
        music_delay_sec=10.0,
        music_fade_in_sec=1.0,
        music_fade_out_sec=0.5,
        music_speech_offset_db=-13.5,
        music_showcase_boost_db=5.0,
        silent_showcase_windows=SILENT_SHOWCASES,
        target_lufs=-14.2,
        true_peak_dbfs=-1.0,
        output_wav_path=master_wav,
        output_mp3_path=master_mp3,
    )
    print_essay_telemetry_report(telemetry)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
