#!/usr/bin/env python3
"""
Smart Audio Engineering for lifethings-part-7:
"The Crooked-Frog Trick: Why Making Something Yourself Makes You Love It 5x More"
Uses curated studio WAVs from public/audio/sfx/ via sfx_library.py and
mixes via audio_mixer.smart_mix_stems to -13.5 LUFS.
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
from sfx_library import place_sfx, place_transition_sfx

sample_rate = 44100
total_duration = 72.20  # 4,332 frames @ 60 FPS (70.48s Whisper VO + 1.72s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/lifethings-part-7"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/lifethings-part-7/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/lifethings-part-7/audio/voiceover_gemini_raw.wav"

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

# Warm plate reverb decay tail on final phrase "lumpy frog." (69.72s -> 71.95s)
reverb_start = int(69.72 * sample_rate)
reverb_end = min(total_samples, int(71.95 * sample_rate))
tail_slice_end = min(total_samples, int(70.52 * sample_rate))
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
# MUSIC BED: 92 BPM Curious Felt-Rhodes Groove (Cmaj7 -> Am9 -> Fmaj7 -> G6)
# ==============================================================================
np.random.seed(707)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.72):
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
    [(48, -0.4), (55, 0.3), (59, -0.2), (64, 0.4), (67, 0.0)],   # Cmaj7
    [(45, -0.5), (52, 0.2), (55, -0.3), (59, 0.3), (64, 0.1)],   # Am9
    [(53, -0.4), (57, 0.4), (60, -0.2), (64, 0.2), (69, -0.1)],  # Fmaj7
    [(55, -0.3), (59, 0.3), (62, -0.4), (64, 0.2), (67, 0.1)],   # G6
]

chord_dur = 60.0 / 92.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.45, vel=0.38)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [65.41, 55.00, 87.31, 98.00]  # C2, A1, F2, G2
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.16 * np.sin(2 * np.pi * freq * t) + 0.05 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.56
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.56
    bass_t += chord_dur
    b_idx += 1

fade_out_samples = int(1.6 * sample_rate)
music_left[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)
music_right[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)


# ==============================================================================
# CURATED STUDIO SFX & TRANSITION FOLEY (Locked to Whisper Timestamps)
# ==============================================================================
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)

# S01 (0.00s - 6.80s): Lumpy frog -> 5x more -> whip_pan_right at 6.63s
place_sfx(sfx_left, sfx_right, "pop", t_sec=1.74, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "stamp", t_sec=3.36, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "whip_pan_right", t_sec=6.63, sr=sample_rate, gain=0.80)

# S02 (6.80s - 13.88s): Scientists dared -> lumpy frog -> diagonal_slice at 13.68s
place_sfx(sfx_left, sfx_right, "paper", t_sec=9.76, sr=sample_rate, gain=0.48)
place_sfx(sfx_left, sfx_right, "rotary", t_sec=13.20, sr=sample_rate, gain=0.46)
place_transition_sfx(sfx_left, sfx_right, "diagonal_slice", t_sec=13.68, sr=sample_rate, gain=0.80)

# S03 (13.88s - 27.62s): 5 cents -> 5x more -> pro artist toy -> black_hole_iris at 27.45s
place_sfx(sfx_left, sfx_right, "split_flap", t_sec=17.90, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "spark", t_sec=23.54, sr=sample_rate, gain=0.52)
place_transition_sfx(sfx_left, sfx_right, "black_hole_iris", t_sec=27.45, sr=sample_rate, gain=0.78)

# S04 (27.62s - 36.18s): Sneaky secret -> falls in love -> crooked -> floor_dive at 35.98s
place_sfx(sfx_left, sfx_right, "confirm", t_sec=29.00, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "pop", t_sec=35.58, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "floor_dive", t_sec=35.98, sr=sample_rate, gain=0.80)

# S05 (36.18s - 46.03s): Block castle -> giant gold star -> whip_pan_left at 45.87s
place_sfx(sfx_left, sfx_right, "thock", t_sec=37.98, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "stamp", t_sec=44.46, sr=sample_rate, gain=0.54)
place_transition_sfx(sfx_left, sfx_right, "whip_pan_left", t_sec=45.87, sr=sample_rate, gain=0.80)

# S06 (46.03s - 48.98s): Superpower in real life -> epiphany_flash at 48.82s
place_sfx(sfx_left, sfx_right, "confirm", t_sec=47.28, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "epiphany_flash", t_sec=48.82, sr=sample_rate, gain=0.80)

# S07 (48.98s - 58.93s): Cooking/studying -> build 1 tiny piece -> diagonal_slice at 58.73s
place_sfx(sfx_left, sfx_right, "double_bubble", t_sec=50.62, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "spark", t_sec=55.40, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "diagonal_slice", t_sec=58.73, sr=sample_rate, gain=0.80)

# S08 (58.93s - 65.08s): Watch out trap -> doesn't mean great -> z_tumble at 64.88s
place_sfx(sfx_left, sfx_right, "error_buzz", t_sec=60.66, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "z_tumble", t_sec=64.88, sr=sample_rate, gain=0.80)

# S09 (65.08s - 72.20s): Build a little -> ask a friend -> lumpy frog
place_sfx(sfx_left, sfx_right, "warm_chime", t_sec=68.04, sr=sample_rate, gain=0.52)
place_sfx(sfx_left, sfx_right, "chord_swell", t_sec=70.52, sr=sample_rate, gain=0.65)


# ==============================================================================
# SMART MIX & LOUDNESS NORMALIZATION (-13.5 LUFS TARGET)
# ==============================================================================
music_stereo = np.stack([music_left, music_right], axis=1)
sfx_stereo = np.stack([sfx_left, sfx_right], axis=1)

master_wav_path = os.path.join(out_dir, "master_audio.wav")
master_mp3_path = os.path.join(out_dir, "master_audio.mp3")

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stereo,
    sfx=sfx_stereo,
    sr=sample_rate,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path,
)
print_telemetry_report(telemetry)
