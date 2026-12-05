import os
import sys
import json
import soundfile as sf
import numpy as np
import scipy.signal

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

sample_rate = 44100
total_duration = 59.00  # exactly 59.00s / 3540 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/highest-return"
os.makedirs(out_dir, exist_ok=True)

raw_audio_path = os.path.join(out_dir, "voiceover.mp3")
raw_data, sr = sf.read(raw_audio_path)
if raw_data.ndim > 1:
    raw_data = raw_data[:, 0]
if sr != sample_rate:
    raw_data = scipy.signal.resample(raw_data, int(len(raw_data) * sample_rate / sr))

print(f"Loaded raw audio: {len(raw_data)} samples ({len(raw_data)/sample_rate:.2f}s)")

def apply_fades(arr, fade_len=250):  # ~5.6ms smooth raised cosine fade
    if len(arr) < fade_len * 2:
        return arr
    t = np.linspace(0, np.pi, fade_len)
    fade_in = 0.5 * (1 - np.cos(t))
    fade_out = 0.5 * (1 + np.cos(t))
    res = arr.copy()
    res[:fade_len] *= fade_in
    res[-fade_len:] *= fade_out
    return res

# Speech cuts to target timeline start:
# Scene 01: 0.00s – 5.20s (Frames 0 – 312) -> raw 0.00 - 4.80s at target 0.10s
# Scene 02: 5.20s – 7.60s (Frames 312 – 456) -> raw 5.20 - 6.95s at target 5.35s
# Scene 03: 7.60s – 11.60s (Frames 456 – 696) -> raw 7.40 - 10.85s at target 7.75s
# Scene 04: 11.60s – 16.20s (Frames 696 – 972) -> raw 11.30 - 14.85s at target 11.85s
# Scene 05: 16.20s – 20.45s (Frames 972 – 1227) -> raw 15.20 - 18.45s at target 16.45s
# Scene 06: 20.45s – 22.10s (Frames 1227 – 1326) -> raw 18.85 - 19.75s at target 20.75s
# Scene 07: 22.10s – 27.05s (Frames 1326 – 1623) -> raw 20.30 - 24.85s at target 22.35s
# Scene 08: 27.05s – 32.35s (Frames 1623 – 1941) -> raw 24.85 - 30.20s at target 27.05s
# Scene 09: 32.35s – 36.20s (Frames 1941 – 2172) -> raw 30.60 - 34.10s at target 32.50s
# Scene 10: 36.20s – 42.25s (Frames 2172 – 2535) -> raw 34.50 - 40.50s at target 36.35s
# Scene 11: 42.25s – 47.00s (Frames 2535 – 2820) -> raw 41.10 - 45.40s at target 42.40s
# Scene 12: 47.00s – 50.00s (Frames 2820 – 3000) -> raw 45.85 - 48.20s at target 47.20s
# Scene 13: 50.00s – 53.50s (Frames 3000 – 3210) -> raw 48.55 - 51.40s at target 50.25s
# Scene 14: 53.50s – 59.00s (Frames 3210 – 3540) -> raw 51.35 - 55.20s at target 53.70s

cuts = [
    ("S01", 0.00, 4.80, 0.10),
    ("S02", 5.20, 6.95, 5.35),
    ("S03", 7.40, 10.85, 7.75),
    ("S04", 11.30, 14.85, 11.85),
    ("S05", 15.20, 18.45, 16.45),
    ("S06", 18.85, 19.75, 20.75),
    ("S07", 20.30, 24.85, 22.35),
    ("S08", 24.85, 30.20, 27.05),
    ("S09", 30.60, 34.10, 32.50),
    ("S10", 34.50, 40.50, 36.35),
    ("S11", 41.10, 45.40, 42.40),
    ("S12", 45.85, 48.20, 47.20),
    ("S13", 48.55, 51.40, 50.25),
    ("S14", 51.35, 55.20, 53.70),
]

aligned_voice = np.zeros(total_samples, dtype=np.float32)

for cid, raw_start, raw_end, tgt_start in cuts:
    idx_start = int(raw_start * sample_rate)
    idx_end = min(len(raw_data), int(raw_end * sample_rate))
    clip = raw_data[idx_start:idx_end]
    clip = apply_fades(clip)
    
    tgt_idx = int(tgt_start * sample_rate)
    end_idx = min(total_samples, tgt_idx + len(clip))
    clip_len = end_idx - tgt_idx
    aligned_voice[tgt_idx:end_idx] += clip[:clip_len]
    print(f"Placed chunk {cid:5}: raw {raw_start:5.2f}-{raw_end:5.2f}s -> target {tgt_start:5.2f}s (ends {tgt_start + clip_len/sample_rate:5.2f}s)")

