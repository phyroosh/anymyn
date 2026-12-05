#!/usr/bin/env python3
"""
Smart Audio Engineering for lifethings-part-2:
"The Spotlight Effect: Why Nobody Is Watching Your Mistakes"
Outputs public/audio/lifethings-part-2/master_audio.wav & .mp3 at -13.5 LUFS.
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
total_duration = 64.00  # 3,840 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/lifethings-part-2"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/lifethings-part-2/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/lifethings-part-2/audio/voiceover_gemini_raw.wav"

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

# Airy plate reverb decay tail on final word "are." (61.88s -> 63.35s)
reverb_start = int(61.88 * sample_rate)
reverb_end = min(total_samples, int(63.35 * sample_rate))
tail_slice_end = min(total_samples, int(62.20 * sample_rate))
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
# MUSIC BED: 84 BPM Warm Grounded Podcast Rhodes Pad (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
# ==============================================================================
np.random.seed(108)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.30 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.08 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.16 * np.sin(2 * np.pi * freq * 7.01 * t) * np.exp(-t * 24.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.70)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2100 / (sample_rate / 2), btype="low")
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

chord_dur = 60.0 / 84.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.55, vel=0.38)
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
    sub = 0.18 * np.sin(2 * np.pi * freq * t) + 0.05 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.60
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.60
    bass_t += chord_dur
    b_idx += 1

fade_out_samples = int(1.8 * sample_rate)
music_left[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)
music_right[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)


# ==============================================================================
# SFX & TRANSITION FOLEY (Locked to Whisper Breath Pauses)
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


def gen_sub_bass_thud(dur=0.42, f0=118, f1=34, amp=0.88):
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


def gen_shimmer_burst(dur=0.30):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [1046.5, 1318.5, 1568.0, 2093.0]
    sig = sum(np.sin(2 * np.pi * f * t) for f in freqs) / len(freqs)
    sig *= np.exp(-t * 9.0) * 0.42
    sig = apply_fades(sig, fade_len=80)
    return sig, sig


# Scene cues & Whisper breath pause transitions
add_transient(*gen_metallic_tick(0.05, 3600), 1.88, gain=0.45)               # "stain"
add_transient(*gen_metallic_tick(0.05, 4200), 4.86, gain=0.50)               # "locked"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 6.20, gain=0.88)  # S01->S02 pause (5.92-6.70s)

add_transient(*gen_metallic_tick(0.05, 3900), 7.70, gain=0.48)               # "half"
add_transient(*gen_metallic_tick(0.06, 4400), 11.42, gain=0.52)              # "blink"
add_transient(*gen_sub_bass_thud(0.40, 115, 36, 0.84), 11.95, gain=0.84)     # S02->S03 black_hole_iris (11.68-12.44s)

add_transient(*gen_shimmer_burst(0.28), 12.84, gain=0.55)                    # "2000"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 19.82, gain=0.90) # S03->S04 whip_pan_right (19.52-20.32s)

add_transient(*gen_metallic_tick(0.05, 4000), 21.82, gain=0.50)              # "50%"
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 24.80, gain=0.88) # S04->S05 diagonal_slice (24.60-25.24s)

add_transient(*gen_shimmer_burst(0.28), 26.56, gain=0.60)                    # "23%"
add_transient(*gen_metallic_tick(0.05, 4300), 28.40, gain=0.48)              # "4 out of 5"
add_transient(*gen_shimmer_burst(0.30), 30.82, gain=0.88)                    # S05->S06 epiphany_flash (30.50-31.32s)

add_transient(*gen_metallic_tick(0.06, 4500), 33.38, gain=0.55)              # "double?"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 33.92, gain=0.88) # S06->S07 floor_dive (33.66-34.36s)

add_transient(*gen_metallic_tick(0.05, 3900), 36.40, gain=0.50)              # "24-7"
add_transient(*gen_sub_bass_thud(0.38, 120, 34, 0.86), 37.68, gain=0.85)     # S07->S08 floor_dive (37.50-38.04s)

add_transient(*gen_metallic_tick(0.06, 4100), 40.18, gain=0.54)              # "spotlight"
add_transient(*gen_shimmer_burst(0.28), 44.72, gain=0.72)                    # S08 SubBeat 2 bloom (44.66-44.94s)
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 48.62, gain=0.90) # S08->S09 whip_pan_left (48.36-49.08s)

add_transient(*gen_shimmer_burst(0.28), 53.50, gain=0.56)                    # "less harshly"
add_transient(*gen_directional_whoosh(0.22, "left_to_right"), 55.28, gain=0.88) # S09->S10 z_tumble (54.94-55.84s)

add_transient(*gen_shimmer_burst(0.32), 59.16, gain=0.72)                    # "take a breath"
add_transient(*gen_sub_bass_thud(0.40, 106, 34, 0.72), 60.22, gain=0.62)     # "Nobody"

music_stem = np.stack([music_left, music_right], axis=1)
sfx_stem = np.stack([sfx_left, sfx_right], axis=1)

master_wav_path = os.path.join(out_dir, "master_audio.wav")
master_mp3_path = os.path.join(out_dir, "master_audio.mp3")

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stem,
    sfx=sfx_stem,
    sr=sample_rate,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path,
)
print_telemetry_report(telemetry)
