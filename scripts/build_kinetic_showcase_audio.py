import os
import sys
from math import gcd
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 18.50  # 1,110 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/kinetic-showcase"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = os.path.join(out_dir, "voiceover_gemini_original_raw.wav")

raw_audio, raw_sr = sf.read(raw_audio_path, dtype="float32")
if raw_audio.ndim > 1:
    raw_audio = np.mean(raw_audio, axis=1)

if raw_sr != sample_rate:
    g = gcd(sample_rate, raw_sr)
    resampled_voice = scipy.signal.resample_poly(
        raw_audio, sample_rate // g, raw_sr // g
    ).astype(np.float32)
else:
    resampled_voice = raw_audio.astype(np.float32)

aligned_voice = np.zeros(total_samples, dtype=np.float32)
copy_len = min(len(resampled_voice), total_samples)
aligned_voice[:copy_len] = resampled_voice[:copy_len]

# Plate reverb decay tail on final word "clarity." (16.18s -> 18.10s)
reverb_start = int(16.18 * sample_rate)
reverb_end = min(total_samples, int(18.10 * sample_rate))
tail_slice_end = min(total_samples, int(16.65 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)

delays = [
    int(0.038 * sample_rate),
    int(0.078 * sample_rate),
    int(0.128 * sample_rate),
    int(0.188 * sample_rate),
    int(0.265 * sample_rate),
    int(0.365 * sample_rate),
]
decays = [0.68, 0.52, 0.38, 0.26, 0.17, 0.09]
for d, g_val in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g_val * 0.42

reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.48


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
# MUSIC BED: 100 BPM Modern Editorial Pulse & Rhodes (Em9 -> Cmaj7 -> Gmaj7 -> D6)
# ==============================================================================
np.random.seed(42)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.30 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.11 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.20 * np.sin(2 * np.pi * freq * 7.01 * t) * np.exp(-t * 22.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.78)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2300 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_pad_chord(notes, start_time, dur_time, vel=0.40):
    for midi_note, pan in notes:
        freq = 440.0 * (2.0 ** ((midi_note - 69) / 12.0))
        tone = apply_fades(
            generate_rhodes_tone(freq, dur_time, vel),
            fade_len=int(0.08 * sample_rate),
        )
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
    [(52, -0.4), (59, 0.3), (62, -0.2), (66, 0.4), (71, 0.0)],
    [(48, -0.5), (55, 0.2), (59, -0.3), (64, 0.3), (67, 0.1)],
    [(55, -0.4), (59, 0.4), (62, -0.2), (66, 0.2), (71, -0.1)],
    [(50, -0.3), (57, 0.3), (62, -0.4), (66, 0.2), (71, 0.1)],
]

chord_dur = 60.0 / 100.0 * 8.0  # 4.80s per bar
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.5, vel=0.38)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [82.41, 65.41, 98.00, 73.42]
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.20 * np.sin(2 * np.pi * freq * t) + 0.05 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.10 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.65
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.65
    bass_t += chord_dur
    b_idx += 1

# Smooth intro & outro envelope
music_env = np.ones(total_samples, dtype=np.float32)
fin_idx = int(0.35 * sample_rate)
music_env[:fin_idx] *= np.linspace(0.22, 1.0, fin_idx)
fout_idx = int(16.65 * sample_rate)
music_env[fout_idx:] *= np.linspace(1.0, 0.0, total_samples - fout_idx) ** 1.7
music_left *= music_env
music_right *= music_env

# ==============================================================================
# KINETIC FOLEY & SOUND DESIGN (Locked to exact 60 FPS Whisper Peaks)
# ==============================================================================
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)


def add_transient(sig_left, sig_right, at_time, gain=1.0):
    idx = int(at_time * sample_rate)
    if idx < 0 or idx >= total_samples:
        return
    n = min(len(sig_left), total_samples - idx)
    sfx_left[idx:idx + n] += sig_left[:n] * gain
    sfx_right[idx:idx + n] += sig_right[:n] * gain


def gen_sub_bass_thud(dur=0.40, freq_start=122, freq_end=34, punch=1.0):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = np.geomspace(freq_start, freq_end, n)
    phase = 2 * np.pi * np.cumsum(freqs) / sample_rate
    env = np.exp(-t * 10.0) * (1.0 - np.exp(-t * 240.0))
    sig = np.sin(phase) * env * punch
    click_len = int(0.008 * sample_rate)
    sig[:click_len] += np.random.randn(click_len) * np.linspace(0.25, 0.0, click_len) * 0.35
    return sig * 0.85, sig * 0.85


