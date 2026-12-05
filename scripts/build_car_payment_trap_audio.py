import os
import sys
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 67.00  # 4,020 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/car-payment-trap"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = "/home/phyroosh/anymyn/videos/money-management-part-12/audio/voiceover_gemini_raw.wav"

raw_audio, raw_sr = sf.read(raw_audio_path, dtype="float32")
if raw_audio.ndim > 1:
    raw_audio = np.mean(raw_audio, axis=1)

if raw_sr != sample_rate:
    from math import gcd
    g = gcd(sample_rate, raw_sr)
    resampled_voice = scipy.signal.resample_poly(raw_audio, sample_rate // g, raw_sr // g).astype(np.float32)
else:
    resampled_voice = raw_audio.astype(np.float32)

aligned_voice = np.zeros(total_samples, dtype=np.float32)
copy_len = min(len(resampled_voice), total_samples)
aligned_voice[:copy_len] = resampled_voice[:copy_len]

# Airy plate reverb decay tail on final word "future." (64.60s -> 66.55s)
reverb_start = int(64.60 * sample_rate)
reverb_end = min(total_samples, int(66.55 * sample_rate))
tail_slice_end = min(total_samples, int(65.00 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)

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
            reverb_tail[i + d] += tail_signal[i] * g_val * 0.42

reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.46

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
# MUSIC BED: 92 BPM Warm Analog Rhodes Pad (Am9 -> Fmaj7 -> Cmaj7 -> G6)
# ==============================================================================
np.random.seed(12)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.34 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.12 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.05 * np.sin(2 * np.pi * freq * 4 * t)
    tine = 0.22 * np.sin(2 * np.pi * freq * 7.04 * t) * np.exp(-t * 24.0)
    body = (f1 + f2 + f3 + f4) * np.exp(-t * 0.80)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2400 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_pad_chord(notes, start_time, dur_time, vel=0.40):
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


# Am9 -> Fmaj7 -> Cmaj7 -> G6 (8 beats @ 92 BPM = 5.2174s per bar)
chords = [
    [(57, -0.4), (60, 0.3), (64, -0.2), (67, 0.4), (71, 0.0)],
    [(53, -0.5), (57, 0.2), (60, -0.3), (64, 0.3), (69, 0.1)],
    [(48, -0.4), (55, 0.4), (59, -0.2), (64, 0.2), (67, -0.1)],
    [(55, -0.3), (59, 0.3), (62, -0.4), (64, 0.2), (67, 0.1)],
]

chord_dur = 60.0 / 92.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.55, vel=0.40)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [110.00, 87.31, 65.41, 98.00]  # A2, F2, C2, G2
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.20 * np.sin(2 * np.pi * freq * t) + 0.06 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.66
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.66
    bass_t += chord_dur
    b_idx += 1

# Subtle momentum pulse during S07-S08 ($500/mo compounding to $1.14M+)
hat_step = 60.0 / 92.0 / 2.0
hat_t = 31.84
while hat_t < 42.60:
    n_h = int(0.032 * sample_rate)
    t_h = np.linspace(0, 0.032, n_h, endpoint=False)
    noise_h = np.random.randn(n_h) * np.exp(-t_h * 165.0) * 0.072
    b_h, a_h = scipy.signal.butter(2, 6500 / (sample_rate / 2), btype="high")
    hat = scipy.signal.lfilter(b_h, a_h, noise_h)
    idx_h = int(hat_t * sample_rate)
    end_h = min(total_samples, idx_h + n_h)
    if end_h > idx_h:
        music_left[idx_h:end_h] += hat[:end_h - idx_h] * 0.72
        music_right[idx_h:end_h] += hat[:end_h - idx_h] * 0.88
    hat_t += hat_step

# Dramatic contour: S05 "five." breath vacuum + 2.0s final exponential fadeout
music_env = np.ones(total_samples, dtype=np.float32)
vac_s, vac_e = int(26.70 * sample_rate), int(27.32 * sample_rate)
music_env[vac_s:vac_e] = np.linspace(1.0, 0.12, vac_e - vac_s)
music_env[vac_e:vac_e + int(0.20 * sample_rate)] = np.linspace(0.12, 1.0, int(0.20 * sample_rate))

fin_idx = int(0.45 * sample_rate)
music_env[:fin_idx] *= np.linspace(0.18, 1.0, fin_idx)
fout_idx = int(64.95 * sample_rate)
music_env[fout_idx:] *= np.linspace(1.0, 0.0, total_samples - fout_idx) ** 1.8

music_left *= music_env
music_right *= music_env

# ==============================================================================
# BESPOKE SOUND DESIGN TRANSIENTS & FOLEY (Locked to Real Whisper & 60fps Cuts)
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


def gen_sub_bass_thud(dur=0.45, freq_start=115, freq_end=34, punch=1.0):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = np.geomspace(freq_start, freq_end, n)
    phase = 2 * np.pi * np.cumsum(freqs) / sample_rate
    env = np.exp(-t * 9.5) * (1.0 - np.exp(-t * 220.0))
    sig = np.sin(phase) * env * punch
    click_len = int(0.008 * sample_rate)
    sig[:click_len] += np.random.randn(click_len) * np.linspace(0.25, 0.0, click_len) * 0.35
    return sig * 0.85, sig * 0.85


def gen_directional_whoosh(dur=0.22, direction="diagonal"):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.34
    if direction == "dive":
        b, a = scipy.signal.butter(2, [180 / (sample_rate / 2), 1400 / (sample_rate / 2)], btype="band")
    elif direction == "z_tumble":
        b, a = scipy.signal.butter(2, [280 / (sample_rate / 2), 2600 / (sample_rate / 2)], btype="band")
    else:
        b, a = scipy.signal.butter(2, [350 / (sample_rate / 2), 3600 / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise)
    whoosh = filtered * (np.sin(np.pi * (t / dur)) ** 2.0)
    ramp = np.linspace(0, 1, n)
    if direction == "left_to_right":
        return whoosh * np.cos(ramp * np.pi / 2), whoosh * np.sin(ramp * np.pi / 2)
    if direction == "right_to_left":
        return whoosh * np.sin(ramp * np.pi / 2), whoosh * np.cos(ramp * np.pi / 2)
    return whoosh * 0.86, whoosh * 0.86


def gen_metallic_tick(dur=0.06, base_freq=3800):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tone = (
        np.sin(2 * np.pi * base_freq * t) * 0.5
        + np.sin(2 * np.pi * (base_freq * 1.62) * t) * 0.3
        + np.sin(2 * np.pi * (base_freq * 2.41) * t) * 0.2
    )
    sig = tone * np.exp(-t * 95.0) * 0.42
    return sig * 0.78, sig * 0.88


def gen_glass_clink(dur=0.22, pitch_hz=3200):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    chime = (np.sin(2 * np.pi * pitch_hz * t) * 0.5 + np.sin(2 * np.pi * (pitch_hz * 1.53) * t) * 0.3) * np.exp(-t * 36.0)
    tap = np.sin(2 * np.pi * 260 * t) * np.exp(-t * 45.0) * 0.45
    sig = (chime * 0.45 + tap) * 0.70
    return sig, sig


def gen_paper_thump(dur=0.18, punch=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    thump = np.sin(2 * np.pi * 92 * t) * np.exp(-t * 28.0) * punch
    noise = np.random.randn(n) * 0.22 * np.exp(-t * 24.0)
    b, a = scipy.signal.butter(2, [1200 / (sample_rate / 2), 5500 / (sample_rate / 2)], btype="band")
    sig = thump + scipy.signal.lfilter(b, a, noise)
    return sig * 0.85, sig * 0.85


def gen_shimmer_burst(dur=0.38):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    partials = [2200, 3100, 4200, 5600, 7400]
    shimmer = np.zeros(n)
    for p in partials:
        shimmer += np.sin(2 * np.pi * p * t + np.random.uniform(0, 2 * np.pi)) / np.sqrt(p / 1000.0)
    sig = shimmer * (np.sin(np.pi * (t / dur)) ** 1.4) * np.exp(-t * 4.5) * 0.16
    return sig * 0.85, sig * 1.0


# S01 (0.00 - 6.13s): Hook & 50% Value Fracture
add_transient(*gen_sub_bass_thud(0.45, 115, 36, 1.0), 0.04, gain=0.92)
add_transient(*gen_metallic_tick(0.06, 4100), 1.82, gain=0.60)  # "$800"
add_transient(*gen_paper_thump(0.20, 0.78), 4.54, gain=0.72)    # "loses half"
add_transient(*gen_directional_whoosh(0.18, "left_to_right"), 5.96, gain=0.92)

# S02 (6.13 - 11.60s): Driveway Habit -> $1M+ Theft
add_transient(*gen_paper_thump(0.18, 0.72), 6.82, gain=0.68)    # "driveway"
add_transient(*gen_sub_bass_thud(0.42, 120, 36, 0.92), 9.54, gain=0.82)  # "million"
add_transient(*gen_sub_bass_thud(0.42, 115, 34, 0.95), 11.43, gain=0.90) # black_hole_iris

# S03 (11.60 - 16.97s): Dealers Monthly Payment Illusion
add_transient(*gen_metallic_tick(0.06, 3800), 12.76, gain=0.58)  # "not"
add_transient(*gen_metallic_tick(0.06, 4300), 15.58, gain=0.60)  # "payment"
add_transient(*gen_directional_whoosh(0.20, "diagonal"), 16.77, gain=0.90)

# S04 (16.97 - 21.43s): $50,000 Across 6 Years + Interest
add_transient(*gen_paper_thump(0.18, 0.74), 17.88, gain=0.70)   # "$50,000"
add_transient(*gen_metallic_tick(0.06, 3600), 19.66, gain=0.58) # "six years"
add_transient(*gen_directional_whoosh(0.18, "dive"), 21.28, gain=0.92)

# S05 (21.43 - 27.08s): Pay $60,000 vs Worth $22,000
add_transient(*gen_sub_bass_thud(0.40, 118, 36, 0.90), 22.14, gain=0.80)  # "$60,000"
add_transient(*gen_paper_thump(0.20, 0.78), 24.92, gain=0.74)   # "$22,000"
add_transient(*gen_directional_whoosh(0.18, "right_to_left"), 26.92, gain=0.92)

# S06 (27.08 - 31.53s): Loan to Loan Burns Growth
add_transient(*gen_metallic_tick(0.06, 3500), 28.88, gain=0.58) # "loan"
add_transient(*gen_paper_thump(0.20, 0.75), 29.62, gain=0.72)   # "burns"
add_transient(*gen_shimmer_burst(0.35), 31.36, gain=0.92)       # Epiphany Flash pivot

# S07 (31.53 - 38.98s): $20,000 Used Car + $500/mo Index Fund
add_transient(*gen_glass_clink(0.22, 3400), 32.66, gain=0.68)   # "$20,000"
add_transient(*gen_metallic_tick(0.06, 4200), 35.04, gain=0.62) # "pay it off fast"
add_transient(*gen_glass_clink(0.22, 3900), 36.28, gain=0.70)   # "$500"
add_transient(*gen_directional_whoosh(0.20, "diagonal"), 38.79, gain=0.92)

# S08 (38.98 - 43.03s): 35 Years -> $1.14M+
add_transient(*gen_metallic_tick(0.06, 3700), 39.38, gain=0.58) # "35"
add_transient(*gen_glass_clink(0.26, 4400), 41.20, gain=0.76)   # "$1.1 million"
add_transient(*gen_sub_bass_thud(0.45, 130, 36, 0.95), 41.22, gain=0.84)
add_transient(*gen_directional_whoosh(0.22, "z_tumble"), 42.83, gain=0.90)

# S09 (43.03 - 48.45s): Follow the 20 / 3 / 8 Rule
add_transient(*gen_metallic_tick(0.06, 3900), 46.29, gain=0.65) # "20"
add_transient(*gen_metallic_tick(0.06, 4200), 47.07, gain=0.65) # "3"
add_transient(*gen_metallic_tick(0.06, 4600), 47.67, gain=0.68) # "8"
add_transient(*gen_directional_whoosh(0.20, "diagonal"), 48.27, gain=0.90)

# S10 (48.45 - 57.40s): 20% Down / 3 Years / 8% Gross Income
add_transient(*gen_glass_clink(0.20, 3500), 48.84, gain=0.68)   # "20%"
add_transient(*gen_glass_clink(0.20, 3800), 52.88, gain=0.68)   # "three years"
add_transient(*gen_glass_clink(0.22, 4100), 55.30, gain=0.70)   # "8%"
add_transient(*gen_sub_bass_thud(0.42, 115, 34, 0.95), 57.23, gain=0.90) # black_hole_iris

# S11 (57.40 - 59.97s): Breaks That Rule -> Walk Away
add_transient(*gen_paper_thump(0.20, 0.80), 58.04, gain=0.75)   # "breaks"
add_transient(*gen_directional_whoosh(0.18, "left_to_right"), 59.80, gain=0.92)

# S12 (59.97 - 62.57s): Buy Reliable, End Forever Payment
add_transient(*gen_metallic_tick(0.06, 4200), 61.70, gain=0.65) # "forever"
add_transient(*gen_shimmer_burst(0.35), 62.38, gain=0.92)       # epiphany_flash

# S13 (62.57 - 67.00s): Put That Million Dollars Back In Your Future
add_transient(*gen_sub_bass_thud(0.45, 112, 34, 0.90), 63.12, gain=0.84) # "million dollars"
add_transient(*gen_glass_clink(0.26, 4300), 64.66, gain=0.62)            # "future."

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