# Reverb tail on the final word "fly."
reverb_start = int(57.00 * sample_rate)
reverb_end = int(58.80 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(57.50 * sample_rate)].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)
delays = [int(0.040 * sample_rate), int(0.070 * sample_rate), int(0.110 * sample_rate), int(0.160 * sample_rate), int(0.220 * sample_rate)]
decays = [0.70, 0.55, 0.42, 0.30, 0.20]
for d, g in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g * 0.45

decay_envelope = np.linspace(1, 0, len(reverb_tail)) ** 1.3
reverb_tail *= decay_envelope
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.4

# Save aligned voice
voice_wav_path = os.path.join(out_dir, "voiceover_aligned.wav")
sf.write(voice_wav_path, aligned_voice, sample_rate)
print(f"Saved aligned voiceover to {voice_wav_path}")

# ==============================================================================
# MUSIC BED GENERATION: 88 BPM Minimalist Lo-Fi Synth Pad in C Minor
# ==============================================================================
# Chords in C minor: Cm9, Abmaj7, Fm9, Gsus4/G7
# With sidechain ducking under voiceover (-6 dB during speech)

t_axis = np.linspace(0, total_duration, total_samples, endpoint=False)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)

def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.45 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.18 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.08 * np.sin(2 * np.pi * freq * 4 * t)
    tine = 0.35 * np.sin(2 * np.pi * freq * 7.12 * t) * np.exp(-t * 28.0)
    body = (f1 + f2 + f3 + f4) * np.exp(-t * 0.85)
    env = np.minimum(t / 0.015, 1.0)
    sig = (body + tine) * env * velocity
    return sig

def mtof(midi_note):
    return 440.0 * (2.0 ** ((midi_note - 69.0) / 12.0))

beat = 60.0 / 88.0
bar = beat * 4.0

chord_progression = [
    # (start_bar, duration_bars, notes)
    (0, 2, [48, 55, 58, 62]),   # Cm9 [C3, G3, Bb3, D4]
    (2, 2, [44, 51, 55, 60]),   # Abmaj7 [Ab2, Eb3, G3, C4]
    (4, 2, [41, 48, 56, 60]),   # Fm9 [F2, C3, Ab3, C4]
    (6, 2, [43, 50, 55, 59]),   # G7 [G2, D3, G3, B3]
    (8, 2, [48, 55, 58, 62]),   # Cm9
    (10, 2, [44, 51, 55, 60]),  # Abmaj7
    (12, 2, [41, 48, 56, 60]),  # Fm9
    (14, 2, [43, 50, 55, 59]),  # G7
    (16, 2, [48, 55, 58, 62]),  # Cm9
    (18, 2, [44, 51, 55, 60]),  # Abmaj7
    (20, 2, [43, 50, 55, 59]),  # G7
    (22, 2, [48, 55, 60, 62])   # Cm root resolve
]

for start_b, dur_b, notes in chord_progression:
    start_t = start_b * bar
    dur_t = dur_b * bar
    start_idx = int(start_t * sample_rate)
    if start_idx >= total_samples:
        break
    for i, midi in enumerate(notes):
        freq = mtof(midi)
        tone = generate_rhodes_tone(freq, dur_t, velocity=0.22 if midi < 50 else 0.16)
        end_idx = min(total_samples, start_idx + len(tone))
        actual_len = end_idx - start_idx
        pan = 0.5 + 0.3 * np.sin(i * 1.5)
        music_left[start_idx:end_idx] += tone[:actual_len] * (1.0 - pan * 0.5)
        music_right[start_idx:end_idx] += tone[:actual_len] * (0.5 + pan * 0.5)

# Warm analog synth pad drone
pad_drone = np.sin(2 * np.pi * mtof(36) * t_axis) * 0.08 + np.sin(2 * np.pi * mtof(48) * t_axis) * 0.05
b_lp, a_lp = scipy.signal.butter(2, 500.0 / (sample_rate / 2.0), btype='low')
pad_drone = scipy.signal.filtfilt(b_lp, a_lp, pad_drone)
music_left += pad_drone * 0.7
music_right += pad_drone * 0.7

# Fade out music over final 2.0s
fade_start = int(57.00 * sample_rate)
fade_len = total_samples - fade_start
music_fade = np.linspace(1, 0, fade_len) ** 2.0
music_left[fade_start:] *= music_fade
music_right[fade_start:] *= music_fade

# Dynamic sidechain ducking and vocal pocket EQ handled by audio_mixer during master mixdown

