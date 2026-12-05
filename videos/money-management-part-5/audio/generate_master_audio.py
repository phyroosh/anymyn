#!/usr/bin/env python3
"""
ANYMYN Master Audio Engine: Money Management Skills Part 5 (57.0s / 1,710 Frames @ 30 FPS)
Synthesizes a warm procedural cinematic score + word-synced tactile SFX hits,
sidechain-ducks under the Buster voiceover lead track,
and masters to broadcast standard -16.5 LUFS (-1.5 dBFS True Peak).
"""

import json
import math
import struct
import subprocess
import wave
from pathlib import Path

AUDIO_DIR = Path("/home/phyroosh/anymyn/videos/money-management-part-5/audio")
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

PUBLIC_AUDIO_DIR = Path("/home/phyroosh/anymyn/studio/animation-engine/public/audio/money-management-part-5")
PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VO_ORIGINAL = AUDIO_DIR / "voiceover_elevenlabs_original.mp3"
if not VO_ORIGINAL.exists():
    VO_ORIGINAL = AUDIO_DIR / "voiceover_elevenlabs_original.wav"

TOTAL_DURATION = 57.0  # 1,710 frames @ 30 FPS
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

    # 1. Warm Continuous Studio Sub Drone (55 Hz + 110 Hz)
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

    # Scene 1 (0.000s - 5.500s): The Safe Decay Hook (Vault Unlatch & Ice Chamber)
    add_tone(130.81, 0.05, 5.2, 0.08, pan=-0.15, attack=0.1, decay=0.8)
    add_tone(164.81, 0.25, 5.0, 0.07, pan=0.15, attack=0.1, decay=0.8)
    add_tone(196.00, 0.45, 4.8, 0.06, pan=0.0, attack=0.1, decay=0.8)
    # Heavy vault unlatch clunk at 1.8s ("safest place")
    add_tone(58.0, 1.80, 0.60, 0.15, pan=0.0, attack=0.005, decay=0.55)
    add_tone(780.0, 1.82, 0.80, 0.04, pan=0.1, attack=0.003, decay=0.75, harmonic_amp=0.2)
    # Metallic latch click at 3.9s ("never build wealth")
    add_tone(620.0, 3.90, 0.12, 0.035, pan=-0.2, attack=0.002, decay=0.10)
    add_tone(840.0, 4.05, 0.14, 0.038, pan=0.2, attack=0.002, decay=0.12)

    # Scene 2 (5.500s - 16.000s): The Melting Ice Block (Thermal Drip & Inflation Drag)
    add_tone(98.00, 5.50, 10.2, 0.08, pan=0.0, attack=0.25, decay=1.2)
    add_tone(146.83, 5.75, 9.9, 0.07, pan=-0.2, attack=0.2, decay=1.2)
    add_tone(220.00, 6.00, 9.6, 0.06, pan=0.2, attack=0.2, decay=1.2)
    # Solar shimmer sweep (7.2s - 9.0s: "emergency buffer is full")
    add_sweep(440.0, 880.0, 7.20, 1.8, 0.035, pan=0.1)
    # Water drop pings into brass tray (11.5s, 12.8s, 14.1s: "ice block silently melting")
    add_tone(1320.0, 11.50, 0.25, 0.032, pan=-0.15, attack=0.002, decay=0.22)
    add_tone(1480.0, 12.80, 0.25, 0.034, pan=0.15, attack=0.002, decay=0.22)
    add_tone(1180.0, 14.10, 0.30, 0.030, pan=0.0, attack=0.002, decay=0.25)
    # Real loss warning drop at 15.2s ("melting in the sun")
    add_tone(52.0, 15.20, 0.70, 0.14, pan=0.0, attack=0.005, decay=0.65)

    # Scene 3 (16.000s - 26.500s): The Stock Picking Casino (Volatile Candlestick Roulette)
    add_tone(110.00, 16.00, 10.2, 0.085, pan=0.0, attack=0.25, decay=1.0)
    add_tone(164.81, 16.25, 9.9, 0.075, pan=-0.15, attack=0.2, decay=1.0)
    add_tone(233.08, 16.50, 9.6, 0.065, pan=0.15, attack=0.2, decay=1.0)
    # Roulette wheel spin clicks (17.5s - 19.5s: "pick the next hot stock")
    for t_click in [17.5, 17.8, 18.1, 18.4, 18.7, 19.0, 19.4]:
        add_tone(920.0, t_click, 0.08, 0.025, pan=0.1, attack=0.002, decay=0.07)
    # Coin tumbling clatter at 22.0s ("Nine out of ten people")
    add_tone(780.0, 22.00, 0.18, 0.032, pan=-0.2, attack=0.002, decay=0.16)
    add_tone(640.0, 22.18, 0.20, 0.035, pan=0.2, attack=0.002, decay=0.18)
    add_tone(520.0, 22.35, 0.22, 0.038, pan=-0.1, attack=0.002, decay=0.20)
    # Discordant warning hit at 25.5s ("bad guesses, and panic")
    add_tone(49.0, 25.50, 0.85, 0.16, pan=0.0, attack=0.005, decay=0.80)

    # Scene 4 (26.500s - 38.000s): The Compound Engine (Flywheel Engagement & 500 Companies)
    add_tone(87.31, 26.50, 11.2, 0.09, pan=-0.1, attack=0.2, decay=1.2)
    add_tone(130.81, 26.75, 10.9, 0.08, pan=0.1, attack=0.2, decay=1.2)
    add_tone(220.00, 27.00, 10.6, 0.065, pan=0.0, attack=0.2, decay=1.2)
    # Heavy brass gear engagement lock at 28.2s ("buy the entire economy")
    add_tone(62.0, 28.20, 0.50, 0.15, pan=0.0, attack=0.004, decay=0.45)
    add_tone(659.25, 28.22, 1.2, 0.038, pan=0.0, attack=0.005, decay=1.1, harmonic_amp=0.15)
    # Harmonious flywheel rotation sweep at 33.0s ("top five hundred companies")
    add_sweep(280.0, 720.0, 33.00, 2.2, 0.045, pan=0.0)
    add_tone(880.0, 35.20, 1.0, 0.032, pan=0.2, attack=0.01, decay=0.9, harmonic_amp=0.1)

    # Scene 5 (38.000s - 49.500s): The Hundred-Thousand Dollar Payoff (Triumphant Mathematical Surge)
    add_tone(98.00, 38.00, 11.2, 0.095, pan=0.0, attack=0.2, decay=1.5)
    add_tone(146.83, 38.25, 10.9, 0.085, pan=-0.15, attack=0.2, decay=1.5)
    add_tone(220.00, 38.50, 10.6, 0.075, pan=0.15, attack=0.2, decay=1.5)
    # Savings monthly transfer chime at 40.5s ("five hundred dollars")
    add_tone(587.33, 40.50, 1.2, 0.035, pan=-0.2, attack=0.005, decay=1.1)
    # Monumental $100K+ victory chord at 45.5s ("over one hundred thousand dollars")
    add_tone(48.0, 45.50, 3.0, 0.18, pan=0.0, attack=0.008, decay=2.8)
    for freq in [523.25, 659.25, 783.99, 1046.50, 1318.51]:
        add_tone(freq, 45.55, 3.2, 0.036, pan=0.0, attack=0.01, decay=3.0, harmonic_amp=0.1)

    # Scene 6 (49.500s - 57.000s): Master Fortress Seal & Harmonic Resolution
    add_tone(73.42, 49.50, 7.5, 0.11, pan=0.0, attack=0.25, decay=2.5)
    add_tone(110.00, 49.75, 7.2, 0.095, pan=-0.15, attack=0.2, decay=2.5)
    add_tone(146.83, 50.00, 6.9, 0.09, pan=0.15, attack=0.2, decay=2.5)
    add_tone(185.00, 50.25, 6.6, 0.08, pan=-0.2, attack=0.2, decay=2.5)
    add_tone(220.00, 50.50, 6.3, 0.08, pan=0.2, attack=0.2, decay=2.5)
    # Architectural seal lock snap at 51.5s ("compounding do the heavy lifting")
    add_tone(55.0, 51.50, 0.60, 0.16, pan=0.0, attack=0.004, decay=0.55)
    add_tone(880.0, 51.52, 1.6, 0.038, pan=0.0, attack=0.005, decay=1.5, harmonic_amp=0.08)
    # Resolving warm chord decay at 54.0s - 57.0s
    for freq in [587.33, 739.99, 880.00, 1174.66]:
        add_tone(freq, 54.00, 2.8, 0.032, pan=0.0, attack=0.02, decay=2.6, harmonic_amp=0.06)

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

    if not VO_ORIGINAL.exists():
        print(f"Waiting for voiceover file at {VO_ORIGINAL}. Standalone score generated.")
        return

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
