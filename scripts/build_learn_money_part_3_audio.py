#!/usr/bin/env python3
"""
Smart Audio Engineering for learn-money-part-3:
"Learn Money Like a Baby — Part 3: How Stocks Actually Work (The Ice-Cream-Slice Trick)"
Outputs public/audio/learn-money-part-3/master_audio.wav & .mp3 at -13.5 LUFS.
"""

import os
import subprocess
import sys
from math import gcd
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 71.80  # 4,308 frames @ 60 FPS (70.06s speech end + 1.74s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/learn-money-part-3"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/learn-money-part-3/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/learn-money-part-3/audio/voiceover_gemini_raw.wav"

if not os.path.exists(raw_wav_path):
    subprocess.run(
        ["ffmpeg", "-y", "-i", raw_mp3_path, "-ar", str(sample_rate), "-ac", "1", raw_wav_path],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

raw_audio, raw_sr = sf.read(raw_wav_path, dtype="float32")
if raw_audio.ndim > 1:
    raw_audio = np.mean(raw_audio, axis=1)

if raw_sr != sample_rate:
    g = gcd(sample_rate, raw_sr)
    resampled_voice = scipy.signal.resample_poly(raw_audio, sample_rate // g, raw_sr // g).astype(np.float32)
else:
    resampled_voice = raw_audio.astype(np.float32)

aligned_voice = np.zeros(total_samples, dtype=np.float32)
copy_len = min(len(resampled_voice), total_samples)
aligned_voice[:copy_len] = resampled_voice[:copy_len]

# Warm plate reverb decay tail on final word "out." (69.60s -> 71.45s)
reverb_start = int(69.60 * sample_rate)
reverb_end = min(total_samples, int(71.45 * sample_rate))
tail_slice_end = min(total_samples, int(70.12 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(max(0, reverb_end - reverb_start), dtype=np.float32)

delays = [
    int(0.036 * sample_rate),
    int(0.074 * sample_rate),
    int(0.120 * sample_rate),
    int(0.178 * sample_rate),
    int(0.250 * sample_rate),
    int(0.350 * sample_rate),
]
decays = [0.68, 0.52, 0.38, 0.26, 0.17, 0.09]
for d, g_val in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g_val * 0.38

if len(reverb_tail) > 0:
    reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
    aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.42

voice_wav_path = os.path.join(out_dir, "voiceover_aligned.wav")
sf.write(voice_wav_path, aligned_voice, sample_rate)
print(f"Saved aligned 44.1kHz voiceover ({total_duration:.2f}s) -> {voice_wav_path}")


def apply_fades(arr, fade_len=240):
    if len(arr) < fade_len * 2:
        return arr
    t = np.linspace(0, np.pi, fade_len)
    fade_in = 0.5 * (1 - np.cos(t))
    fade_out = 0.5 * (1 + np.cos(t))
    res = arr.copy()
    res[:fade_len] *= fade_in
    res[-fade_len:] *= fade_out
    return res


# ==============================================================================
# MUSIC BED: 96 BPM Bright Warm Felt-Rhodes Groove (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
# ==============================================================================
np.random.seed(403)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.25 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.08 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.14 * np.sin(2 * np.pi * freq * 7.01 * t) * np.exp(-t * 24.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.72)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2050 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_pad_chord(notes, start_time, dur_time, vel=0.38):
    for midi_note, pan in notes:
        freq = 440.0 * (2.0 ** ((midi_note - 69) / 12.0))
        tone = apply_fades(generate_rhodes_tone(freq, dur_time, vel), fade_len=int(0.08 * sample_rate))
        idx_start = int(start_time * sample_rate)
        idx_end = min(total_samples, idx_start + len(tone))
        actual_len = idx_end - idx_start
        if actual_len <= 0:
            continue
        left_gain = np.cos((pan + 1) * np.pi / 4)
        right_gain = np.sin((pan + 1) * np.pi / 4)
        music_left[idx_start:idx_end] += tone[:actual_len] * left_gain
        music_right[idx_start:idx_end] += tone[:actual_len] * right_gain


chords = [
    [(53, -0.4), (57, 0.3), (60, -0.2), (64, 0.4), (69, 0.0)],  # Fmaj7
    [(50, -0.5), (57, 0.2), (60, -0.3), (64, 0.3), (69, 0.1)],  # Dm9
    [(46, -0.4), (53, 0.4), (57, -0.2), (62, 0.2), (65, -0.1)], # Bbmaj7
    [(48, -0.3), (55, 0.3), (57, -0.4), (60, 0.2), (64, 0.1)],  # C6
]

chord_dur = 60.0 / 96.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.50, vel=0.38)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [87.31, 73.42, 58.27, 65.41]  # F2, D2, Bb1, C2
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.17 * np.sin(2 * np.pi * freq * t) + 0.05 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.58
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.58
    bass_t += chord_dur
    b_idx += 1

fade_out_samples = int(1.6 * sample_rate)
music_left[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)
music_right[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)


# ==============================================================================
# SFX & TRANSITION FOLEY (Locked to Real Whisper Timestamps & Breath Pauses)
# ==============================================================================
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)


def add_transient(sig_l, sig_r, t_sec, gain=1.0):
    idx = int(t_sec * sample_rate)
    if idx < 0 or idx >= total_samples:
        return
    end = min(total_samples, idx + len(sig_l))
    length = end - idx
    if length > 0:
        sfx_left[idx:end] += sig_l[:length] * gain
        sfx_right[idx:end] += sig_r[:length] * gain


def gen_sub_bass_thud(dur=0.40, f0=118, f1=34, amp=0.86):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = f0 * np.exp(-t * 14.0) + f1
    phase = 2 * np.pi * np.cumsum(freq) / sample_rate
    sig = np.sin(phase) * np.exp(-t * 9.5) * amp
    sig = apply_fades(sig, fade_len=60)
    return sig, sig


def gen_metallic_tick(dur=0.06, freq=3800):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 1.47 * t)) * np.exp(-t * 95.0) * 0.45
    return sig, sig * 0.9


