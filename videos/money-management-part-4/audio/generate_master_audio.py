#!/usr/bin/env python3
"""
ANYMYN Master Audio Engine: Money Management Skills Part 4 (55.5s / 1,665 Frames @ 30 FPS)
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

AUDIO_DIR = Path("/home/phyroosh/anymyn/videos/money-management-part-4/audio")
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

PUBLIC_AUDIO_DIR = Path("/home/phyroosh/anymyn/studio/animation-engine/public/audio/money-management-part-4")
PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VO_ORIGINAL = AUDIO_DIR / "voiceover_elevenlabs_original.mp3"
assert VO_ORIGINAL.exists(), f"Missing original voiceover: {VO_ORIGINAL}"

TOTAL_DURATION = 55.5  # 1,665 frames @ 30 FPS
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

    # Scene 1 (0.000s - 5.000s): The Golden Trap (D minor intrigue)
    add_tone(146.83, 0.05, 4.8, 0.08, pan=-0.15, attack=0.08, decay=0.8)
    add_tone(174.61, 0.25, 4.6, 0.07, pan=0.15, attack=0.08, decay=0.8)
    add_tone(220.00, 0.45, 4.4, 0.06, pan=0.0, attack=0.08, decay=0.8)
    # Heavy coin drop impact at 2.1s ("twenty thousand rupee raise")
    add_tone(64.0, 2.10, 0.50, 0.14, pan=0.0, attack=0.004, decay=0.45)
    add_tone(880.0, 2.12, 0.80, 0.04, pan=0.1, attack=0.003, decay=0.75, harmonic_amp=0.2)
    # Ratchet click lock at 4.2s ("mistake you ever make")
    add_tone(520.0, 4.20, 0.12, 0.035, pan=-0.2, attack=0.002, decay=0.10)
    add_tone(680.0, 4.35, 0.14, 0.038, pan=0.2, attack=0.002, decay=0.12)

    # Scene 2 (5.000s - 16.333s): The Upward Ratchet (Expanding tension)
    add_tone(98.00, 5.00, 11.0, 0.08, pan=0.0, attack=0.25, decay=1.2)
    add_tone(146.83, 5.25, 10.7, 0.07, pan=-0.2, attack=0.2, decay=1.2)
    add_tone(233.08, 5.50, 10.4, 0.06, pan=0.2, attack=0.2, decay=1.2)
    # Rising salary fluid sweep (6.80s - 8.20s: "sixty thousand to eighty thousand")
    add_sweep(220.0, 660.0, 6.80, 1.4, 0.048, pan=0.0)
    add_tone(659.25, 8.20, 0.70, 0.035, pan=0.0, attack=0.005, decay=0.65)
    # Swelling amber expense absorption sweep (12.50s - 15.00s: "silently expand until every single new rupee is gone")
    add_sweep(320.0, 180.0, 12.50, 2.5, 0.052, pan=0.15)
    add_tone(58.0, 15.80, 0.60, 0.13, pan=0.0, attack=0.005, decay=0.55)

    # Scene 3 (16.333s - 26.667s): The Phantom Fragility (Cautionary tension)
    add_tone(110.00, 16.33, 10.0, 0.085, pan=0.0, attack=0.25, decay=1.0)
    add_tone(164.81, 16.55, 9.8, 0.075, pan=-0.15, attack=0.2, decay=1.0)
    add_tone(246.94, 16.80, 9.5, 0.060, pan=0.15, attack=0.2, decay=1.0)
    # Emergency buffer resonance at 18.0s ("Part Three")
    add_tone(73.42, 18.00, 0.50, 0.12, pan=0.0, attack=0.005, decay=0.45)
    # Needle rewind warning tick at 21.5s ("barely two months")
    add_tone(980.0, 21.50, 0.15, 0.032, pan=-0.2, attack=0.002, decay=0.12)
    add_tone(780.0, 21.70, 0.18, 0.035, pan=0.2, attack=0.002, decay=0.15)
    # Low alert hit at 25.8s ("less safe")
    add_tone(52.0, 25.80, 0.80, 0.16, pan=0.0, attack=0.005, decay=0.75)

    # Scene 4 (26.667s - 36.667s): The Fifty Percent Raise Rule (Resolution & Balance)
    add_tone(87.31, 26.67, 9.8, 0.09, pan=-0.1, attack=0.2, decay=1.2)
    add_tone(130.81, 26.90, 9.5, 0.08, pan=0.1, attack=0.2, decay=1.2)
    add_tone(220.00, 27.15, 9.2, 0.065, pan=0.0, attack=0.2, decay=1.2)
    # Brass splitter lock at 28.5s ("fifty percent raise rule")
    add_tone(62.0, 28.50, 0.45, 0.13, pan=0.0, attack=0.004, decay=0.40)
    add_tone(587.33, 28.52, 1.2, 0.036, pan=0.0, attack=0.005, decay=1.1, harmonic_amp=0.12)
    # Clean bifurcated flow split sweep at 32.5s ("half into Future You, half to upgrade your lifestyle")
    add_sweep(340.0, 780.0, 32.50, 1.8, 0.045, pan=-0.2)
    add_sweep(340.0, 520.0, 32.50, 1.8, 0.045, pan=0.2)

    # Scene 5 (36.667s - 47.900s): The Eight Lakh Payoff (Triumphant mathematical acceleration)
    add_tone(98.00, 36.67, 11.0, 0.095, pan=0.0, attack=0.2, decay=1.5)
    add_tone(146.83, 36.90, 10.7, 0.085, pan=-0.15, attack=0.2, decay=1.5)
    add_tone(220.00, 37.15, 10.4, 0.075, pan=0.15, attack=0.2, decay=1.5)
    # Lifestyle upgrade chime at 39.5s ("completely guilt-free")
    add_tone(659.25, 39.50, 1.2, 0.035, pan=0.2, attack=0.005, decay=1.1)
    # Savings boost rumble at 42.0s ("twenty-two thousand a month")
    add_tone(55.0, 42.00, 0.60, 0.14, pan=-0.2, attack=0.005, decay=0.55)
    # Monumental +8 Lakh payoff reveal chord at 45.2s ("extra eight lakh rupees in five years")
    add_tone(48.0, 45.20, 2.5, 0.18, pan=0.0, attack=0.008, decay=2.4)
    for freq in [523.25, 659.25, 783.99, 1046.50]:
        add_tone(freq, 45.25, 2.8, 0.035, pan=0.0, attack=0.01, decay=2.6, harmonic_amp=0.1)

    # Scene 6 (47.900s - 55.500s): Triumphant Fortress Resolution & Harmonic Decay
    add_tone(73.42, 47.90, 7.5, 0.11, pan=0.0, attack=0.25, decay=2.5)
    add_tone(110.00, 48.15, 7.2, 0.095, pan=-0.15, attack=0.2, decay=2.5)
    add_tone(146.83, 48.40, 6.9, 0.09, pan=0.15, attack=0.2, decay=2.5)
    add_tone(185.00, 48.65, 6.6, 0.08, pan=-0.2, attack=0.2, decay=2.5)
    add_tone(220.00, 48.90, 6.3, 0.08, pan=0.2, attack=0.2, decay=2.5)
    # Interlocking fortress seal snap at 50.8s ("Split every raise in half")
    add_tone(52.0, 50.80, 0.50, 0.16, pan=0.0, attack=0.004, decay=0.45)
    add_tone(880.0, 50.82, 1.4, 0.036, pan=0.0, attack=0.005, decay=1.3, harmonic_amp=0.08)
    # Warm harmonic resolution at 53.5s - 55.5s ("let your future grow with you")
    for freq in [587.33, 739.99, 880.00, 1174.66]:
        add_tone(freq, 53.50, 2.0, 0.032, pan=0.0, attack=0.02, decay=1.9, harmonic_amp=0.06)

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
