#!/usr/bin/env python3
"""
Smart Audio Engineering for lifethings-part-3:
"The Choice Overload Trap: Why More Options Make You Freeze"
Outputs public/audio/lifethings-part-3/master_audio.wav & .mp3 at -13.5 LUFS.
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
total_duration = 71.00  # 4,260 frames @ 60 FPS (69.06s speech end + 1.94s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/lifethings-part-3"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/lifethings-part-3/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/lifethings-part-3/audio/voiceover_gemini_raw.wav"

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

# Warm plate reverb decay tail on final word "go." (68.85s -> 70.50s)
reverb_start = int(68.85 * sample_rate)
reverb_end = min(total_samples, int(70.50 * sample_rate))
tail_slice_end = min(total_samples, int(69.18 * sample_rate))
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
# MUSIC BED: 84 BPM Warm Grounded Podcast Rhodes Pad (Dmaj7 -> Bm9 -> Gmaj7 -> A6)
# ==============================================================================
np.random.seed(303)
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
    [(50, -0.4), (54, 0.3), (57, -0.2), (61, 0.4), (66, 0.0)],  # Dmaj7
    [(47, -0.5), (54, 0.2), (57, -0.3), (61, 0.3), (66, 0.1)],  # Bm9
    [(43, -0.4), (50, 0.4), (54, -0.2), (59, 0.2), (62, -0.1)], # Gmaj7
    [(45, -0.3), (52, 0.3), (54, -0.4), (57, 0.2), (61, 0.1)],  # A6
]

chord_dur = 60.0 / 84.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.55, vel=0.38)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [73.42, 61.74, 49.00, 55.00]  # D2, B1, G1, A1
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
add_transient(*gen_metallic_tick(0.05, 3600), 1.30, gain=0.45)               # "menu"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 3.28, gain=0.88)  # S01->S02 diagonal_slice (2.92-3.76s)

add_transient(*gen_metallic_tick(0.05, 3900), 4.14, gain=0.46)               # "more"
add_transient(*gen_sub_bass_thud(0.36, 110, 36, 0.78), 7.26, gain=0.72)      # "Nope."
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 10.68, gain=0.90) # S02->S03 whip_pan_right (10.28-11.22s)

add_transient(*gen_metallic_tick(0.05, 4200), 12.14, gain=0.46)              # "jam"
add_transient(*gen_shimmer_burst(0.28), 15.72, gain=0.55)                    # "24"
add_transient(*gen_metallic_tick(0.05, 3800), 18.62, gain=0.45)              # "people"
add_transient(*gen_sub_bass_thud(0.38, 118, 34, 0.84), 19.84, gain=0.84)     # S03->S04 floor_dive (19.52-20.28s)

add_transient(*gen_metallic_tick(0.05, 4000), 24.00, gain=0.48)              # "hundred"
add_transient(*gen_sub_bass_thud(0.38, 114, 34, 0.80), 25.82, gain=0.76)     # "three"
add_transient(*gen_shimmer_burst(0.28), 27.46, gain=0.86)                    # S04->S05 epiphany_flash (27.20-27.86s)

add_transient(*gen_metallic_tick(0.05, 4300), 30.22, gain=0.50)              # "six"
add_transient(*gen_shimmer_burst(0.28), 34.62, gain=0.58)                    # "30"
add_transient(*gen_shimmer_burst(0.30), 37.62, gain=0.68)                    # "times" (10x climax)
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 40.90, gain=0.90) # S05->S06 whip_pan_left (40.42-41.50s)

add_transient(*gen_metallic_tick(0.05, 3900), 46.72, gain=0.48)              # "juggler"
add_transient(*gen_metallic_tick(0.05, 4200), 48.40, gain=0.48)              # "three"
add_transient(*gen_metallic_tick(0.05, 4400), 49.72, gain=0.48)              # "every"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 50.46, gain=0.88) # S06->S07 diagonal_slice (50.20-50.84s)

add_transient(*gen_metallic_tick(0.05, 4100), 51.42, gain=0.50)              # "24"
add_transient(*gen_sub_bass_thud(0.40, 120, 34, 0.86), 54.30, gain=0.82)     # "drops"
add_transient(*gen_metallic_tick(0.06, 4500), 58.40, gain=0.52)              # "freezes"
add_transient(*gen_directional_whoosh(0.22, "left_to_right"), 59.78, gain=0.88) # S07->S08 z_tumble (59.42-60.28s)

add_transient(*gen_metallic_tick(0.05, 4000), 63.60, gain=0.50)              # "cheat"
add_transient(*gen_shimmer_burst(0.28), 64.36, gain=0.86)                    # S08->S09 epiphany_flash (64.06-64.76s)

add_transient(*gen_metallic_tick(0.05, 4300), 66.38, gain=0.50)              # "three"
add_transient(*gen_shimmer_burst(0.30), 67.94, gain=0.68)                    # "Pick"
add_transient(*gen_sub_bass_thud(0.40, 106, 34, 0.72), 68.90, gain=0.62)     # "go."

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