# ==============================================================================
# SFX SYNTHESIS
# ==============================================================================
sfx_mix = np.zeros(total_samples, dtype=np.float32)

def make_whoosh(duration=0.35, f_start=300, f_end=80, noise_weight=0.7):
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n)
    freqs = np.linspace(f_start, f_end, n)
    phase = 2 * np.pi * np.cumsum(freqs) / sample_rate
    sine = np.sin(phase)
    noise = np.random.uniform(-1, 1, n)
    b, a = scipy.signal.butter(2, [120 / (sample_rate/2), 3500 / (sample_rate/2)], btype='band')
    noise = scipy.signal.filtfilt(b, a, noise)
    env = np.sin(np.linspace(0, np.pi, n)) ** 1.5
    return (sine * (1 - noise_weight) + noise * noise_weight) * env

def make_thud(duration=0.45, f_start=85, f_end=35):
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n)
    freqs = np.linspace(f_start, f_end, n)
    phase = 2 * np.pi * np.cumsum(freqs) / sample_rate
    sine = np.sin(phase)
    env = np.exp(-t * 9.0)
    return sine * env * 0.85

def make_click(duration=0.04, f=2400):
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n)
    sine = np.sin(2 * np.pi * f * t)
    env = np.exp(-t * 120.0)
    return sine * env * 0.45

def make_reverse_cymbal(duration=0.55):
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n)
    noise = np.random.uniform(-1, 1, n)
    b, a = scipy.signal.butter(2, [1800 / (sample_rate/2), 12000 / (sample_rate/2)], btype='band')
    noise = scipy.signal.filtfilt(b, a, noise)
    env = np.linspace(0, 1, n) ** 2.5
    return noise * env * 0.6

def make_chime(duration=0.6, freq=1174.66): # D6
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n)
    s1 = np.sin(2 * np.pi * freq * t)
    s2 = 0.5 * np.sin(2 * np.pi * freq * 2.01 * t)
    s3 = 0.25 * np.sin(2 * np.pi * freq * 3.02 * t)
    env = np.exp(-t * 6.5)
    return (s1 + s2 + s3) * env * 0.45

def make_bolt_snap(duration=0.3):
    n = int(duration * sample_rate)
    t = np.linspace(0, duration, n)
    snap = np.random.uniform(-1, 1, n) * np.exp(-t * 85.0)
    metal = np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 45.0)
    thud = np.sin(2 * np.pi * 90 * t) * np.exp(-t * 18.0)
    return (snap * 0.7 + metal * 0.4 + thud * 0.6) * 0.85

def add_sfx(audio, start_time, gain=1.0):
    idx = int(start_time * sample_rate)
    end = min(total_samples, idx + len(audio))
    actual_len = end - idx
    sfx_mix[idx:end] += audio[:actual_len] * gain

# SFX Cue Events matching storyboard:
add_sfx(make_thud(0.6, 90, 30), 0.00, gain=0.85)                # Frame 0: Void arrival thud
add_sfx(make_click(), 0.11, gain=0.6)                           # "highest"
add_sfx(make_click(), 0.53, gain=0.6)                           # "guaranteed"
add_sfx(make_click(), 1.15, gain=0.6)                           # "return"
add_sfx(make_click(), 2.85, gain=0.5)                           # "not"
add_sfx(make_click(), 3.71, gain=0.5)                           # "stocks"
add_sfx(make_click(), 4.59, gain=0.5)                           # "estate"

add_sfx(make_whoosh(0.35, 500, 180), 5.08, gain=0.6)            # Trans 01->02 (Diagonal slice)
add_sfx(make_click(0.08, 1400), 5.45, gain=0.7)                 # Card set-down click
add_sfx(make_click(), 5.63, gain=0.6)                           # "paying"
add_sfx(make_click(), 6.41, gain=0.6)                           # "credit"

add_sfx(make_reverse_cymbal(0.55), 7.05, gain=0.7)              # Pre-iris swell
add_sfx(make_thud(0.4, 75, 35), 7.60, gain=0.8)                 # Black hole iris drop into Emerald
add_sfx(make_chime(0.8, 880), 7.90, gain=0.5)                   # Upward chart swell
add_sfx(make_click(), 9.79, gain=0.6)                           # "index"
add_sfx(make_click(), 10.83, gain=0.7)                          # "exciting"

add_sfx(make_whoosh(0.32, 600, 120), 11.50, gain=0.8)          # Trans 03->04 (Whip Pan Right)
add_sfx(make_click(), 12.75, gain=0.6)                          # "credit"
add_sfx(make_thud(0.5, 110, 40), 14.39, gain=0.9)               # "24%" crimson pop impact
add_sfx(make_click(0.06, 1800), 14.42, gain=0.7)               # "24%" click

