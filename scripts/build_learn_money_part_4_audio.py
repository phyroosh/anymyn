#!/usr/bin/env python3
"""
Smart Audio Engineering for learn-money-part-4:
"Learn Money Like a Baby — Part 4: How Insurance Actually Works (The Shared-Umbrella Jar Trick)"
Outputs public/audio/learn-money-part-4/master_audio.wav & .mp3 at -13.5 LUFS.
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
total_duration = 65.40  # 3,924 frames @ 60 FPS (63.40s speech end + 2.00s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/learn-money-part-4"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/learn-money-part-4/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/learn-money-part-4/audio/voiceover_gemini_raw.wav"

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

# Warm plate reverb decay tail on final word "out." (63.18s -> 65.10s)
reverb_start = int(63.18 * sample_rate)
reverb_end = min(total_samples, int(65.10 * sample_rate))
tail_slice_end = min(total_samples, int(63.48 * sample_rate))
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
# MUSIC BED: 98 BPM Warm Felt-Rhodes & Pluck Groove (Gmaj7 -> Em9 -> Cmaj7 -> D6)
# ==============================================================================
np.random.seed(404)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.24 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.07 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.13 * np.sin(2 * np.pi * freq * 7.01 * t) * np.exp(-t * 24.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.72)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2000 / (sample_rate / 2), btype="low")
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
    [(55, -0.4), (59, 0.3), (62, -0.2), (66, 0.4), (71, 0.0)],  # Gmaj7
    [(52, -0.5), (59, 0.2), (62, -0.3), (66, 0.3), (71, 0.1)],  # Em9
    [(48, -0.4), (55, 0.4), (59, -0.2), (64, 0.2), (67, -0.1)], # Cmaj7
    [(50, -0.3), (57, 0.3), (59, -0.4), (62, 0.2), (66, 0.1)],  # D6
]

chord_dur = 60.0 / 98.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.45, vel=0.38)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [98.00, 82.41, 65.41, 73.42]  # G2, E2, C2, D2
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
add_transient(*gen_metallic_tick(0.05, 3600), 0.16, gain=0.46)                 # "10 bucks"
add_transient(*gen_sub_bass_thud(0.30, 110, 35, 0.68), 2.06, gain=0.62)        # "$0 back?"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 5.74, gain=0.88)   # S01->S02 wipe (5.52-6.16s pause)

add_transient(*gen_metallic_tick(0.05, 4200), 6.16, gain=0.48)                 # "Nope"
add_transient(*gen_shimmer_burst(0.26), 8.66, gain=0.58)                       # "shared umbrella"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 9.84, gain=0.88)   # S02->S03 wipe (9.66-10.22s pause)

add_transient(*gen_metallic_tick(0.05, 3900), 10.52, gain=0.46)                # "100 kids"
add_transient(*gen_sub_bass_thud(0.32, 114, 34, 0.72), 16.00, gain=0.68)       # "thousand bucks"
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 19.52, gain=0.88)  # S03->S04 iris (19.32-19.92s pause)

add_transient(*gen_metallic_tick(0.05, 4100), 24.70, gain=0.46)                # "10 bucks" drop
add_transient(*gen_sub_bass_thud(0.38, 120, 34, 0.84), 27.48, gain=0.82)       # "Boom!"
add_transient(*gen_shimmer_burst(0.28), 29.48, gain=0.60)                      # "thousand bucks"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 31.17, gain=0.88)  # S04->S05 wipe (30.92-31.62s pause)

add_transient(*gen_metallic_tick(0.05, 4000), 31.62, gain=0.46)                # "99 sunny rides"
add_transient(*gen_sub_bass_thud(0.34, 112, 34, 0.76), 37.50, gain=0.72)       # "Stormy Tuesday"
add_transient(*gen_sub_bass_thud(0.42, 126, 32, 0.88), 39.30, gain=0.86)       # "Crash!"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 41.81, gain=0.88)  # S05->S06 glass wipe (41.66-42.16s pause)

add_transient(*gen_shimmer_burst(0.28), 44.26, gain=0.60)                      # "giant jar pays"
add_transient(*gen_shimmer_burst(0.28), 45.72, gain=0.62)                      # "whole bill in one shot"
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 47.18, gain=0.88)  # S06->S07 wipe (46.94-47.62s pause)

add_transient(*gen_metallic_tick(0.05, 4100), 47.62, gain=0.46)                # "Wait"
add_transient(*gen_shimmer_burst(0.28), 51.98, gain=0.58)                      # "invest the waiting pile"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 54.98, gain=0.88)  # S07->S08 radial wipe (54.76-55.40s pause)

add_transient(*gen_metallic_tick(0.05, 3600), 56.26, gain=0.48)                # "Insurance"
add_transient(*gen_sub_bass_thud(0.28, 108, 35, 0.65), 57.54, gain=0.60)       # "piggy bank"
add_transient(*gen_directional_whoosh(0.18, "left_to_right"), 58.86, gain=0.86)  # S08->S09 iris (58.76-59.16s pause)

add_transient(*gen_shimmer_burst(0.32), 60.58, gain=0.68)                      # "shared umbrella"
add_transient(*gen_shimmer_burst(0.36), 63.18, gain=0.62)                      # resolving chime on "out."

music_stem = np.stack([music_left, music_right], axis=1)
sfx_stem = np.stack([sfx_left, sfx_right], axis=1)

master_wav_path = os.path.join(out_dir, "master_audio.wav")
master_mp3_path = os.path.join(out_dir, "master_audio.mp3")

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stem,
    sfx=sfx_stem,
    sr=sample_rate,
    target_lufs=-13.4,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path,
)
print_telemetry_report(telemetry)
