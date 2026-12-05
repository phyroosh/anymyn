#!/usr/bin/env python3
"""
ANYMYN Master Audio Engine: Money Management Skills Part 3 (55.0s / 1,650 Frames @ 30 FPS)
Synthesizes a warm procedural cinematic score + word-synced tactile SFX hits,
sidechain-ducks under the human ElevenLabs Buster voiceover lead track,
and masters to broadcast standard -16.5 LUFS (-1.5 dBFS True Peak).
"""

import json
import math
import struct
import subprocess
import wave
from pathlib import Path

AUDIO_DIR = Path("/home/phyroosh/anymyn/videos/money-management-part-3/audio")
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

PUBLIC_AUDIO_DIR = Path("/home/phyroosh/anymyn/studio/animation-engine/public/audio/money-management-part-3")
PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VO_ORIGINAL = AUDIO_DIR / "voiceover_elevenlabs_original.mp3"
assert VO_ORIGINAL.exists(), f"Missing original voiceover: {VO_ORIGINAL}"

TOTAL_DURATION = 55.0  # 1,650 frames @ 30 FPS
SAMPLE_RATE = 48000


def generate_cinematic_score():
    total_samples = int(TOTAL_DURATION * SAMPLE_RATE)
    left = [0.0] * total_samples
    right = [0.0] * total_samples

    def add_tone(freq, start_t, dur, amp, pan=0.0, attack=0.08, decay=0.2, harmonic_amp=0.22):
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
                + 0.09 * math.sin(6 * math.pi * freq * t)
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
        fade_in = min(1.0, t / 1.0)
        fade_out = min(1.0, (TOTAL_DURATION - t) / 2.0)
        drone = (
            math.sin(2 * math.pi * 55.0 * t) * 0.040
            + math.sin(2 * math.pi * 110.0 * t) * 0.018
        ) * fade_in * fade_out
        left[i] += drone
        right[i] += drone

    # Scene 1 (0.000s - 5.200s): The Fragile Glass Tower (D minor intrigue)
    add_tone(146.83, 0.05, 5.0, 0.08, pan=-0.15, attack=0.08, decay=1.0)
    add_tone(174.61, 0.25, 4.8, 0.07, pan=0.15, attack=0.08, decay=1.0)
    add_tone(220.00, 0.45, 4.6, 0.06, pan=0.0, attack=0.08, decay=1.0)
    # Glass fracture crack and falling weight warning at 3.8s - 4.8s
    add_tone(64.0, 0.18, 0.40, 0.10, pan=0.0, attack=0.004, decay=0.35)
    add_tone(92.0, 4.20, 0.35, 0.12, pan=0.0, attack=0.003, decay=0.30)
    add_tone(1620.0, 4.35, 0.18, 0.035, pan=0.15, attack=0.002, decay=0.15, harmonic_amp=0.15)

    # Scene 2 (5.200s - 15.900s): The Forced Liquidation Trap (Urgent C minor tension)
    add_tone(98.00, 5.20, 10.5, 0.08, pan=0.0, attack=0.25, decay=1.2)
    add_tone(146.83, 5.45, 10.2, 0.07, pan=-0.2, attack=0.2, decay=1.2)
    add_tone(233.08, 5.75, 9.9, 0.06, pan=0.2, attack=0.2, decay=1.2)
    # Car breakdown / emergency impact at 7.10s
    add_tone(68.0, 7.10, 0.50, 0.12, pan=-0.1, attack=0.005, decay=0.45)
    # 36% Credit card terminal alert beep (9.80s)
    add_tone(920.0, 9.80, 0.12, 0.032, pan=-0.25, attack=0.002, decay=0.10)
    add_tone(1180.0, 9.95, 0.15, 0.035, pan=-0.25, attack=0.002, decay=0.12)
    # Distress sell downward market sweep (13.60s - 15.20s)
    add_sweep(640.0, 180.0, 13.60, 1.6, 0.055, pan=0.25)

    # Scene 3 (15.900s - 22.667s): The Hydraulic Buffer Vault (A Major clarity shift)
    add_tone(110.00, 15.90, 6.7, 0.085, pan=0.0, attack=0.25, decay=1.0)
    add_tone(164.81, 16.15, 6.4, 0.075, pan=-0.15, attack=0.2, decay=1.0)
    add_tone(277.18, 16.40, 6.1, 0.060, pan=0.15, attack=0.2, decay=1.0)
    # Mechanical plinth descending sweep + pneumatic latch at 17.5s & 21.8s ("shock absorber")
    add_sweep(240.0, 720.0, 17.50, 0.60, 0.050, pan=0.0)
    add_tone(58.0, 21.80, 0.65, 0.15, pan=0.0, attack=0.005, decay=0.60)
    add_tone(659.25, 21.85, 0.80, 0.035, pan=0.0, attack=0.005, decay=0.75, harmonic_amp=0.1)

    # Scene 4 (22.667s - 33.267s): The 3-Month Needs Rule (F/C warm pedagogical)
    add_tone(87.31, 22.67, 10.5, 0.085, pan=-0.1, attack=0.2, decay=1.2)
    add_tone(130.81, 22.90, 10.2, 0.075, pan=0.1, attack=0.2, decay=1.2)
    add_tone(220.00, 23.15, 9.9, 0.060, pan=0.0, attack=0.2, decay=1.2)
    # 3 rising liquid calibration chimes (Month 1, Month 2, Month 3)
    # 26.20s ("thirty thousand"), 28.50s ("multiply by three"), 30.80s ("ninety thousand")
    chimes = [
        (26.20, 523.25, -0.25),
        (28.50, 659.25, 0.00),
        (30.80, 783.99, 0.25)
    ]
    for t_c, f_c, pan_c in chimes:
        add_tone(64.0, t_c, 0.35, 0.11, pan=pan_c, attack=0.004, decay=0.30)
        add_tone(f_c, t_c + 0.02, 1.2, 0.035, pan=pan_c, attack=0.005, decay=1.1, harmonic_amp=0.1)

    # Scene 5 (33.267s - 43.367s): The Shock Absorbed (High-stakes impact & compression)
    add_tone(98.00, 33.27, 9.9, 0.09, pan=0.0, attack=0.2, decay=1.2)
    add_tone(146.83, 33.50, 9.6, 0.08, pan=-0.15, attack=0.2, decay=1.2)
    # Heavy kinetic impact on top plate at 35.80s ("unexpected shock")
    add_tone(52.0, 35.80, 0.85, 0.18, pan=0.0, attack=0.005, decay=0.80)
    add_tone(320.0, 35.82, 0.40, 0.06, pan=0.0, attack=0.004, decay=0.35)
    # Smooth pneumatic pressure release sweep (36.40s - 37.80s)
    add_sweep(540.0, 220.0, 36.40, 1.4, 0.045, pan=0.0)
    # Three decisive beats: Zero debt (39.10s), Zero panic (40.25s), untouched (41.60s)
    add_tone(62.0, 39.10, 0.35, 0.12, pan=-0.25, attack=0.004, decay=0.30)
    add_tone(73.42, 40.25, 0.35, 0.12, pan=0.0, attack=0.004, decay=0.30)
    add_tone(87.31, 41.60, 0.50, 0.14, pan=0.25, attack=0.004, decay=0.45)
    add_tone(1046.50, 41.62, 1.4, 0.038, pan=0.25, attack=0.006, decay=1.3, harmonic_amp=0.08)

    # Scene 6 (43.367s - 55.000s): Triumphant D Major Fortress Resolution
    add_tone(73.42, 43.37, 11.2, 0.11, pan=0.0, attack=0.25, decay=2.5)
    add_tone(110.00, 43.60, 10.9, 0.095, pan=-0.15, attack=0.2, decay=2.5)
    add_tone(146.83, 43.85, 10.6, 0.09, pan=0.15, attack=0.2, decay=2.5)
    add_tone(185.00, 44.10, 10.3, 0.08, pan=-0.2, attack=0.2, decay=2.5)
    add_tone(220.00, 44.35, 10.0, 0.08, pan=0.2, attack=0.2, decay=2.5)
    # Refill intake flow at 45.20s ("twelve thousand rupees a month")
    add_sweep(280.0, 680.0, 45.20, 1.2, 0.045, pan=0.0)
    # 8-month milestone seal (48.40s)
    add_tone(58.0, 48.40, 0.45, 0.13, pan=0.0, attack=0.004, decay=0.40)
    add_tone(880.0, 48.42, 1.2, 0.035, pan=0.0, attack=0.005, decay=1.1, harmonic_amp=0.08)
    # Monumental fortress crest stamp at 51.50s ("minor inconvenience")
    add_tone(52.0, 51.50, 2.2, 0.18, pan=0.0, attack=0.008, decay=2.1)
    for freq in [1174.66, 1479.98, 1760.00, 2349.32]:
        add_tone(freq, 51.58, 2.5, 0.036, pan=0.0, attack=0.01, decay=2.4, harmonic_amp=0.08)

    # Normalize score safely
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
    subprocess.run([
        "ffmpeg", "-y", "-i", str(raw_wav),
        "-af", "aecho=0.8:0.85:35:0.25",
        "-b:a", "192k", str(soundtrack_mp3)
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Rendered cinematic score to {soundtrack_mp3}")
    return soundtrack_mp3


def mix_master_audio(soundtrack_mp3):
    master_mp3 = AUDIO_DIR / "master_audio.mp3"
    public_master = PUBLIC_AUDIO_DIR / "master_audio.mp3"

    pre_mix_wav = AUDIO_DIR / "pre_mix.wav"
    filter_mix = (
        f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur={TOTAL_DURATION}[vo];"
        "[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.32[music];"
        "[music][vo]sidechaincompress=threshold=0.025:ratio=6:attack=25:release=320[ducked_music];"
        "[vo][ducked_music]amix=inputs=2:duration=longest:dropout_transition=2,aformat=channel_layouts=stereo[mixed]"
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

    # Pass 1: Measure loudness telemetry
    pass1 = subprocess.run([
        "ffmpeg", "-y", "-i", str(pre_mix_wav),
        "-af", "loudnorm=I=-16.5:TP=-1.5:LRA=6.0:print_format=json",
        "-f", "null", "-"
    ], check=True, stderr=subprocess.PIPE, text=True)

    json_start = pass1.stderr.rfind("{")
    json_end = pass1.stderr.rfind("}") + 1
    stats = json.loads(pass1.stderr[json_start:json_end])

    # Pass 2: Linear loudnorm to target -16.5 LUFS (-1.5 dBFS True Peak)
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

    subprocess.run(["cp", str(master_mp3), str(public_master)], check=True)
    print(f"Master audio written to {master_mp3} and {public_master}")

    proc = subprocess.run([
        "ffmpeg", "-i", str(master_mp3),
        "-filter:a", "ebur128=framelog=verbose",
        "-f", "null", "-"
    ], stderr=subprocess.PIPE, text=True)
    for line in proc.stderr.splitlines():
        if any(k in line for k in ("Integrated loudness", "Loudness range", "True peak", "I:", "LRA:", "Peak:")):
            print("  [QC Audio]:", line.strip())


if __name__ == "__main__":
    st_mp3 = generate_cinematic_score()
    mix_master_audio(st_mp3)
