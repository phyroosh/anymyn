#!/usr/bin/env python3
"""
extract_whisper_alignment.py
============================
Transcribes a voiceover audio file with openai-whisper (word_timestamps=True),
computes 60 FPS frame indices, detects >=200ms breath pauses [|], measures
per-word acoustic RMS energy for vocal emphasis [!] detection, heuristics for
initial plosives [P] and sentence tail decays [~], and emits:
  1. voiceover_alignment.json (compatible with ANYMYN Studio & Remotion)
  2. vocal_score.md (Phase 0 Annotated Vocal Score + Alignment Table + Pauses)
"""

from __future__ import annotations

import argparse
import json
import math
import os
import re
import subprocess
import tempfile
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf
import whisper

PLOSIVE_INITIALS = tuple("tkpbdgTKPBDG")
SUSTAINED_VOWEL_RE = re.compile(r"(oo|ee|ay|ah|oh|ou|ea|ai|ow)", re.IGNORECASE)


def probe_duration_sec(audio_path: Path) -> float:
    """Return exact container/stream duration in seconds using ffprobe."""
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(audio_path),
        ],
        text=True,
    ).strip()
    return round(float(out), 3) if out else 0.0


def decode_mono_pcm(audio_path: Path, sample_rate: int = 16000) -> tuple[np.ndarray, int]:
    """Decode any audio format (mp3, wav, m4a, etc.) to mono float PCM via ffmpeg."""
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_path = Path(tmp.name)
    try:
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-i",
                str(audio_path),
                "-ar",
                str(sample_rate),
                "-ac",
                "1",
                "-f",
                "wav",
                str(tmp_path),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        samples, sr = sf.read(str(tmp_path), dtype="float32")
        if samples.ndim > 1:
            samples = np.mean(samples, axis=1)
        return samples, int(sr)
    finally:
        if tmp_path.exists():
            tmp_path.unlink()


def compute_word_rms_dbfs(
    samples: np.ndarray,
    sr: int,
    start_sec: float,
    end_sec: float,
) -> float:
    """Compute RMS loudness (dBFS) across [start_sec, end_sec]."""
    i0 = max(0, int(start_sec * sr))
    i1 = min(len(samples), max(i0 + 1, int(end_sec * sr)))
    seg = samples[i0:i1]
    if len(seg) == 0:
        return -80.0
    rms = float(np.sqrt(np.mean(seg**2)))
    if rms < 1e-6:
        return -80.0
    return round(20.0 * math.log10(rms), 2)


def classify_word_markers(
    word: str,
    duration_sec: float,
    rms_dbfs: float,
    emphasis_threshold_dbfs: float,
) -> list[str]:
    """Assign phonetic/delivery markers ([P], [S], [!], [~]) to a spoken word."""
    markers: list[str] = []
    stripped = re.sub(r'^[^A-Za-z0-9$]+', "", word)
    if stripped and stripped[0] in PLOSIVE_INITIALS:
        markers.append("[P]")
    if duration_sec >= 0.42 or (duration_sec >= 0.30 and SUSTAINED_VOWEL_RE.search(stripped)):
        markers.append("[S]")
    if rms_dbfs >= emphasis_threshold_dbfs:
        markers.append("[!]")
    if word.rstrip().endswith((".", "?", "!")):
        markers.append("[~]")
    return markers


def pause_symbol(gap_ms: int) -> str:
    """Map breath gap length (ms) to Creative Director pause density symbol."""
    if gap_ms >= 800:
        return "[▮▮▮]"
    if gap_ms >= 400:
        return "[▮▮]"
    return "[▮]"