def gen_glass_shatter_burst(dur=0.42):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * np.exp(-t * 16.0) * 0.35
    b, a = scipy.signal.butter(2, [2400 / (sample_rate / 2), 9000 / (sample_rate / 2)], btype="band")
    crackle = scipy.signal.lfilter(b, a, noise)
    shards = np.zeros(n)
    for idx_s in range(6):
        delay = int(idx_s * 0.022 * sample_rate)
        freq = 3200 + idx_s * 680
        seg_n = n - delay
        if seg_n > 0:
            ts = np.linspace(0, seg_n / sample_rate, seg_n, endpoint=False)
            shards[delay:] += np.sin(2 * np.pi * freq * ts) * np.exp(-ts * 32.0) * 0.15
    left = (crackle * 0.9 + shards * 0.85) * 0.72
    right = (crackle * 0.75 + np.roll(shards, 180) * 0.95) * 0.72
    return left, right


def gen_metallic_tick(dur=0.05, base_freq=4000):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tone = (
        np.sin(2 * np.pi * base_freq * t) * 0.5
        + np.sin(2 * np.pi * (base_freq * 1.62) * t) * 0.3
    )
    sig = tone * np.exp(-t * 100.0) * 0.42
    return sig * 0.80, sig * 0.86


def gen_directional_whoosh(dur=0.20, direction="diagonal"):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.34
    b, a = scipy.signal.butter(2, [340 / (sample_rate / 2), 3400 / (sample_rate / 2)], btype="band")
    whoosh = scipy.signal.lfilter(b, a, noise) * (np.sin(np.pi * (t / dur)) ** 2.0)
    ramp = np.linspace(0, 1, n)
    if direction == "left_to_right":
        return whoosh * np.cos(ramp * np.pi / 2), whoosh * np.sin(ramp * np.pi / 2)
    return whoosh * 0.85, whoosh * 0.85


# Scene 1 (0.00 - 3.93s): Shatter at 1.80s (f108) + transition at 3.80s
add_transient(*gen_metallic_tick(0.05, 3600), 0.56, gain=0.55)       # "heats up"
add_transient(*gen_glass_shatter_burst(0.42), 1.80, gain=0.86)     # "shatters" f108
add_transient(*gen_sub_bass_thud(0.32, 110, 38, 0.85), 1.80, gain=0.72)
add_transient(*gen_directional_whoosh(0.18, "diagonal"), 3.78, gain=0.90)

# Scene 2 (3.93 - 7.90s): Collide at 4.73s (f284) + Slam at 6.40s (f384)
add_transient(*gen_sub_bass_thud(0.36, 128, 36, 0.92), 4.73, gain=0.82)  # "collide"
add_transient(*gen_metallic_tick(0.05, 4400), 4.73, gain=0.68)
add_transient(*gen_sub_bass_thud(0.45, 138, 32, 1.05), 6.40, gain=0.90)  # "slams"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 7.72, gain=0.92)

# Scene 3 (7.90 - 12.33s): Stretch 8.30s + Morph 10.17s + 3D Flip 11.10s
add_transient(*gen_metallic_tick(0.05, 3400), 8.32, gain=0.56)       # "Hold"
add_transient(*gen_directional_whoosh(0.16, "diagonal"), 10.15, gain=0.66)  # "shift"
add_transient(*gen_metallic_tick(0.06, 4200), 11.12, gain=0.66)      # "flip"
add_transient(*gen_sub_bass_thud(0.40, 116, 34, 0.92), 12.16, gain=0.90)

# Scene 4 (12.33 - 18.50s): Type Strike ticks + Scatter + Clarity punch-in
for idx_t in range(4):
    add_transient(*gen_metallic_tick(0.04, 4100 + idx_t * 160), 13.06 + idx_t * 0.035, gain=0.52)
add_transient(*gen_directional_whoosh(0.18, "diagonal"), 14.36, gain=0.78)  # "scatters"
add_transient(*gen_sub_bass_thud(0.42, 118, 36, 0.90), 16.17, gain=0.80)    # "clarity."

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
