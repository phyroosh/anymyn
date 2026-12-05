#!/usr/bin/env python3
"""
ANYMYN Master Audio Engine: Money Management Skills Part 2 (57.9s / 1,737 Frames @ 30 FPS)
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

AUDIO_DIR = Path("/home/phyroosh/anymyn/videos/money-management-part-2/audio")
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

PUBLIC_AUDIO_DIR = Path("/home/phyroosh/anymyn/studio/animation-engine/public/audio/money-management-part-2")
PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VO_ORIGINAL = AUDIO_DIR / "voiceover_elevenlabs_original.mp3"
assert VO_ORIGINAL.exists(), f"Missing original voiceover: {VO_ORIGINAL}"

TOTAL_DURATION = 57.9  # 1,737 frames @ 30 FPS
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
        fade_in = min(1.0, t / 1.2)
        fade_out = min(1.0, (TOTAL_DURATION - t) / 2.2)
        drone = (
            math.sin(2 * math.pi * 55.0 * t) * 0.042
            + math.sin(2 * math.pi * 110.0 * t) * 0.020
        ) * fade_in * fade_out
        left[i] += drone
        right[i] += drone

    # Scene 1 (0.000s - 4.400s): The Anti-Tracking Hook (D minor intrigue)
    add_tone(146.83, 0.05, 4.25, 0.08, pan=-0.15, attack=0.08, decay=1.0)
    add_tone(174.61, 0.25, 4.05, 0.07, pan=0.15, attack=0.08, decay=1.0)
    add_tone(220.00, 0.45, 3.85, 0.06, pan=0.0, attack=0.08, decay=1.0)
    # "worst thing" transient at 0.18s & structural fracture crack at 2.02s ("track every single rupee")
    add_tone(64.0, 0.18, 0.40, 0.11, pan=0.0, attack=0.004, decay=0.35)
    add_tone(92.0, 2.02, 0.35, 0.13, pan=0.0, attack=0.003, decay=0.32)
    add_tone(1480.0, 2.02, 0.14, 0.032, pan=0.12, attack=0.002, decay=0.12, harmonic_amp=0.12)

    # Scene 2 (4.400s - 18.500s): Decision Fatigue & Single-Pot Illusion
    add_tone(98.00, 4.40, 13.8, 0.075, pan=0.0, attack=0.25, decay=1.4)
    add_tone(146.83, 4.65, 13.5, 0.065, pan=-0.2, attack=0.2, decay=1.4)
    add_tone(233.08, 5.00, 13.2, 0.055, pan=0.2, attack=0.2, decay=1.4)
    # Mechanical tally clicks (4.78s - 8.10s) decelerating before "quit" (8.74s)
    tick_times = [4.80, 5.12, 5.46, 5.82, 6.22, 6.66, 7.18, 7.78]
    for idx_t, tt in enumerate(tick_times):
        add_tone(920.0 - idx_t * 35, tt, 0.045, 0.028, pan=(idx_t % 2 - 0.5) * 0.2, attack=0.002, decay=0.04)
    add_tone(62.0, 8.74, 0.65, 0.13, pan=0.0, attack=0.006, decay=0.60)  # "quit" drain drop
    # "balance lies to you" cautionary tone (13.72s) & casual dinner siphon (15.68s)
    add_tone(311.13, 13.72, 1.1, 0.035, pan=-0.15, attack=0.01, decay=1.0, harmonic_amp=0.1)
    add_sweep(520.0, 165.0, 15.68, 1.6, 0.05, pan=0.1)

    # Scene 3 (18.500s - 30.667s): The 3-Channel Brass Aqueduct (A Major clarity)
    add_tone(110.00, 18.50, 11.9, 0.08, pan=0.0, attack=0.25, decay=1.2)
    add_tone(164.81, 18.80, 11.6, 0.07, pan=-0.2, attack=0.2, decay=1.2)
    add_tone(277.18, 19.10, 11.3, 0.055, pan=0.2, attack=0.2, decay=1.2)
    # Aqueduct gate open at 21.04s ("split your paycheck")
    add_sweep(220.0, 780.0, 21.04, 0.50, 0.055, pan=0.0)
    # 3 crisp brass bucket snaps + ascending harmonic triad (50%, 30%, 20%)
    for t_b, freq_b, pan_b in [
        (24.90, 523.25, -0.35),   # 50% Needs
        (26.76, 659.25, 0.00),    # 30% Wants
        (28.54, 783.99, 0.35),    # 20% Future You
    ]:
        add_tone(68.0, t_b, 0.30, 0.12, pan=pan_b, attack=0.004, decay=0.26)
        add_tone(freq_b, t_b + 0.02, 1.2, 0.035, pan=pan_b, attack=0.006, decay=1.1, harmonic_amp=0.1)

    # Scene 4 (30.667s - 43.667s): Concrete 60k Split & Guilt-Free Zone (F/C warmth)
    add_tone(87.31, 30.67, 12.8, 0.085, pan=-0.1, attack=0.2, decay=1.2)
    add_tone(130.81, 30.90, 12.5, 0.075, pan=0.1, attack=0.2, decay=1.2)
    add_tone(220.00, 31.20, 12.2, 0.06, pan=0.0, attack=0.2, decay=1.2)
    # 30k Needs thud (32.88s)
    add_tone(58.0, 32.88, 0.6, 0.12, pan=-0.35, attack=0.006, decay=0.55)
    add_tone(440.0, 32.90, 0.8, 0.028, pan=-0.35, attack=0.006, decay=0.75)
    # 18k Guilt-Free crystal sparkle (35.30s & 38.20s)
    for idx_s, f_s in enumerate([1046.50, 1318.51, 1567.98]):
        add_tone(f_s, 35.30 + idx_s * 0.10, 1.3, 0.028, pan=0.0, attack=0.006, decay=1.2, harmonic_amp=0.08)
    add_tone(1318.51, 38.20, 1.4, 0.03, pan=0.0, attack=0.008, decay=1.3, harmonic_amp=0.08)
    # 12k Future vault bolt lock (42.14s)
    add_tone(54.0, 42.14, 0.9, 0.16, pan=0.35, attack=0.005, decay=0.85)
    add_tone(440.0, 42.16, 0.25, 0.05, pan=0.35, attack=0.004, decay=0.22)

    # Scene 5 (43.667s - 50.400s): The Built-In 50% Needs Warning Gauge
    add_tone(98.00, 43.67, 6.6, 0.085, pan=0.0, attack=0.2, decay=1.0)
    add_tone(146.83, 43.85, 6.4, 0.07, pan=-0.15, attack=0.2, decay=1.0)
    # Creep pressure sweep at 45.32s + clean two-tone amber warning chime at 48.30s
    add_sweep(240.0, 680.0, 45.32, 0.9, 0.045, pan=-0.25)
    add_tone(880.0, 48.30, 0.35, 0.036, pan=0.0, attack=0.005, decay=0.32, harmonic_amp=0.1)
    add_tone(1174.66, 48.46, 0.65, 0.036, pan=0.0, attack=0.005, decay=0.60, harmonic_amp=0.1)

    # Scene 6 (50.400s - 57.900s): Triumphant D Major Resolution & 3-Wall Lock
    add_tone(73.42, 50.40, 7.35, 0.11, pan=0.0, attack=0.25, decay=2.4)
    add_tone(110.00, 50.60, 7.15, 0.095, pan=-0.15, attack=0.2, decay=2.4)
    add_tone(146.83, 50.85, 6.90, 0.09, pan=0.15, attack=0.2, decay=2.4)
    add_tone(185.00, 51.10, 6.65, 0.08, pan=-0.2, attack=0.2, decay=2.4)
    add_tone(220.00, 51.35, 6.40, 0.08, pan=0.2, attack=0.2, decay=2.4)
    # Three clear wall locks (52.96s, 53.32s, 53.68s)
    for idx_w, (t_w, pan_w) in enumerate([(52.96, -0.30), (53.32, 0.00), (53.68, 0.30)]):
        add_tone(62.0, t_w, 0.35, 0.13, pan=pan_w, attack=0.004, decay=0.30)
        add_tone(587.33 + idx_w * 146.83, t_w + 0.01, 0.6, 0.03, pan=pan_w, attack=0.005, decay=0.55)
    # Monumental floor crest stamp at 55.50s ("let the buckets do the budgeting")
    add_tone(52.0, 55.50, 1.8, 0.18, pan=0.0, attack=0.008, decay=1.7)
    for freq in [1174.66, 1479.98, 1760.00, 2349.32]:
        add_tone(freq, 55.58, 2.2, 0.036, pan=0.0, attack=0.01, decay=2.1, harmonic_amp=0.08)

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
