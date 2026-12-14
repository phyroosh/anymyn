#!/usr/bin/env python3
"""
Smart Audio Engineering for money-management-part-17:
"The Fake-Sale Trick: Why '50% Off' Still Empties Your Wallet"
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
total_duration = 55.20  # 3,312 frames @ 60 FPS (53.30s Whisper VO + 1.90s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/money-management-part-17"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/money-management-part-17/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/money-management-part-17/audio/voiceover_gemini_raw.wav"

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

# Warm plate reverb tail on final phrase "on the shelf." (52.68s -> 54.90s)
reverb_start = int(52.68 * sample_rate)
reverb_end = min(total_samples, int(54.90 * sample_rate))
tail_slice_end = min(total_samples, int(53.35 * sample_rate))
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
            reverb_tail[i + d] += tail_signal[i] * g_val * 0.36

if len(reverb_tail) > 0:
    reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
    aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.40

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
# MUSIC BED: 98 BPM Warm Felt-Rhodes Groove (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
# ==============================================================================
np.random.seed(417)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.72):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.24 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.07 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.12 * np.sin(2 * np.pi * freq * 7.01 * t) * np.exp(-t * 24.0)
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
    [(53, -0.4), (57, 0.3), (60, -0.2), (64, 0.4), (69, 0.0)],   # Fmaj7
    [(50, -0.5), (57, 0.2), (60, -0.3), (64, 0.3), (69, 0.1)],   # Dm9
    [(46, -0.4), (53, 0.4), (57, -0.2), (62, 0.2), (65, -0.1)],  # Bbmaj7
    [(48, -0.3), (55, 0.3), (57, -0.4), (60, 0.2), (64, 0.1)],   # C6
]

chord_dur = 60.0 / 98.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.45, vel=0.38)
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

# S01 (0.00s - 7.63s): Half-off sticker -> Lost 50 bucks -> whip_pan_right @ 7.46s
place_sfx(sfx_left, sfx_right, "thock", t_sec=0.02, sr=sample_rate, gain=0.45)
place_sfx(sfx_left, sfx_right, "stamp", t_sec=6.24, sr=sample_rate, gain=0.52)
place_transition_sfx(sfx_left, sfx_right, "whip_pan_right", t_sec=7.46, sr=sample_rate, gain=0.82)

# S02 (7.63s - 12.80s): Normal $50 jacket -> diagonal_slice @ 12.60s
place_sfx(sfx_left, sfx_right, "pop", t_sec=9.92, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "diagonal_slice", t_sec=12.60, sr=sample_rate, gain=0.80)

# S03 (12.80s - 19.47s): Fake $100 slapped -> X cross out -> HALF OFF -> whip_pan_left @ 19.30s
place_sfx(sfx_left, sfx_right, "stamp", t_sec=14.68, sr=sample_rate, gain=0.50)
place_sfx(sfx_left, sfx_right, "error_buzz", t_sec=17.00, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "split_flap", t_sec=18.32, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "whip_pan_left", t_sec=19.30, sr=sample_rate, gain=0.82)

# S04 (19.47s - 24.40s): Brain cheers saved $50 -> funny trick -> floor_dive @ 24.20s
place_sfx(sfx_left, sfx_right, "double_bubble", t_sec=21.72, sr=sample_rate, gain=0.48)
place_sfx(sfx_left, sfx_right, "rotary", t_sec=23.94, sr=sample_rate, gain=0.46)
place_transition_sfx(sfx_left, sfx_right, "floor_dive", t_sec=24.20, sr=sample_rate, gain=0.82)

# S05 (24.40s - 31.33s): Didn't save -> piggy bank $50 lighter -> black_hole_iris @ 31.14s
place_sfx(sfx_left, sfx_right, "error_buzz", t_sec=27.32, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "thock", t_sec=29.58, sr=sample_rate, gain=0.48)
place_transition_sfx(sfx_left, sfx_right, "black_hole_iris", t_sec=31.14, sr=sample_rate, gain=0.78)

# S06 (31.33s - 40.58s): Skip two deals -> growing basket -> $20,000 -> epiphany_flash @ 40.40s
place_sfx(sfx_left, sfx_right, "rotary", t_sec=32.36, sr=sample_rate, gain=0.46)
place_sfx(sfx_left, sfx_right, "spark", t_sec=36.80, sr=sample_rate, gain=0.50)
place_sfx(sfx_left, sfx_right, "odometer", t_sec=39.12, sr=sample_rate, gain=0.44, max_dur=0.70)
place_transition_sfx(sfx_left, sfx_right, "epiphany_flash", t_sec=40.40, sr=sample_rate, gain=0.82)

# S07 (40.58s - 46.12s): Pocket rule -> cover up red sticker -> diagonal_slice @ 45.92s
place_sfx(sfx_left, sfx_right, "confirm", t_sec=42.06, sr=sample_rate, gain=0.48)
place_sfx(sfx_left, sfx_right, "shutter", t_sec=44.34, sr=sample_rate, gain=0.46)
place_transition_sfx(sfx_left, sfx_right, "diagonal_slice", t_sec=45.92, sr=sample_rate, gain=0.80)

# S08 (46.12s - 50.55s): Wait a full day -> full cash -> z_tumble @ 50.35s
place_sfx(sfx_left, sfx_right, "terminal", t_sec=46.76, sr=sample_rate, gain=0.42, max_dur=0.45)
place_transition_sfx(sfx_left, sfx_right, "z_tumble", t_sec=50.35, sr=sample_rate, gain=0.80)

# S09 (50.55s - 55.20s): Answer is no -> put back on shelf -> resolving chord
place_sfx(sfx_left, sfx_right, "confirm", t_sec=51.48, sr=sample_rate, gain=0.50)
place_sfx(sfx_left, sfx_right, "warm_chime", t_sec=52.68, sr=sample_rate, gain=0.52)
place_sfx(sfx_left, sfx_right, "chord_swell", t_sec=53.40, sr=sample_rate, gain=0.65)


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