def extract_alignment(
    audio_path: Path,
    model_name: str = "small",
    fps: int = 60,
    min_pause_ms: int = 200,
    language: str = "en",
) -> dict[str, Any]:
    """Run Whisper word transcription + acoustic analysis and return structured dict."""
    if not audio_path.exists():
        raise FileNotFoundError(f"Audio file not found: {audio_path}")

    audio_duration_sec = probe_duration_sec(audio_path)
    samples, sr = decode_mono_pcm(audio_path, sample_rate=16000)

    model = whisper.load_model(model_name)
    result = model.transcribe(str(audio_path), word_timestamps=True, language=language)

    raw_words: list[dict[str, Any]] = []
    for segment in result.get("segments", []):
        for w in segment.get("words", []):
            text = str(w.get("word", "")).strip()
            if not text:
                continue
            start_s = round(float(w.get("start", 0.0)), 3)
            end_s = round(float(w.get("end", start_s)), 3)
            dur_s = round(max(0.0, end_s - start_s), 3)
            rms_db = compute_word_rms_dbfs(samples, sr, start_s, end_s)
            raw_words.append(
                {
                    "word": text,
                    "start_sec": start_s,
                    "end_sec": end_s,
                    "duration_sec": dur_s,
                    "probability": round(float(w.get("probability", 1.0)), 3),
                    "start_frame": int(round(start_s * fps)),
                    "end_frame": int(round(end_s * fps)),
                    "rms_dbfs": rms_db,
                }
            )

    # Top 22% loudest spoken words act as acoustic pitch/emphasis candidates [!]
    valid_rms = [w["rms_dbfs"] for w in raw_words if w["rms_dbfs"] > -75.0]
    emphasis_threshold = float(np.percentile(valid_rms, 78)) if valid_rms else -18.0

    pauses: list[dict[str, Any]] = []
    for idx, w in enumerate(raw_words):
        markers = classify_word_markers(
            w["word"],
            w["duration_sec"],
            w["rms_dbfs"],
            emphasis_threshold,
        )
        pause_after_ms = 0
        pause_sym = ""
        if idx + 1 < len(raw_words):
            gap_s = raw_words[idx + 1]["start_sec"] - w["end_sec"]
            gap_ms = int(round(gap_s * 1000))
            if gap_ms >= min_pause_ms:
                pause_after_ms = gap_ms
                pause_sym = pause_symbol(gap_ms)
                pauses.append(
                    {
                        "after_word_index": idx,
                        "after_word": w["word"],
                        "before_word": raw_words[idx + 1]["word"],
                        "start_sec": w["end_sec"],
                        "end_sec": raw_words[idx + 1]["start_sec"],
                        "duration_ms": gap_ms,
                        "start_frame": w["end_frame"],
                        "end_frame": raw_words[idx + 1]["start_frame"],
                        "symbol": pause_sym,
                    }
                )
        w["markers"] = markers
        w["pause_after_ms"] = pause_after_ms
        if pause_sym:
            w["pause_symbol"] = pause_sym

    return {
        "source": f"openai-whisper-{model_name}-word-timestamps",
        "language": result.get("language", language),
        "fps": fps,
        "audio_duration_sec": audio_duration_sec,
        "total_frames": int(round(audio_duration_sec * fps)),
        "transcript": str(result.get("text", "")).strip(),
        "total_words": len(raw_words),
        "speech_end_sec": raw_words[-1]["end_sec"] if raw_words else 0.0,
        "emphasis_threshold_dbfs": round(emphasis_threshold, 2),
        "words": raw_words,
        "pauses": pauses,
    }


