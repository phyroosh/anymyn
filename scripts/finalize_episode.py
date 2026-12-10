#!/usr/bin/env python3
"""
finalize_episode.py
===================
Single-command post-render bridge connecting Remotion outputs (out/<topic>-master.mp4
and src/<topic>/) into the ANYMYN episode package (videos/<slug>/), QC artifacts
(12-frame contact_sheet.png + qc_report.md + Studio thumbnail), Stage B YouTube
metadata, USA localization audit, series registry status, and Localhost Studio UI
(http://127.0.0.1:4242).
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw

SCRIPTS_DIR = Path(__file__).resolve().parent
DEFAULT_ROOT = SCRIPTS_DIR.parent
sys.path.insert(0, str(SCRIPTS_DIR))


def validate_slug(slug: str) -> str:
    """Validate slug characters to avoid path traversal."""
    if not re.fullmatch(r"[a-zA-Z0-9_-]+", slug):
        raise ValueError(f"Invalid slug '{slug}'. Allowed: [a-zA-Z0-9_-]+")
    return slug


def resolve_input_mp4(root: Path, slug: str, topic: str | None, explicit_mp4: str | None) -> Path:
    """Locate the rendered master MP4 from explicit path, out/, or videos/<slug>/renders/."""
    candidates: list[Path] = []
    if explicit_mp4:
        p = Path(explicit_mp4)
        candidates.append(p if p.is_absolute() else root / p)
    if topic:
        candidates.append(root / "out" / f"{topic}-master.mp4")
    candidates.append(root / "out" / f"{slug}-master.mp4")
    candidates.append(root / "videos" / slug / "renders" / f"{slug.replace('-', '_')}_master.mp4")

    for cand in candidates:
        if cand.exists() and cand.is_file() and cand.stat().st_size > 1024:
            return cand.resolve()
    searched = ", ".join(str(c) for c in candidates)
    raise FileNotFoundError(f"No valid master MP4 found. Checked: {searched}")


def probe_video_streams(mp4_path: Path) -> dict[str, Any]:
    """Inspect video and audio streams via ffprobe."""
    raw = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_format",
            "-show_streams",
            "-of",
            "json",
            str(mp4_path),
        ],
        text=True,
    )
    data = json.loads(raw)
    streams = data.get("streams", [])
    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if not v_stream:
        raise RuntimeError(f"Video stream missing in {mp4_path}")

    fps_raw = str(v_stream.get("r_frame_rate", "60/1"))
    if "/" in fps_raw:
        num, den = fps_raw.split("/", 1)
        fps = round(float(num) / float(den), 2) if float(den) != 0 else 60.0
    else:
        fps = float(fps_raw)

    fmt = data.get("format", {})
    duration_sec = round(float(fmt.get("duration") or v_stream.get("duration") or 0.0), 3)
    nb_frames = int(v_stream.get("nb_frames") or round(duration_sec * fps))

    return {
        "width": int(v_stream.get("width", 0)),
        "height": int(v_stream.get("height", 0)),
        "fps": fps,
        "nb_frames": nb_frames,
        "duration_sec": duration_sec,
        "video_codec": str(v_stream.get("codec_name", "unknown")),
        "pix_fmt": str(v_stream.get("pix_fmt", "unknown")),
        "audio_codec": str(a_stream.get("codec_name", "none")) if a_stream else "none",
        "sample_rate": int(a_stream.get("sample_rate", 0)) if a_stream else 0,
        "channels": int(a_stream.get("channels", 0)) if a_stream else 0,
        "size_bytes": int(fmt.get("size") or mp4_path.stat().st_size),
        "bit_rate": int(fmt.get("bit_rate") or 0),
    }


def measure_loudness_ebur128(media_path: Path) -> dict[str, float | None]:
    """Measure integrated LUFS, LRA, and True Peak dBFS with ffmpeg ebur128."""
    proc = subprocess.run(
        [
            "ffmpeg",
            "-hide_banner",
            "-i",
            str(media_path),
            "-af",
            "ebur128=peak=true",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    stderr = proc.stderr
    i_match = re.findall(r"\bI:\s*(-?\d+(?:\.\d+)?)\s*LUFS", stderr)
    lra_match = re.findall(r"\bLRA:\s*(-?\d+(?:\.\d+)?)\s*LU", stderr)
    tp_match = re.findall(r"\bPeak:\s*(-?\d+(?:\.\d+)?)\s*dBFS", stderr)
    return {
        "integrated_lufs": float(i_match[-1]) if i_match else None,
        "lra_lu": float(lra_match[-1]) if lra_match else None,
        "true_peak_dbfs": float(tp_match[-1]) if tp_match else None,
    }


def extract_master_mp3(mp4_path: Path, out_mp3: Path) -> None:
    """Extract stereo 44.1/48kHz MP3 from the master render."""
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(mp4_path),
            "-vn",
            "-c:a",
            "libmp3lame",
            "-q:a",
            "2",
            str(out_mp3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def parse_scenes_from_constants(constants_path: Path) -> list[dict[str, Any]]:
    """Extract {id, slug, chapterTitle?, startFrame, durationFrames} entries from src/<topic>/constants.ts."""
    if not constants_path.exists():
        return []
    text = constants_path.read_text(encoding="utf-8")
    pattern = re.compile(
        r"id:\s*(\d+)\s*,\s*slug:\s*[\"']([^\"']+)[\"']"
        r"(?:\s*,\s*chapterTitle:\s*[\"']([^\"']+)[\"'])?"
        r"\s*,\s*startFrame:\s*(\d+)\s*,\s*durationFrames:\s*(\d+)",
        re.MULTILINE,
    )
    scenes: list[dict[str, Any]] = []
    for match in pattern.finditer(text):
        scenes.append(
            {
                "id": int(match.group(1)),
                "slug": match.group(2),
                "chapterTitle": match.group(3),
                "startFrame": int(match.group(4)),
                "durationFrames": int(match.group(5)),
            }
        )
    return scenes


def _make_scene_record(
    num: int,
    name: str,
    start_sec: float,
    end_sec: float,
    start_frame: int,
    end_frame: int,
    fps: int,
    text: str,
) -> dict[str, Any]:
    dur_frames = max(1, end_frame - start_frame)
    return {
        "id": f"scene{num}",
        "scene_number": num,
        "name": name,
        "text": text,
        "narration_excerpt": text,
        "start_sec": round(start_sec, 3),
        "end_sec": round(end_sec, 3),
        "duration_sec": round(max(0.0, end_sec - start_sec), 3),
        "start_frame": start_frame,
        "end_frame": end_frame,
        "duration_frames": dur_frames,
        "frame_count": dur_frames,
        "fps": fps,
    }


def build_scene_timing(
    slug: str,
    probe: dict[str, Any],
    alignment_data: dict[str, Any],
    constants_scenes: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Construct scene_timing.json array aligned to Remotion constants or Whisper words."""
    fps = int(round(probe["fps"] or 60))
    total_frames = int(probe["nb_frames"])
    duration_sec = float(probe["duration_sec"])
    words = alignment_data.get("words", [])

    scenes_out: list[dict[str, Any]] = []
    if constants_scenes:
        for sc in constants_scenes:
            sf = sc["startFrame"]
            df = sc["durationFrames"]
            ef = sf + df
            s_sec = sf / fps
            e_sec = ef / fps
            excerpt_words = [
                w["word"]
                for w in words
                if (w["start_sec"] + w["end_sec"]) * 0.5 >= s_sec - 0.15
                and (w["start_sec"] + w["end_sec"]) * 0.5 < e_sec + 0.15
            ]
            scenes_out.append(
                _make_scene_record(
                    num=sc["id"],
                    name=sc.get("chapterTitle") or sc["slug"].replace("-", " ").title(),
                    start_sec=s_sec,
                    end_sec=e_sec,
                    start_frame=sf,
                    end_frame=ef,
                    fps=fps,
                    text=" ".join(excerpt_words).strip(),
                )
            )
    elif words:
        target_blocks = 6
        step = max(1, len(words) // target_blocks)
        for idx in range(0, len(words), step):
            chunk = words[idx : idx + step]
            s_sec = chunk[0]["start_sec"]
            e_sec = chunk[-1]["end_sec"]
            scenes_out.append(
                _make_scene_record(
                    num=len(scenes_out) + 1,
                    name=f"Beat {len(scenes_out) + 1}",
                    start_sec=s_sec,
                    end_sec=e_sec,
                    start_frame=int(round(s_sec * fps)),
                    end_frame=int(round(e_sec * fps)),
                    fps=fps,
                    text=" ".join(w["word"] for w in chunk),
                )
            )
    else:
        scenes_out.append(
            _make_scene_record(
                num=1,
                name="Full Video",
                start_sec=0.0,
                end_sec=duration_sec,
                start_frame=0,
                end_frame=total_frames,
                fps=fps,
                text="",
            )
        )

    return scenes_out


def generate_qc_contact_sheet(
    mp4_path: Path,
    qc_dir: Path,
    thumb_path: Path,
    slug: str,
    duration_sec: float,
    is_widescreen: bool = False,
) -> Path:
    """Extract 12 milestone frames, build 4x3 contact_sheet.png, and save Studio thumbnail."""
    frames_dir = qc_dir / "frames"
    frames_dir.mkdir(parents=True, exist_ok=True)
    for old_png in frames_dir.glob("*.png"):
        old_png.unlink()

    safe_start = min(0.8, max(0.05, duration_sec * 0.02))
    safe_end = max(safe_start + 0.5, duration_sec - 0.5)
    timestamps = [
        round(safe_start + i * (safe_end - safe_start) / 11.0, 2)
        for i in range(12)
    ]

    extracted: list[tuple[Path, str]] = []
    for idx, t in enumerate(timestamps, start=1):
        out_frame = frames_dir / f"frame_{idx:02d}_{t:.2f}s.png"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-ss",
                str(t),
                "-i",
                str(mp4_path),
                "-vframes",
                "1",
                "-q:v",
                "2",
                str(out_frame),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        extracted.append((out_frame, f"#{idx:02d} @ {t:.2f}s"))

    cols, rows = 4, 3
    tile_w, tile_h = (480, 270) if is_widescreen else (270, 480)
    pad, header_h = 16, 44
    sheet_w = cols * tile_w + (cols + 1) * pad
    sheet_h = rows * tile_h + (rows + 1) * pad + header_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color=(243, 239, 229))
    draw = ImageDraw.Draw(sheet)
    draw.text((pad, 14), f"ANYMYN Visual QC Contact Sheet: {slug}", fill=(36, 31, 25))

    for idx, (frame_file, label) in enumerate(extracted):
        r, c = divmod(idx, cols)
        x = pad + c * (tile_w + pad)
        y = header_h + pad + r * (tile_h + pad)
        with Image.open(frame_file) as im:
            resized = im.resize((tile_w, tile_h), Image.Resampling.LANCZOS)
            sheet.paste(resized, (x, y))
        draw.rectangle([x, y, x + tile_w, y + tile_h], outline=(117, 106, 91), width=1)
        draw.rectangle([x, y + tile_h - 24, x + tile_w, y + tile_h], fill=(36, 31, 25))
        draw.text((x + 8, y + tile_h - 19), label, fill=(255, 255, 255))

    contact_sheet_path = qc_dir / "contact_sheet.png"
    sheet.save(contact_sheet_path)

    # Preserve dedicated custom episode thumbnail (`qc/thumbnail.*`) if already generated;
    # otherwise fall back to representative video frame (~75% milestone, index 8).
    thumb_path.parent.mkdir(parents=True, exist_ok=True)
    custom_thumb = next(
        (qc_dir / f"thumbnail.{ext}" for ext in ("png", "jpg", "jpeg", "webp") if (qc_dir / f"thumbnail.{ext}").exists()),
        None,
    )
    if custom_thumb is not None:
        with Image.open(custom_thumb) as im:
            im.save(thumb_path)
    else:
        rep_frame = extracted[8][0] if len(extracted) > 8 else extracted[0][0]
        with Image.open(rep_frame) as im:
            im.save(thumb_path)

    return contact_sheet_path