add_sfx(make_whoosh(0.40, 280, 70), 16.08, gain=0.75)           # Trans 04->05 (Floor Dive)
add_sfx(make_thud(0.7, 120, 30), 16.45, gain=0.95)              # Heavy cast-iron anchor thud
add_sfx(make_click(), 17.01, gain=0.6)                          # "sprint"
add_sfx(make_thud(0.4, 95, 45), 18.55, gain=0.8)                # "anchor" crimson box

add_sfx(make_reverse_cymbal(0.55), 19.90, gain=0.7)             # Pre-iris swell
add_sfx(make_thud(0.45, 80, 35), 20.45, gain=0.85)              # Iris to Void Frame
add_sfx(make_click(), 21.27, gain=0.7)                          # "math."

add_sfx(make_whoosh(0.35, 500, 180), 21.98, gain=0.6)          # Trans 06->07 (Diagonal slice)
add_sfx(make_click(0.06, 1600), 22.35, gain=0.6)               # Banknote stack tap
add_sfx(make_chime(0.7, 1046.5), 25.53, gain=0.85)              # "+$500" positive mint gain chime

add_sfx(make_whoosh(0.32, 600, 120), 26.95, gain=0.8)          # Trans 07->08 (Whip Pan Left)
add_sfx(make_thud(0.5, 120, 35), 30.49, gain=0.95)              # "-$1,200" crimson drop
add_sfx(make_click(0.06, 1800), 30.52, gain=0.7)

add_sfx(make_whoosh(0.35, 320, 80), 32.25, gain=0.75)          # Trans 08->09 (Whip Tilt Down)
add_sfx(make_click(0.08, 950), 33.20, gain=0.6)                # Balance scale tilt clink
add_sfx(make_thud(0.45, 100, 40), 33.69, gain=0.9)              # "-$700" deficit impact

add_sfx(make_whoosh(0.40, 260, 65), 36.10, gain=0.75)          # Trans 09->10 (Floor Dive)
for tick_sec in np.linspace(38.6, 40.4, 10):
    add_sfx(make_click(0.02, 2800), tick_sec, gain=0.35)       # 17-year timeline ruler ticks
add_sfx(make_thud(0.65, 130, 30), 41.49, gain=1.0)              # "$12,000" debt climax thud

# Scene 10 -> 11 Epiphany Flash!
add_sfx(make_chime(1.2, 1318.5), 42.15, gain=0.9)              # Epiphany shimmer burst
add_sfx(make_thud(0.6, 70, 32), 42.25, gain=0.9)                # Epiphany arrival impact
add_sfx(make_click(), 44.19, gain=0.65)                         # "instant"
add_sfx(make_click(), 44.71, gain=0.65)                         # "risk-free"
add_sfx(make_chime(0.8, 1174.66), 45.35, gain=0.85)             # "24% return"

add_sfx(make_whoosh(0.40, 420, 110), 46.90, gain=0.7)          # Trans 11->12 (3D Z-Tumble)
add_sfx(make_chime(1.0, 1567.98), 48.79, gain=0.95)             # "guarantee" cyan truth chime
add_sfx(make_thud(0.45, 85, 38), 48.82, gain=0.8)

add_sfx(make_whoosh(0.35, 500, 180), 49.90, gain=0.6)          # Trans 12->13 (Diagonal slice)
add_sfx(make_bolt_snap(0.4), 52.45, gain=1.1)                   # Bolt cutters SNAP on rope!

add_sfx(make_reverse_cymbal(0.55), 52.95, gain=0.7)             # Pre-iris swell
add_sfx(make_thud(0.5, 80, 32), 53.50, gain=0.85)               # Iris to Final Resolution Void
add_sfx(make_click(), 54.19, gain=0.6)                          # "high-interest"
add_sfx(make_click(), 54.93, gain=0.6)                          # "debt first"
add_sfx(make_chime(1.5, 987.77), 56.49, gain=0.95)              # "WEALTH FLY" triumphant swell

# Master Mixdown via audio_mixer engine
music_stem = np.column_stack([music_left, music_right])
sfx_stem = np.column_stack([sfx_mix, sfx_mix])

master_wav_path = os.path.join(out_dir, "master_audio.wav")
master_mp3_path = os.path.join(out_dir, "master_audio.mp3")

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stem,
    sfx=sfx_stem,
    sr=sample_rate,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path
)

print_telemetry_report(telemetry)
print(f"Encoded master audio MP3 to {master_mp3_path}")
