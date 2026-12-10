#!/usr/bin/env python3
"""
Smart Audio Engineering for learn-money-long-part-1:
"Learn Money Like a Baby (Long-Form) — Ep. 1: The Whole Money Game From Zero"
Outputs public/audio/learn-money-long-part-1/master_audio.wav & .mp3 at -13.5 LUFS.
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
total_duration = 336.00  # 20,160 frames @ 60 FPS (333.32s speech end + 2.68s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/learn-money-long-part-1"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/learn-money-long-part-1/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/learn-money-long-part-1/audio/voiceover_gemini_raw.wav"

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

# Subtle warm plate reverb tail on final phrase "heavy lifting." (332.50s -> 335.40s)
reverb_start = int(332.50 * sample_rate)
reverb_end = min(total_samples, int(335.40 * sample_rate))
tail_slice_end = min(total_samples, int(333.40 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(max(0, reverb_end - reverb_start), dtype=np.float32)

delays = [
    int(0.038 * sample_rate),
    int(0.078 * sample_rate),
    int(0.125 * sample_rate),
    int(0.184 * sample_rate),
    int(0.260 * sample_rate),
    int(0.365 * sample_rate),
]
decays = [0.66, 0.50, 0.36, 0.25, 0.16, 0.08]
for d, g_val in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g_val * 0.34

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
# MUSIC BED: 92 BPM Warm Felt-Rhodes & Pluck Progression (5.6 min continuous arc)
# Ch 1-3 (0..158.4s): Cmaj7 -> Am9 -> Fmaj7 -> G6 (Curious / analytical)
# Ch 4-5 (158.4..336.0s): Gmaj7 -> Em9 -> Cmaj7 -> D6 (Uplifting / resolving)
# ==============================================================================
np.random.seed(501)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_felt_tone(freq, dur, velocity=0.72):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.22 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.06 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.11 * np.sin(2 * np.pi * freq * 7.01 * t) * np.exp(-t * 25.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.78)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 1850 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_note_stereo(freq, start_time, dur_time, vel=0.35, pan=0.0):
    tone = apply_fades(generate_felt_tone(freq, dur_time, vel), fade_len=int(0.06 * sample_rate))
    idx_start = int(start_time * sample_rate)
    idx_end = min(total_samples, idx_start + len(tone))
    actual_len = idx_end - idx_start
    if actual_len <= 0:
        return
    l_gain = float(np.sqrt(2.0) * np.cos((pan + 1.0) * np.pi / 4.0)) * 0.5
    r_gain = float(np.sqrt(2.0) * np.sin((pan + 1.0) * np.pi / 4.0)) * 0.5
    music_left[idx_start:idx_end] += tone[:actual_len] * l_gain
    music_right[idx_start:idx_end] += tone[:actual_len] * r_gain


bpm = 92.0
beat_dur = 60.0 / bpm
bar_dur = beat_dur * 4.0

chords_part_a = [
    [(48, -0.20), (55, 0.15), (59, -0.10), (64, 0.22)],  # Cmaj7
    [(45, -0.22), (52, 0.12), (55, -0.15), (59, 0.20)],  # Am9
    [(41, -0.18), (48, 0.16), (52, -0.12), (57, 0.24)],  # Fmaj7
    [(43, -0.20), (50, 0.14), (55, -0.08), (59, 0.18)],  # G6
]
chords_part_b = [
    [(43, -0.20), (50, 0.15), (54, -0.10), (59, 0.22)],  # Gmaj7
    [(40, -0.22), (47, 0.12), (50, -0.15), (54, 0.20)],  # Em9
    [(48, -0.18), (55, 0.16), (59, -0.12), (64, 0.24)],  # Cmaj7
    [(50, -0.20), (57, 0.14), (62, -0.08), (66, 0.18)],  # D6
]

bar_idx = 0
t_cur = 0.0
while t_cur < total_duration - 0.5:
    chords = chords_part_a if t_cur < 158.4 else chords_part_b
    chord = chords[bar_idx % 4]
    chord_dur = min(bar_dur * 0.96, total_duration - t_cur - 0.1)
    if chord_dur > 0.4:
        for midi_note, pan in chord:
            freq = 440.0 * (2.0 ** ((midi_note - 69) / 12.0))
            add_note_stereo(freq, t_cur, chord_dur, vel=0.34, pan=pan)
        # Gentle rhythmic eighth-note pluck anchor on beats 2 & 3.5 for forward momentum
        arp_midi = chord[2][0] + 12
        arp_freq = 440.0 * (2.0 ** ((arp_midi - 69) / 12.0))
        add_note_stereo(arp_freq, t_cur + beat_dur * 1.5, beat_dur * 0.85, vel=0.18, pan=0.18)
        add_note_stereo(arp_freq * 1.25, t_cur + beat_dur * 3.0, beat_dur * 0.85, vel=0.16, pan=-0.18)
    t_cur += bar_dur
    bar_idx += 1

# Smooth music bed fade-in (0.4s) & fade-out (2.2s)
fade_in_n = int(0.4 * sample_rate)
fade_out_n = int(2.2 * sample_rate)
music_left[:fade_in_n] *= np.linspace(0.0, 1.0, fade_in_n)
music_right[:fade_in_n] *= np.linspace(0.0, 1.0, fade_in_n)
music_left[-fade_out_n:] *= np.linspace(1.0, 0.0, fade_out_n)
music_right[-fade_out_n:] *= np.linspace(1.0, 0.0, fade_out_n)

music_stem = np.column_stack([music_left, music_right]).astype(np.float32)

# ==============================================================================
# CURATED STUDIO SFX STEM (Placed inside Whisper breath pauses & key beats)
# ==============================================================================
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)

# Scene transitions matched to TransitionType inside real Whisper pauses
transitions = [
    ("diagonal_slice", 16.75),
    ("whip_pan_right", 26.85),
    ("diagonal_slice", 44.15),
    ("whip_pan_right", 62.45),
    ("epiphany_flash", 73.35),
    ("floor_dive", 91.95),
    ("whip_pan_left", 105.05),
    ("diagonal_slice", 125.45),
    ("whip_pan_right", 138.85),
    ("floor_dive", 158.25),
    ("whip_pan_right", 176.25),
    ("epiphany_flash", 203.15),
    ("diagonal_slice", 225.85),
    ("z_tumble", 244.15),
    ("whip_pan_right", 259.25),
    ("diagonal_slice", 278.55),
    ("epiphany_flash", 318.85),
    ("resolving_fade", 333.50),
]
for t_type, t_sec in transitions:
    place_transition_sfx(sfx_left, sfx_right, t_type, t_sec=t_sec, sr=sample_rate)

# Subtle story & data accents locked to Whisper word moments
accents = [
    ("pop", 0.25, 0.45, -0.15),           # Glass box hook
    ("odometer", 18.25, 0.42, 0.15),      # Grocery cart day one -> half
    ("error_buzz", 37.45, 0.45, 0.0),     # Melting ice cube / Rule 1
    ("droplet", 53.70, 0.45, -0.10),      # 40 cents drip
    ("emerald_spark", 70.05, 0.50, 0.15), # Shield jar 4 bucks
    ("riser_ticks", 83.25, 0.45, 0.0),    # 12x bigger ($4,802 vs $407)
    ("thock", 108.65, 0.45, -0.10),       # $1,000 gaming setup
    ("error_buzz", 147.40, 0.45, 0.0),    # $1,776 double payoff
    ("pop", 179.80, 0.45, 0.10),          # 500-company picnic basket
    ("riser_ticks", 216.90, 0.48, 0.15),  # 30-year snowball to $227K
    ("emerald_spark", 229.75, 0.50, 0.0), # Over 6x reveal
    ("double_bubble", 260.95, 0.45, 0.0), # Rule 4: 3 kitchen jars
    ("pop", 270.18, 0.42, -0.25),         # Jar 1: $50
    ("pop", 279.02, 0.42, 0.0),           # Jar 2: $30
    ("emerald_spark", 304.60, 0.48, 0.25),# Jar 3: $20
    ("warm_chime", 329.65, 0.55, 0.0),    # Final pocket rule chime
]
for name, t_sec, gain, pan in accents:
    place_sfx(sfx_left, sfx_right, name, t_sec=t_sec, gain=gain, sr=sample_rate, pan=pan)

sfx_stem = np.column_stack([sfx_left, sfx_right]).astype(np.float32)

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