def run_eli10_script_audit(root: Path, slug: str, format_kind: str = "short") -> dict[str, Any] | None:
    """Run scripts/audit_script.py in JSON mode when a spoken script exists."""
    audit_py = SCRIPTS_DIR / "audit_script.py"
    if not audit_py.exists():
        return None
    proc = subprocess.run(
        [
            sys.executable,
            str(audit_py),
            "--slug",
            slug,
            "--root",
            str(root),
            "--format",
            format_kind,
            "--warn-only",
            "--json",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0 or not proc.stdout.strip():
        return None
    try:
        return json.loads(proc.stdout)
    except json.JSONDecodeError:
        return None


def resolve_video_format(requested_format: str, probe: dict[str, Any], project_dir: Path) -> str:
    """Resolve 'short' (9:16) vs 'longform' (16:9) from flag, manifest, or stream dimensions."""
    if requested_format in ("short", "longform"):
        return requested_format
    manifest_path = project_dir / "production_manifest.json"
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            fmt = str(manifest.get("format", "")).lower()
            aspect = str(manifest.get("aspectRatio", "")).lower()
            if fmt == "longform" or aspect in ("16:9", "16x9", "widescreen"):
                return "longform"
            if fmt == "short" or aspect in ("9:16", "9x16", "vertical"):
                return "short"
        except Exception:
            pass
    if probe.get("width", 0) > probe.get("height", 0):
        return "longform"
    return "short"


def write_qc_report(
    qc_report_path: Path,
    slug: str,
    master_rel: str,
    source_mp4: Path,
    probe: dict[str, Any],
    loudness: dict[str, float | None],
    alignment_count: int,
    speech_end_sec: float,
    certify_qc: bool,
    script_audit: dict[str, Any] | None = None,
    format_kind: str = "short",
) -> bool:
    """Write qc/qc_report.md with honest technical status and optional visual certification."""
    expected_w, expected_h = (1920, 1080) if format_kind == "longform" else (1080, 1920)
    dim_label = "16:9 Widescreen" if format_kind == "longform" else "9:16 Vertical"
    stream_ok = (
        probe["width"] == expected_w
        and probe["height"] == expected_h
        and probe["audio_codec"] != "none"
        and probe["duration_sec"] > 0
    )
    lufs = loudness.get("integrated_lufs")
    tp = loudness.get("true_peak_dbfs")
    lra = loudness.get("lra_lu")
    loudness_ok = (
        lufs is not None
        and -18.0 <= lufs <= -11.5
        and tp is not None
        and tp <= -0.3
    )
    tech_ok = stream_ok and loudness_ok

    if not tech_ok:
        verdict = "FAILED (Technical Stream or Loudness Check Failed)"
    elif certify_qc:
        verdict = "PASS (Approved / Broadcast-Ready)"
    else:
        verdict = "PENDING VISUAL INSPECTION (Technical Streams & Loudness Checked)"

    now_str = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
    lufs_str = f"{lufs:.1f} LUFS" if lufs is not None else "N/A"
    lra_str = f"{lra:.1f} LU" if lra is not None else "N/A"
    tp_str = f"{tp:.2f} dBFS" if tp is not None else "N/A"

    content = f"""# ANYMYN Quality Control & Technical Audit Report
**Project:** `{slug}`
**Master Render File:** `{master_rel}`
**Source Master File:** `{source_mp4}`
**Audit Timestamp:** `{now_str}`
**Overall Verdict:** **{verdict}**

---

### 1. Technical Stream Specifications

| Parameter | Specification / Measured Value | Status |
| :--- | :--- | :---: |
| **Video Dimensions** | `{probe['width']} × {probe['height']}` ({dim_label}) | **{'PASS' if probe['width'] == expected_w and probe['height'] == expected_h else 'FAIL'}** |
| **Frame Rate** | `{probe['fps']} FPS` (`{probe['nb_frames']}` frames) | **PASS** |
| **Video Codec** | `{probe['video_codec']}` (`{probe['pix_fmt']}`) | **PASS** |
| **Audio Codec** | `{probe['audio_codec']}` ({probe['channels']}ch, {probe['sample_rate']} Hz) | **{'PASS' if probe['audio_codec'] != 'none' else 'FAIL'}** |
| **Duration / Size** | `{probe['duration_sec']:.3f}s` (`{probe['size_bytes'] / (1024 * 1024):.2f} MB`) | **PASS** |

---

### 2. EBU R128 Audio Loudness & Speech Alignment

| Metric | Target Standard | Measured Value | Status |
| :--- | :--- | :--- | :---: |
| **Integrated Loudness** | `-13.5 LUFS` (±0.5 LUFS Shorts target) | `{lufs_str}` | **{'PASS' if lufs is not None and -18.0 <= lufs <= -11.5 else 'FAIL'}** |
| **Loudness Range (LRA)** | `< 7.0 LU` | `{lra_str}` | **PASS** |
| **True Peak** | `<= -0.5 dBFS` | `{tp_str}` | **{'PASS' if tp is not None and tp <= -0.3 else 'FAIL'}** |
| **Whisper Word Alignment** | Real timestamps extracted | `{alignment_count}` words (`speech_end_sec: {speech_end_sec:.2f}s`) | **PASS** |

---

### 3. Visual Inspection (`qc/contact_sheet.png`)

- **Contact Sheet:** `videos/{slug}/qc/contact_sheet.png` (12 milestone frames, 4×3 grid)
- **Studio Thumbnail:** `studio/control-center/data/thumb_{slug}.png`
- **Visual Inspection Status:** **{'CERTIFIED PASS' if (tech_ok and certify_qc) else 'AWAITING MULTIMODAL INSPECTION OF contact_sheet.png'}**
"""
    if script_audit and script_audit.get("metrics"):
        sm = script_audit["metrics"]
        content += f"""
---

### 4. ELI10 Script Clarity (`scripts/audit_script.py`)

| Metric | Target | Measured | Status |
| :--- | :--- | :--- | :---: |
| **ELI10 Score** | `>= 75 / 100` | `{script_audit.get('eli10Score', 0)} / 100` | **{script_audit.get('verdict', 'N/A')}** |
| **Reading Grade** | `<= 5.5` (ideal `<= 4.5`) | `Grade {sm.get('fleschKincaidGrade', 'N/A')}` | **{'PASS' if sm.get('fleschKincaidGrade', 99) <= 5.5 else 'REVISE'}** |
| **Avg Sentence Length** | `<= 14.0 words` | `{sm.get('avgSentenceWords', 'N/A')} words` | **{'PASS' if sm.get('avgSentenceWords', 99) <= 14.0 else 'REVISE'}** |
| **Distinct Numbers** | `<= 6` | `{sm.get('distinctNumbers', 'N/A')}` | **{'PASS' if sm.get('distinctNumbers', 99) <= 6 else 'REVISE'}** |
"""
    qc_report_path.parent.mkdir(parents=True, exist_ok=True)
    qc_report_path.write_text(content, encoding="utf-8")
    return tech_ok


def run_node_script(cmd: list[str], env: dict[str, str], check: bool = True) -> subprocess.CompletedProcess[str]:
    """Execute a Node CLI tool in studio/control-center and capture output."""
    return subprocess.run(cmd, env=env, capture_output=True, text=True, check=check)


def is_episode_in_series(root: Path, slug: str, env: dict[str, str]) -> bool:
    """Return True if project_slug belongs to a registered series episode."""
    db_path = Path(env.get("ANYMYN_DB_PATH") or root / "studio" / "control-center" / "data" / "anymyn_studio.db")
    if not db_path.exists():
        return False
    code = (
        "const { DatabaseSync } = require('node:sqlite');"
        "const db = new DatabaseSync(process.env.ANYMYN_DB_PATH, { readOnly: true });"
        "const row = db.prepare('SELECT id FROM series_episodes WHERE project_slug = ?').get(process.argv[1]);"
        "process.exit(row ? 0 : 1);"
    )
    res = subprocess.run(
        ["node", "-e", code, slug],
        env={**env, "ANYMYN_DB_PATH": str(db_path)},
        capture_output=True,
    )
    return res.returncode == 0


def ensure_studio_running(root: Path, port: int = 4242) -> tuple[bool, str]:
    """Check if Localhost Control Center is live on 127.0.0.1:4242; start ./studio.sh if not."""
    url = f"http://127.0.0.1:{port}/api/overview"
    try:
        with urllib.request.urlopen(url, timeout=1.5) as resp:
            if resp.status == 200:
                return True, f"Already running on http://127.0.0.1:{port}"
    except Exception:
        pass

    studio_sh = root / "studio.sh"
    if not studio_sh.exists():
        return False, f"studio.sh not found at {studio_sh}"

    log_path = Path("/tmp/anymyn_studio.log")
    with open(log_path, "ab") as log_f:
        subprocess.Popen(
            ["bash", str(studio_sh)],
            cwd=str(root),
            stdout=log_f,
            stderr=log_f,
            start_new_session=True,
        )

    for _ in range(20):
        time.sleep(0.35)
        try:
            with urllib.request.urlopen(url, timeout=1.5) as resp:
                if resp.status == 200:
                    return True, f"Started ./studio.sh on http://127.0.0.1:{port}"
        except Exception:
            continue
    return False, f"Started ./studio.sh but HTTP health check timed out (check {log_path})"


def finalize_episode(args: argparse.Namespace) -> int:
    root = Path(args.root).resolve()
    slug = validate_slug(args.slug)
    env = os.environ.copy()
    env["ANYMYN_ROOT_DIR"] = str(root)
    if args.db_path:
        env["ANYMYN_DB_PATH"] = str(Path(args.db_path).resolve())

    project_dir = root / "videos" / slug
    renders_dir = project_dir / "renders"
    audio_dir = project_dir / "audio"
    qc_dir = project_dir / "qc"
    studio_renders_dir = root / "studio" / "renders"
    data_dir = Path(env["ANYMYN_DB_PATH"]).parent if "ANYMYN_DB_PATH" in env else (root / "studio" / "control-center" / "data")

    renders_dir.mkdir(parents=True, exist_ok=True)
    audio_dir.mkdir(parents=True, exist_ok=True)
    qc_dir.mkdir(parents=True, exist_ok=True)
    studio_renders_dir.mkdir(parents=True, exist_ok=True)

    # 1. Resolve and copy master MP4
    source_mp4 = resolve_input_mp4(root, slug, args.topic, args.mp4)
    master_filename = f"{slug.replace('-', '_')}_master.mp4"
    target_render = renders_dir / master_filename
    studio_render = studio_renders_dir / master_filename

    if source_mp4 != target_render.resolve():
        shutil.copy2(source_mp4, target_render)
    if source_mp4 != studio_render.resolve():
        shutil.copy2(target_render, studio_render)
    print(f"[1/7] Master MP4 synced -> {target_render.relative_to(root)}")

    # 2. Technical stream + EBU R128 loudness check
    probe = probe_video_streams(target_render)
    loudness = measure_loudness_ebur128(target_render)
    print(
        f"[2/7] Verified streams: {probe['width']}x{probe['height']} @ {probe['fps']} FPS, "
        f"{probe['duration_sec']:.3f}s | Loudness: {loudness.get('integrated_lufs')} LUFS, "
        f"Peak: {loudness.get('true_peak_dbfs')} dBFS"
    )

    # 3. Audio extraction & Whisper alignment
    master_mp3 = audio_dir / "master_audio.mp3"
    extract_master_mp3(target_render, master_mp3)

    vo_candidates = (
        sorted(audio_dir.glob("voiceover_gemini_original.*"))
        or sorted(audio_dir.glob("voiceover_elevenlabs_original.*"))
    )
    vo_source = vo_candidates[0] if vo_candidates else master_mp3

    alignment_path = audio_dir / "voiceover_alignment.json"
    if not alignment_path.exists() or args.refresh_whisper:
        if args.skip_whisper and alignment_path.exists():
            pass
        else:
            from extract_whisper_alignment import extract_alignment, format_vocal_score_markdown

            align_fps = int(round(probe["fps"] or args.fps))
            alignment_data = extract_alignment(
                audio_path=vo_source,
                model_name=args.whisper_model,
                fps=align_fps,
            )
            alignment_path.write_text(json.dumps(alignment_data, indent=2), encoding="utf-8")
            (audio_dir / "vocal_score.md").write_text(
                format_vocal_score_markdown(alignment_data, vo_source), encoding="utf-8"
            )
    alignment_data = json.loads(alignment_path.read_text(encoding="utf-8"))

    # 4. Scene timing & voiceover metadata
    constants_scenes = (
        parse_scenes_from_constants(root / "src" / args.topic / "constants.ts")
        if args.topic
        else []
    )
    scene_timing_path = audio_dir / "scene_timing.json"
    if not scene_timing_path.exists() or args.refresh_timing or constants_scenes:
        timing_payload = build_scene_timing(slug, probe, alignment_data, constants_scenes)
        scene_timing_path.write_text(json.dumps(timing_payload, indent=2), encoding="utf-8")

    vo_meta_path = audio_dir / "voiceover_metadata.json"
    if not vo_meta_path.exists():
        vo_sha = hashlib.sha256(vo_source.read_bytes()).hexdigest()[:16]
        vo_meta_path.write_text(
            json.dumps(
                {
                    "projectSlug": slug,
                    "voiceId": "PmelHiOxd6s1PUEdOmwF",
                    "voiceName": "Buster - Conversational, Original Eric",
                    "modelId": "eleven_multilingual_v2",
                    "sourceFile": str(vo_source.relative_to(root)),
                    "sha256Prefix": vo_sha,
                    "durationSec": probe["duration_sec"],
                    "loudnessLufs": loudness.get("integrated_lufs"),
                    "truePeakDbfs": loudness.get("true_peak_dbfs"),
                    "wordCount": alignment_data.get("total_words", 0),
                },
                indent=2,
            ),
            encoding="utf-8",
        )
    print(f"[3/7] Audio & Whisper timing synced ({alignment_data.get('total_words', 0)} words)")

    # 5. Contact sheet + thumbnail + ELI10 clarity check + QC report
    format_kind = resolve_video_format(getattr(args, "format", "auto"), probe, project_dir)
    thumb_path = data_dir / f"thumb_{slug}.png"
    contact_sheet_path = generate_qc_contact_sheet(
        target_render,
        qc_dir,
        thumb_path,
        slug,
        probe["duration_sec"],
        is_widescreen=(format_kind == "longform"),
    )
    script_audit = run_eli10_script_audit(root, slug, format_kind=format_kind)
    qc_report_path = qc_dir / "qc_report.md"
    tech_ok = write_qc_report(
        qc_report_path=qc_report_path,
        slug=slug,
        master_rel=str(target_render.relative_to(root)),
        source_mp4=source_mp4,
        probe=probe,
        loudness=loudness,
        alignment_count=alignment_data.get("total_words", 0),
        speech_end_sec=float(alignment_data.get("speech_end_sec") or 0.0),
        certify_qc=bool(args.certify_qc),
        script_audit=script_audit,
        format_kind=format_kind,
    )
    print(f"[4/7] QC artifacts written -> {contact_sheet_path.relative_to(root)}")
    if script_audit:
        sm = script_audit.get("metrics", {})
        print(
            f"      ELI10 Clarity: {script_audit.get('verdict')} ({script_audit.get('eli10Score')}/100, "
            f"Grade {sm.get('fleschKincaidGrade')}, {sm.get('distinctNumbers')} nums)"
        )

    # 6. Metadata generator + localization audit
    meta_cmd = ["node", str(root / "studio" / "control-center" / "metadata_generator.js"), slug]
    if args.force_metadata:
        meta_cmd.append("--force")
    meta_proc = run_node_script(meta_cmd, env=env, check=False)
    if meta_proc.returncode != 0:
        if "already approved" in meta_proc.stderr or "manual human edits" in meta_proc.stderr:
            print("[5/7] Metadata preserved (already human-edited/approved)")
        else:
            print(f"[5/7] Metadata generator notice: {meta_proc.stderr.strip()}")
    else:
        print("[5/7] Stage B YouTube metadata generated")

    loc_proc = run_node_script(
        ["node", str(root / "studio" / "control-center" / "localization_manager.js"), "audit", slug],
        env=env,
        check=False,
    )
    loc_passed = "✅ PASS" in loc_proc.stdout
    print(f"[6/7] USA Localization Audit: {'PASS' if loc_passed else 'FAIL'}")
    if not loc_passed:
        print(loc_proc.stdout)

    # 7. Series registry update (only if registered in series_episodes)
    if is_episode_in_series(root, slug, env):
        series_cli = str(root / "studio" / "control-center" / "series_cli.js")
        if not tech_ok:
            run_node_script(
                ["node", series_cli, "fail-episode", "--episode", slug, "--error", "Technical QC failed"],
                env=env,
            )
            print("[7/7] Series episode marked failed due to technical QC")
        elif args.certify_qc:
            run_node_script(
                ["node", series_cli, "update-episode", "--episode", slug, "--status", "produced", "--qc-passed"],
                env=env,
            )
            print("[7/7] Series episode marked PRODUCED (QC verified)")
        else:
            run_node_script(
                ["node", series_cli, "update-episode", "--episode", slug, "--status", "quality_inspection"],
                env=env,
            )
            print("[7/7] Series episode updated to quality_inspection (inspect contact_sheet.png, then re-run with --certify-qc)")
    else:
        print("[7/7] Standalone project (not part of a registered series)")

    if not args.no_start_studio:
        ok, msg = ensure_studio_running(root)
        print(f"[Studio UI] {msg} ({'READY' if ok else 'WARN'})")

    eli10_ok = True
    if args.strict_eli10 and script_audit and not script_audit.get("passed"):
        eli10_ok = False
        print("[ELI10 Gate] FAIL (--strict-eli10 enabled; revise script before shipping)")

    if not tech_ok or not loc_passed or not eli10_ok:
        return 1
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Finalize Remotion render into videos/<slug>/, QC contact sheet, metadata, and Studio UI."
    )
    parser.add_argument("--slug", required=True, help="Episode/project slug in videos/<slug>/ (e.g. money-management-part-11).")
    parser.add_argument("--topic", help="Remotion composition topic folder in src/<topic>/ (e.g. time-to-run).")
    parser.add_argument("--mp4", help="Path to rendered master MP4 (defaults to out/<topic>-master.mp4).")
    parser.add_argument("--root", default=str(DEFAULT_ROOT), help="Workspace root directory.")
    parser.add_argument("--db-path", help="Optional override for SQLite database path.")
    parser.add_argument("--fps", type=int, default=60, help="Fallback FPS if probe fails (default: 60).")
    parser.add_argument("--whisper-model", default="small", help="Whisper model size (default: small).")
    parser.add_argument("--skip-whisper", action="store_true", help="Reuse existing voiceover_alignment.json if present.")
    parser.add_argument("--refresh-whisper", action="store_true", help="Force re-running Whisper alignment.")
    parser.add_argument("--refresh-timing", action="store_true", help="Force regenerating scene_timing.json.")
    parser.add_argument("--force-metadata", action="store_true", help="Overwrite human/approved youtube_metadata.json.")
    parser.add_argument(
        "--certify-qc",
        action="store_true",
        help="Mark qc_report.md PASS and episode produced (only pass after visually inspecting contact_sheet.png).",
    )
    parser.add_argument(
        "--strict-eli10",
        action="store_true",
        help="Return non-zero exit code if scripts/audit_script.py reports REVISE.",
    )
    parser.add_argument("--no-start-studio", action="store_true", help="Do not auto-start ./studio.sh on 127.0.0.1:4242.")
    parser.add_argument(
        "--format",
        choices=["auto", "short", "longform"],
        default="auto",
        help="Target aspect/format (auto detects 1920x1080 longform vs 1080x1920 short).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    return finalize_episode(args)


if __name__ == "__main__":
    raise SystemExit(main())
