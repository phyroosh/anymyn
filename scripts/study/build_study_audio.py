#!/usr/bin/env python3
"""
build_study_audio.py
====================
Calm tutor audio mixer for ANYMYN Study Mode.
Reuses scripts/audio_mixer.py (`smart_mix_stems`) and scripts/sfx_library.py,
pairing the voiceover with either very soft ambient pad (--bgm) or pure focus
speech (--no-bgm) plus gentle Pause-and-Predict / transition chimes.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SCRIPTS_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS_DIR))

from audio_mixer import smart_mix_stems  # noqa: E402
from extract_whisper_alignment import decode_mono_pcm  # noqa: E402
from sfx_library import place_sfx  # noqa: E402


def generate_calm_ambient_bed(num_samples: int, sr: int, enabled: bool) -> np.ndarray:
    """Create a warm, non-distracting low-harmonic pad (or silence if --no-bgm)."""
    if not enabled or num_samples <= 0:
        return np.zeros((num_samples, 2), dtype=np.float32)

    t = np.arange(num_samples, dtype=np.float32) / float(sr)
    # Soft warm chord (C3 + G3 + D4) with ultra-slow breathing LFO
    lfo = 0.72 + 0.28 * np.sin(2.0 * np.pi * 0.08 * t)
    pad = (
        0.48 * np.sin(2.0 * np.pi * 130.81 * t)
        + 0.32 * np.sin(2.0 * np.pi * 196.00 * t)
        + 0.20 * np.sin(2.0 * np.pi * 293.66 * t)
    )
    # Gentle amplitude so smart_mix_stems keeps BGM very subtle underneath speech
    mono = (pad * lfo * 0.045).astype(np.float32)
    fade_len = min(int(1.5 * sr), num_samples // 4)
    if fade_len > 0:
        mono[:fade_len] *= np.linspace(0.0, 1.0, fade_len, dtype=np.float32)
        mono[-fade_len:] *= np.linspace(1.0, 0.0, fade_len, dtype=np.float32)
    return np.column_stack([mono, mono])


def build_study_audio(
    voice_path: Path,
    out_mp3: Path,
    *,
    meta_path: Path | None = None,
    use_bgm: bool = True,
    tail_sec: float = 1.5,
) -> dict:
    sr = 44100
    mono_voice, _ = decode_mono_pcm(voice_path, sample_rate=sr)
    tail_samples = int(tail_sec * sr)
    total_samples = len(mono_voice) + tail_samples

    padded_voice = np.zeros(total_samples, dtype=np.float32)
    padded_voice[: len(mono_voice)] = mono_voice

    music_stereo = generate_calm_ambient_bed(total_samples, sr, enabled=use_bgm)
    sfx_l = np.zeros(total_samples, dtype=np.float32)
    sfx_r = np.zeros(total_samples, dtype=np.float32)

    if meta_path and meta_path.exists():
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        for cp in meta.get("pauseCheckpoints", []):
            t_sec = float(cp.get("startSec", -1))
            if 0.0 <= t_sec < (total_samples / sr) - 0.5:
                place_sfx(sfx_l, sfx_r, "chime", t_sec=t_sec, sr=sr, gain=0.22)

    sfx_stereo = np.column_stack([sfx_l, sfx_r])
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    out_wav = out_mp3.with_suffix(".wav")

    _, telemetry = smart_mix_stems(
        voice=padded_voice,
        music=music_stereo,
        sfx=sfx_stereo,
        sr=sr,
        output_wav_path=str(out_wav),
        output_mp3_path=str(out_mp3),
    )
    return {
        "success": True,
        "outMp3": str(out_mp3),
        "outWav": str(out_wav),
        "durationSec": round(total_samples / sr, 3),
        "bgmEnabled": use_bgm,
        "telemetry": telemetry,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build calm tutor audio mix for Study Mode.")
    parser.add_argument("--voice", required=True, help="Input voiceover audio (.mp3 or .wav)")
    parser.add_argument("--out", required=True, help="Output master MP3 path under public/audio/study/...")
    parser.add_argument("--meta", help="Optional episode_meta.json for pause checkpoint chimes")
    parser.add_argument("--no-bgm", action="store_true", help="Disable soft ambient music bed")
    parser.add_argument("--tail-sec", type=float, default=1.5)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    res = build_study_audio(
        Path(args.voice),
        Path(args.out),
        meta_path=Path(args.meta) if args.meta else None,
        use_bgm=not args.no_bgm,
        tail_sec=args.tail_sec,
    )
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"[Study Audio] Built {res['outMp3']} ({res['durationSec']}s | bgm={res['bgmEnabled']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