def format_vocal_score_markdown(data: dict[str, Any], audio_path: Path) -> str:
    """Render Phase 0 Annotated Vocal Score + Word Alignment + Pause Windows."""
    lines: list[str] = [
        "# PHASE 0 — REAL WHISPER AUDIO ALIGNMENT & VOCAL SCORE",
        "",
        f"- **Audio Source:** `{audio_path}`",
        f"- **Model:** `{data['source']}`",
        f"- **FPS:** `{data['fps']}` | **Audio Duration:** `{data['audio_duration_sec']:.3f}s` (`{data['total_frames']}` frames)",
        f"- **Total Spoken Words:** `{data['total_words']}` | **Speech End:** `{data['speech_end_sec']:.3f}s`",
        f"- **Detected Breath Pauses (>=200ms):** `{len(data['pauses'])}` | **Emphasis RMS Threshold:** `{data['emphasis_threshold_dbfs']} dBFS`",
        "",
        "## Annotated Vocal Score (Temporal Skeleton)",
        "",
        "```text",
    ]

    sentence_tokens: list[str] = []
    for w in data["words"]:
        lead = "".join(m for m in w["markers"] if m in ("[P]", "[S]", "[!]"))
        tail = "[~]" if "[~]" in w["markers"] else ""
        token = f"{lead}{w['word']}{tail}"
        if w.get("pause_symbol"):
            token += f" {w['pause_symbol']}"
        sentence_tokens.append(token)
        if tail or len(sentence_tokens) >= 14:
            lines.append(" ".join(sentence_tokens))
            sentence_tokens = []
    if sentence_tokens:
        lines.append(" ".join(sentence_tokens))

    lines.extend(
        [
            "```",
            "",
            "## Breath Pause Transition Windows (`>= 200ms`)",
            "",
            "| After Word | Before Word | Start–End (s) | Frame Window | Gap (ms) | Marker |",
            "|:---|:---|:---|:---|:---:|:---:|",
        ]
    )
    for p in data["pauses"]:
        lines.append(
            f"| {p['after_word']} | {p['before_word']} | "
            f"{p['start_sec']:.3f}s – {p['end_sec']:.3f}s | "
            f"f{p['start_frame']:04d} – f{p['end_frame']:04d} | "
            f"{p['duration_ms']}ms | `{p['symbol']}` |"
        )

    lines.extend(
        [
            "",
            "## Word-Level Timestamp & Acoustic Table",
            "",
            "| # | Word | Start–End (s) | Frames | RMS (dBFS) | Markers | Pause After |",
            "|---:|:---|:---|:---|---:|:---|---:|",
        ]
    )
    for idx, w in enumerate(data["words"], start=1):
        mk = " ".join(w["markers"]) if w["markers"] else "-"
        pa = f"{w['pause_after_ms']}ms {w.get('pause_symbol', '')}".strip() if w["pause_after_ms"] else "-"
        lines.append(
            f"| {idx} | {w['word']} | {w['start_sec']:.3f}s – {w['end_sec']:.3f}s | "
            f"f{w['start_frame']:04d}–f{w['end_frame']:04d} | {w['rms_dbfs']:.1f} | {mk} | {pa} |"
        )

    lines.append("")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Extract real Whisper word timestamps, breath pauses, and acoustic vocal score."
    )
    parser.add_argument("--audio", required=True, help="Path to voiceover MP3/WAV file.")
    parser.add_argument("--model", default="small", help="Whisper model size (default: small).")
    parser.add_argument("--fps", type=int, default=60, help="Target timeline FPS (default: 60).")
    parser.add_argument("--pause-ms", type=int, default=200, help="Min breath pause gap in ms (default: 200).")
    parser.add_argument("--language", default="en", help="Spoken language code (default: en).")
    parser.add_argument("--out-json", required=True, help="Output JSON path (e.g. voiceover_alignment.json).")
    parser.add_argument("--out-score", help="Optional output markdown path for Annotated Vocal Score.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    audio_path = Path(args.audio).resolve()
    data = extract_alignment(
        audio_path=audio_path,
        model_name=args.model,
        fps=args.fps,
        min_pause_ms=args.pause_ms,
        language=args.language,
    )

    out_json = Path(args.out_json)
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(data, indent=2), encoding="utf-8")
    print(f"Wrote alignment JSON ({data['total_words']} words, {len(data['pauses'])} pauses) -> {out_json}")

    if args.out_score:
        out_score = Path(args.out_score)
        out_score.parent.mkdir(parents=True, exist_ok=True)
        out_score.write_text(format_vocal_score_markdown(data, audio_path), encoding="utf-8")
        print(f"Wrote Phase 0 vocal score -> {out_score}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
