#!/usr/bin/env python3
"""
ANYMYN Master Audio Engine: Money Management Skills Part 1 (69.5s / 2,085 Frames @ 30 FPS)
Synthesizes a warm procedural cinematic score + synchronized tactile SFX hits,
sidechain-ducks under the human ElevenLabs Roger voiceover lead track,
and masters to broadcast standard -16.5 LUFS (-1.5 dBFS True Peak).
"""

import json
import math
import struct
import subprocess
import wave
from pathlib import Path

AUDIO_DIR = Path("videos/money-management-part-1/audio")
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

PUBLIC_AUDIO_DIR = Path("studio/animation-engine/public/audio/money-management-part-1")
PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VO_ORIGINAL = AUDIO_DIR / "voiceover_elevenlabs_original.mp3"
assert VO_ORIGINAL.exists(), f"Missing original voiceover: {VO_ORIGINAL}"

TOTAL_DURATION = 69.5  # 2,085 frames @ 30 FPS
SAMPLE_RATE = 48000


def generate_cinematic_score():
    total_samples = int(TOTAL_DURATION * SAMPLE_RATE)
    left = [0.0] * total_samples
    right = [0.0] * total_samples

    def add_tone(freq, start_t, dur, amp, pan=0.0, attack=0.1, decay=0.2, harmonic_amp=0.25):
        start_idx = int(start_t * SAMPLE_RATE)
        num_s = int(dur * SAMPLE_RATE)
        for i in range(num_s):
            idx = start_idx + i
            if idx < 0 or idx >= total_samples:
                continue
            t = i / SAMPLE_RATE
            if t < attack:
                env = t / max(attack, 1e-6)
            elif t > dur - decay:
                env = max(0.0, (dur - t) / max(decay, 1e-6))
            else:
                env = 1.0

            sig = (
                math.sin(2 * math.pi * freq * t)
                + harmonic_amp * math.sin(4 * math.pi * freq * t)
                + 0.10 * math.sin(6 * math.pi * freq * t)
            ) * amp * env

            left_gain = math.sqrt(0.5 * (1.0 - pan))
            right_gain = math.sqrt(0.5 * (1.0 + pan))
            left[idx] += sig * left_gain
            right[idx] += sig * right_gain

    def add_sweep(f_start, f_end, start_t, dur, amp, pan=0.0):
        start_idx = int(start_t * SAMPLE_RATE)
        num_s = int(dur * SAMPLE_RATE)
        phase = 0.0
        for i in range(num_s):
            idx = start_idx + i
            if idx < 0 or idx >= total_samples:
                continue
            p = i / max(num_s, 1)
            freq = f_start + (f_end - f_start) * (p * p)
            phase += 2 * math.pi * freq / SAMPLE_RATE
            env = math.sin(math.pi * p)
            sig = math.sin(phase) * amp * env
            left_gain = math.sqrt(0.5 * (1.0 - pan))
            right_gain = math.sqrt(0.5 * (1.0 + pan))
            left[idx] += sig * left_gain
            right[idx] += sig * right_gain

    # 1. Warm Continuous Sub Drone (55 Hz + 110 Hz)
    for i in range(total_samples):
        t = i / SAMPLE_RATE
        fade_in = min(1.0, t / 1.8)
        fade_out = min(1.0, (TOTAL_DURATION - t) / 2.5)
        drone = (
            math.sin(2 * math.pi * 55.0 * t) * 0.045
            + math.sin(2 * math.pi * 110.0 * t) * 0.022
        ) * fade_in * fade_out
        left[i] += drone
        right[i] += drone

    # Scene 1 (0.0s - 7.333s): The Broken Formula (D minor intrigue)
    add_tone(146.83, 0.1, 7.0, 0.08, pan=-0.15, attack=0.1, decay=1.8)
    add_tone(174.61, 0.4, 6.7, 0.07, pan=0.15, attack=0.1, decay=1.8)
    add_tone(220.00, 0.7, 6.4, 0.06, pan=0.0, attack=0.1, decay=1.8)
    # Hollow empty coin dish clatter at "saving whatever is left" (t = 4.35s)
    add_tone(65.0, 4.35, 0.6, 0.12, pan=0.0, attack=0.005, decay=0.55)
    add_tone(1174.66, 4.38, 0.45, 0.03, pan=0.15, attack=0.004, decay=0.42, harmonic_amp=0.15)

    # Scene 2 (7.333s - 25.0s): The Leftover Trap & Calendar Ring
    add_tone(98.00, 7.33, 17.2, 0.075, pan=0.0, attack=0.3, decay=1.8)
    add_tone(146.83, 7.6, 16.9, 0.065, pan=-0.2, attack=0.2, decay=1.8)
    add_tone(233.08, 8.0, 16.5, 0.055, pan=0.2, attack=0.2, decay=1.8)
    # 50k stack drop at t = 8.50s
    add_tone(60.0, 8.50, 0.8, 0.14, pan=0.0, attack=0.008, decay=0.75)
    # Three outgoing leaks: Rent (10.50s), Groceries (11.54s), Everyday life (12.64s)
    for t_leak, pan_l, freq_l in [(10.50, -0.25, 420.0), (11.54, 0.25, 380.0), (12.64, -0.1, 340.0)]:
        add_tone(freq_l, t_leak, 0.16, 0.045, pan=pan_l, attack=0.005, decay=0.14)
        add_tone(70.0, t_leak, 0.35, 0.09, pan=pan_l, attack=0.005, decay=0.30)
    # Calendar ticks approaching day 28 (16.5s - 18.0s)
    for idx_tick in range(5):
        add_tone(880.0 + idx_tick * 40, 16.4 + idx_tick * 0.22, 0.06, 0.025, pan=0.0, attack=0.002, decay=0.05)
    # Single lonely coin remaining at t = 18.74s ("1500 rupees left")
    add_tone(1318.51, 18.74, 1.2, 0.035, pan=0.1, attack=0.004, decay=1.1, harmonic_amp=0.1)

    # Scene 3 (25.0s - 34.8s): The Golden Inversion
    add_tone(82.41, 25.0, 9.5, 0.08, pan=0.0, attack=0.25, decay=1.5)
    add_tone(123.47, 25.3, 9.2, 0.07, pan=-0.15, attack=0.2, decay=1.5)
    add_tone(196.00, 25.6, 8.9, 0.065, pan=0.15, attack=0.2, decay=1.5)
    # Mechanical ratchet flip at t = 27.56s ("reversing that order")
    add_sweep(180.0, 620.0, 27.56, 0.45, 0.06, pan=0.0)
    add_tone(65.0, 28.05, 0.9, 0.15, pan=0.0, attack=0.005, decay=0.85)
    # Golden lock chord at t = 32.26s ("spend what is left after saving")
    for freq in [1174.66, 1479.98, 1760.00]:
        add_tone(freq, 32.26, 2.0, 0.03, pan=0.05, attack=0.01, decay=1.8, harmonic_amp=0.08)

    # Scene 4 (34.8s - 47.0s): The 9:00 AM Automated Split (A Major crisp engineering)
    add_tone(110.00, 34.8, 12.0, 0.08, pan=0.0, attack=0.25, decay=1.5)
    add_tone(164.81, 35.1, 11.7, 0.07, pan=-0.2, attack=0.2, decay=1.5)
    add_tone(277.18, 35.4, 11.4, 0.055, pan=0.2, attack=0.2, decay=1.5)
    # Intake chime at t = 36.0s ("50,000 arrives on day one")
    add_tone(880.0, 36.0, 0.7, 0.03, pan=0.0, attack=0.005, decay=0.65)
    # Pneumatic diverter sweep at t = 39.0s ("automatic transfer moves 20%")
    add_sweep(260.0, 920.0, 39.0, 0.55, 0.055, pan=-0.25)
    # Vault lock bolt thud at t = 43.86s ("separate wealth vault")
    add_tone(55.0, 43.86, 1.1, 0.16, pan=-0.2, attack=0.005, decay=1.0)
    add_tone(440.0, 43.88, 0.22, 0.055, pan=-0.2, attack=0.004, decay=0.2)

    # Scene 5 (47.0s - 60.1s): The Dual Vaults & 6.67x Divergence
    add_tone(87.31, 47.0, 6.2, 0.085, pan=-0.1, attack=0.2, decay=1.2)
    add_tone(130.81, 47.2, 6.0, 0.075, pan=0.1, attack=0.2, decay=1.2)
    add_tone(98.00, 53.5, 6.4, 0.095, pan=0.0, attack=0.2, decay=1.4)
    add_tone(146.83, 53.7, 6.2, 0.08, pan=-0.15, attack=0.2, decay=1.4)
    add_tone(246.94, 53.9, 6.0, 0.07, pan=0.15, attack=0.2, decay=1.4)
    # Ascending golden chime ladder on "builds 120,000 rupees" (t = 57.34s)
    for idx_c, freq in enumerate([1046.50, 1318.51, 1567.98, 2093.00]):
        add_tone(freq, 57.34 + idx_c * 0.16, 1.8, 0.032, pan=0.15, attack=0.008, decay=1.6, harmonic_amp=0.1)
    add_tone(55.0, 57.34, 1.8, 0.14, pan=0.15, attack=0.01, decay=1.7)

    # Scene 6 (60.1s - 69.5s): Triumphant D Major Resolution
    add_tone(73.42, 60.1, 9.2, 0.11, pan=0.0, attack=0.3, decay=3.0)
    add_tone(110.00, 60.3, 9.0, 0.095, pan=-0.15, attack=0.2, decay=3.0)
    add_tone(146.83, 60.6, 8.7, 0.09, pan=0.15, attack=0.2, decay=3.0)
    add_tone(185.00, 60.9, 8.4, 0.08, pan=-0.2, attack=0.2, decay=3.0)
    add_tone(220.00, 61.2, 8.1, 0.08, pan=0.2, attack=0.2, decay=3.0)
    # Monumental gold stamp impact at t = 65.00s ("Pay yourself first")
    add_tone(52.0, 65.00, 1.8, 0.18, pan=0.0, attack=0.008, decay=1.7)
    for freq in [1174.66, 1479.98, 1760.00, 2349.32]:
        add_tone(freq, 65.08, 3.6, 0.038, pan=0.0, attack=0.01, decay=3.4, harmonic_amp=0.08)

    # Normalize score to prevent clipping
    max_val = max(max(abs(x) for x in left), max(abs(y) for y in right), 0.001)
    scale = min(0.70 / max_val, 1.0)

    raw_wav = AUDIO_DIR / "soundtrack_raw.wav"
    with wave.open(str(raw_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for i in range(total_samples):
            l_sample = int(max(-32767, min(32767, left[i] * scale * 32767)))
            r_sample = int(max(-32767, min(32767, right[i] * scale * 32767)))
            frames.extend(struct.pack("<hh", l_sample, r_sample))
        wf.writeframes(frames)

    soundtrack_mp3 = AUDIO_DIR / "soundtrack_master.mp3"
    cmd = [
        "ffmpeg", "-y", "-i", str(raw_wav),
        "-af", "aecho=0.8:0.85:35:0.25",
        "-b:a", "192k", str(soundtrack_mp3)
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Rendered cinematic score to {soundtrack_mp3}")
    return soundtrack_mp3


def mix_master_audio(soundtrack_mp3):
    master_mp3 = AUDIO_DIR / "master_audio.mp3"
    public_master = PUBLIC_AUDIO_DIR / "master_audio.mp3"

    # Pad VO track out to exact TOTAL_DURATION (69.5s) using apad,
    # duck soundtrack (-12dB) under speech via sidechaincompress,
    # and run 2-pass EBU R128 loudness normalization to hit exact -16.5 LUFS (-1.5 dBFS True Peak).
    pre_mix_wav = AUDIO_DIR / "pre_mix.wav"
    filter_mix = (
        f"[0:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={TOTAL_DURATION}[vo];"
        "[1:a]volume=0.32[music];"
        "[music][vo]sidechaincompress=threshold=0.025:ratio=6:attack=25:release=320[ducked_music];"
        "[vo][ducked_music]amix=inputs=2:duration=longest:dropout_transition=2[mixed]"
    )

    subprocess.run([
        "ffmpeg", "-y",
        "-i", str(VO_ORIGINAL),
        "-i", str(soundtrack_mp3),
        "-filter_complex", filter_mix,
        "-map", "[mixed]",
        "-t", str(TOTAL_DURATION),
        str(pre_mix_wav)
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # Pass 1: Measure exact loudness telemetry
    pass1 = subprocess.run([
        "ffmpeg", "-y", "-i", str(pre_mix_wav),
        "-af", "loudnorm=I=-16.5:TP=-1.5:LRA=6.0:print_format=json",
        "-f", "null", "-"
    ], check=True, stderr=subprocess.PIPE, text=True)

    json_start = pass1.stderr.rfind("{")
    json_end = pass1.stderr.rfind("}") + 1
    stats = json.loads(pass1.stderr[json_start:json_end])

    # Pass 2: Apply exact linear/dynamic loudnorm offset
    norm_filter = (
        f"loudnorm=I=-16.5:TP=-1.5:LRA=6.0:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )

    subprocess.run([
        "ffmpeg", "-y", "-i", str(pre_mix_wav),
        "-af", norm_filter,
        "-ar", "48000", "-b:a", "256k",
        str(master_mp3)
    ], check=True, stderr=subprocess.PIPE, text=True)

    if pre_mix_wav.exists():
        pre_mix_wav.unlink()

    # Mirror to public audio dir for Remotion
    subprocess.run(["cp", str(master_mp3), str(public_master)], check=True)
    print(f"Master audio written to {master_mp3} and {public_master}")

    # Verify loudness with ebur128
    ebur_cmd = [
        "ffmpeg", "-i", str(master_mp3),
        "-filter:a", "ebur128=framelog=verbose",
        "-f", "null", "-"
    ]
    proc = subprocess.run(ebur_cmd, stderr=subprocess.PIPE, text=True)
    for line in proc.stderr.splitlines():
        if "Integrated loudness" in line or "Loudness range" in line or "True peak" in line or "I:" in line or "LRA:" in line or "Peak:" in line:
            print("  [QC Audio]:", line.strip())


if __name__ == "__main__":
    st_mp3 = generate_cinematic_score()
    mix_master_audio(st_mp3)