def gen_directional_whoosh(dur=0.20, pan_dir="left_to_right"):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n)
    b, a = scipy.signal.butter(2, [350 / (sample_rate / 2), 2600 / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise)
    env = np.sin(np.pi * t / dur) ** 1.6 * 0.55
    sig = filtered * env
    if pan_dir == "left_to_right":
        pan = np.linspace(-0.7, 0.7, n)
    else:
        pan = np.linspace(0.7, -0.7, n)
    return sig * np.cos((pan + 1) * np.pi / 4), sig * np.sin((pan + 1) * np.pi / 4)


def gen_shimmer_burst(dur=0.28):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [1046.5, 1318.5, 1568.0, 2093.0]
    sig = sum(np.sin(2 * np.pi * f * t) for f in freqs) / len(freqs)
    sig *= np.exp(-t * 9.0) * 0.42
    sig = apply_fades(sig, fade_len=80)
    return sig, sig


# Scene cues & Whisper breath pause transitions
add_transient(*gen_metallic_tick(0.05, 3600), 0.10, gain=0.45)                # "Think"
add_transient(*gen_sub_bass_thud(0.30, 110, 35, 0.68), 1.48, gain=0.60)       # "casino?"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 2.05, gain=0.88)  # S01->S02 whip_pan_right (1.82-2.48s)

add_transient(*gen_metallic_tick(0.05, 4200), 2.48, gain=0.48)                # "Nope"
add_transient(*gen_shimmer_burst(0.24), 4.86, gain=0.55)                      # "ice cream shop"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 9.05, gain=0.88)  # S02->S03 diagonal_slice (8.94-9.36s)

add_transient(*gen_metallic_tick(0.05, 3800), 12.10, gain=0.46)               # "don't want a bank loan"
add_transient(*gen_shimmer_burst(0.26), 14.84, gain=0.58)                     # "10 ownership slices"
add_transient(*gen_metallic_tick(0.05, 4100), 16.64, gain=0.46)               # "$10"
add_transient(*gen_sub_bass_thud(0.36, 114, 34, 0.80), 17.70, gain=0.82)      # S03->S04 floor_dive (17.44-18.24s)

add_transient(*gen_metallic_tick(0.05, 4000), 18.88, gain=0.46)               # "$10"
add_transient(*gen_sub_bass_thud(0.34, 116, 34, 0.78), 19.86, gain=0.78)      # "Boom"
add_transient(*gen_shimmer_burst(0.28), 23.08, gain=0.62)                     # "a stock"
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 23.70, gain=0.88) # S04->S05 whip_pan_left (23.34-24.28s)

add_transient(*gen_metallic_tick(0.05, 4100), 25.52, gain=0.46)               # "two fun ways"
add_transient(*gen_shimmer_burst(0.26), 29.96, gain=0.56)                     # "profit jar"
add_transient(*gen_metallic_tick(0.05, 4400), 32.10, gain=0.48)               # "cut"
add_transient(*gen_sub_bass_thud(0.36, 116, 34, 0.82), 32.55, gain=0.84)      # S05->S06 black_hole_iris (32.30-33.00s)

add_transient(*gen_metallic_tick(0.05, 4000), 34.38, gain=0.46)               # "sell out"
add_transient(*gen_shimmer_burst(0.28), 38.36, gain=0.62)                     # "$30"
add_transient(*gen_shimmer_burst(0.26), 40.53, gain=0.86)                     # S06->S07 epiphany_flash (40.28-40.96s)

add_transient(*gen_metallic_tick(0.05, 3400), 42.62, gain=0.46)               # "shrink?"
add_transient(*gen_sub_bass_thud(0.36, 112, 34, 0.78), 44.80, gain=0.74)      # "storm"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 47.20, gain=0.88) # S07->S08 whip_pan_right (46.94-47.68s)

add_transient(*gen_metallic_tick(0.05, 3800), 50.00, gain=0.46)               # "one shop"
add_transient(*gen_shimmer_burst(0.28), 54.56, gain=0.62)                     # "500 shops"
add_transient(*gen_metallic_tick(0.05, 4300), 56.52, gain=0.48)               # "index fund"
add_transient(*gen_directional_whoosh(0.22, "left_to_right"), 61.06, gain=0.88) # S08->S09 z_tumble (60.80-61.52s)

add_transient(*gen_metallic_tick(0.05, 4000), 61.96, gain=0.46)               # "pocket rule"
add_transient(*gen_shimmer_burst(0.32), 67.58, gain=0.70)                     # "giant basket"

music_stem = np.stack([music_left, music_right], axis=1)
sfx_stem = np.stack([sfx_left, sfx_right], axis=1)

master_wav_path = os.path.join(out_dir, "master_audio.wav")
master_mp3_path = os.path.join(out_dir, "master_audio.mp3")

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stem,
    sfx=sfx_stem,
    sr=sample_rate,
    target_lufs=-13.2,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path,
)
print_telemetry_report(telemetry)
