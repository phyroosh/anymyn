#!/usr/bin/env python3
"""
Smart Audio Engineering for lifethings-part-6:
"The Silent Phone Magnet: Why a Face-Down Phone Still Steals Your Focus"
Outputs public/audio/lifethings-part-6/master_audio.wav & .mp3 at -13.5 LUFS.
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
total_duration = 62.30  # 3,738 frames @ 60 FPS (60.60s speech end + 1.70s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/lifethings-part-6"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/lifethings-part-6/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/lifethings-part-6/audio/voiceover_gemini_raw.wav"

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

# Warm plate reverb decay tail on final phrase "another room." (60.05s -> 62.05s)
reverb_start = int(60.05 * sample_rate)
reverb_end = min(total_samples, int(62.05 * sample_rate))
tail_slice_end = min(total_samples, int(60.65 * sample_rate))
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
# MUSIC BED: 90 BPM Warm Marimba-Pluck & Felt Pad (Cmaj7 -> Am9 -> Fmaj7 -> G6)
# ==============================================================================
np.random.seed(606)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_felt_tone(freq, dur, velocity=0.72):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.22 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.06 * np.sin(2 * np.pi * freq * 3 * t)
    pluck = 0.12 * np.sin(2 * np.pi * freq * 4.0 * t) * np.exp(-t * 22.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.68)
    sig = (body + pluck) * velocity
    b, a = scipy.signal.butter(2, 1950 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_pad_chord(notes, start_time, dur_time, vel=0.38):
    for midi_note, pan in notes:
        freq = 440.0 * (2.0 ** ((midi_note - 69) / 12.0))
        tone = apply_fades(generate_felt_tone(freq, dur_time, vel), fade_len=int(0.08 * sample_rate))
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
    [(48, -0.4), (55, 0.3), (60, -0.2), (64, 0.4), (71, 0.0)],   # Cmaj7
    [(45, -0.5), (52, 0.2), (57, -0.3), (60, 0.3), (67, 0.1)],   # Am7
    [(53, -0.4), (57, 0.4), (60, -0.2), (64, 0.2), (69, -0.1)],  # Fmaj7
    [(55, -0.3), (59, 0.3), (62, -0.4), (64, 0.2), (67, 0.1)],   # G6
]

chord_dur = 60.0 / 90.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.50, vel=0.38)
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


def gen_sub_bass_thud(dur=0.38, f0=114, f1=34, amp=0.84):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = f0 * np.exp(-t * 14.0) + f1
    phase = 2 * np.pi * np.cumsum(freq) / sample_rate
    sig = np.sin(phase) * np.exp(-t * 9.5) * amp
    sig = apply_fades(sig, fade_len=60)
    return sig, sig


def gen_metallic_tick(dur=0.06, freq=3500):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 1.47 * t)) * np.exp(-t * 95.0) * 0.44
    return sig, sig * 0.9


def gen_whoosh(dur=0.26, f_start=320, f_end=1550, amp=0.46):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n)
    env = np.sin(np.pi * (t / dur)) ** 1.4
    b, a = scipy.signal.butter(2, [f_start / (sample_rate / 2), f_end / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise) * env * amp
    pan_l = np.linspace(0.85, 0.35, n)
    pan_r = np.linspace(0.35, 0.85, n)
    return filtered * pan_l, filtered * pan_r


def gen_bright_chime(dur=0.34, freq=1175):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (
        np.sin(2 * np.pi * freq * t)
        + 0.4 * np.sin(2 * np.pi * freq * 2.0 * t)
        + 0.18 * np.sin(2 * np.pi * freq * 3.0 * t)
    ) * np.exp(-t * 10.5) * 0.42
    sig = apply_fades(sig, fade_len=40)
    return sig, sig * 0.96


def gen_coin_pop(dur=0.14, freq=1580):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.sin(2 * np.pi * freq * t) * np.exp(-t * 28.0) * 0.46
    return sig, sig * 0.92


# S01: Phone on desk -> Whip Pan Right (f0246-f0277 -> 4.35s)
add_transient(*gen_sub_bass_thud(0.28, 102, 36), 0.24, gain=0.45)
add_transient(*gen_whoosh(0.26, 350, 1650, 0.48), 4.24, gain=0.90)

# S02: Nope -> Two groups -> Diagonal Slice (11.12s)
add_transient(*gen_sub_bass_thud(0.32, 118, 34), 4.62, gain=0.50)
add_transient(*gen_coin_pop(freq=1480), 8.60, gain=0.56)
add_transient(*gen_whoosh(0.26, 380, 1750, 0.48), 11.00, gain=0.90)

# S03: Desk vs Different Room -> Floor Dive (17.88s)
add_transient(*gen_metallic_tick(freq=2900), 14.68, gain=0.58)
add_transient(*gen_bright_chime(0.32, 1318), 17.04, gain=0.56)
add_transient(*gen_whoosh(0.28, 280, 1300, 0.46), 17.75, gain=0.90)

# S04: Crushed them -> Whip Pan Left (23.40s)
add_transient(*gen_bright_chime(0.38, 1568), 22.14, gain=0.60)
add_transient(*gen_whoosh(0.28, 360, 1600, 0.48), 23.25, gain=0.92)

# S05: Quiet brick -> Diagonal Slice (27.57s)
add_transient(*gen_metallic_tick(freq=3600), 25.66, gain=0.56)
add_transient(*gen_whoosh(0.24, 420, 1700, 0.48), 27.45, gain=0.90)

# S06: Block tower -> Puppy -> Half your brain -> Epiphany Flash (39.27s)
add_transient(*gen_coin_pop(freq=1380), 29.30, gain=0.56)
add_transient(*gen_coin_pop(freq=1720), 31.30, gain=0.56)
add_transient(*gen_metallic_tick(freq=3200), 37.06, gain=0.54)
add_transient(*gen_whoosh(0.28, 450, 2100, 0.50), 39.15, gain=0.92)

# S07: Mystery box -> Cool text -> Black Hole Iris (49.73s)
add_transient(*gen_bright_chime(0.30, 1396), 43.50, gain=0.56)
add_transient(*gen_coin_pop(freq=1850), 48.38, gain=0.56)
add_transient(*gen_whoosh(0.26, 300, 1400, 0.46), 49.60, gain=0.90)

# S08: Doesn't save -> Z-Tumble (53.65s)
add_transient(*gen_sub_bass_thud(0.30, 114, 34), 51.76, gain=0.48)
add_transient(*gen_whoosh(0.26, 380, 1750, 0.48), 53.52, gain=0.90)

# S09: Cheat code -> Another room
add_transient(*gen_bright_chime(0.34, 1175), 54.96, gain=0.56)
add_transient(*gen_bright_chime(0.48, 1568), 60.12, gain=0.62)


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
    target_lufs=-13.1,
    true_peak_dbfs=-0.6,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path,
)
print_telemetry_report(telemetry)
