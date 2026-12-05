import os
import sys
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 74.50  # 4,470 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/hsa-vault"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = "/home/phyroosh/anymyn/videos/money-management-part-11/audio/voiceover_elevenlabs_original.wav"

# Load real 24kHz mono WAV and resample cleanly to 44.1kHz mono float32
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

# Subtle airy hall reverb tail on final word "vault." (71.96s -> 73.95s)
reverb_start = int(71.96 * sample_rate)
reverb_end = min(total_samples, int(73.95 * sample_rate))
tail_slice_end = min(total_samples, int(72.36 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)

delays = [
    int(0.038 * sample_rate),
    int(0.076 * sample_rate),
    int(0.122 * sample_rate),
    int(0.180 * sample_rate),
    int(0.255 * sample_rate),
    int(0.355 * sample_rate),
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
# MUSIC BED: 90 BPM Warm Minimalist Ambient Rhodes Pad in E Minor / Major Lift
# ==============================================================================
np.random.seed(11)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.36 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.13 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.05 * np.sin(2 * np.pi * freq * 4 * t)
    tine = 0.24 * np.sin(2 * np.pi * freq * 7.04 * t) * np.exp(-t * 24.0)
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


# Em9 -> Cmaj9 -> Gmaj7 -> Dadd9 progression (8 beats @ 90 BPM = 5.333s per bar)
chords = [
    [(52, -0.4), (55, 0.3), (59, -0.2), (62, 0.4), (66, 0.0)],
    [(48, -0.5), (55, 0.2), (59, -0.3), (62, 0.3), (67, 0.1)],
    [(43, -0.4), (55, 0.4), (59, -0.2), (62, 0.2), (66, -0.1)],
    [(50, -0.3), (57, 0.3), (61, -0.4), (64, 0.2), (66, 0.1)],
]

chord_dur = 5.3333
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.55, vel=0.40)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [82.41, 65.41, 49.00, 73.42]  # E2, C2, G1, D2
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.21 * np.sin(2 * np.pi * freq * t) + 0.06 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.66
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.66
    bass_t += chord_dur
    b_idx += 1

# Subtle momentum hi-hat tick during S07 Triple-Gate Proof (31.65s - 37.88s)
hat_step = 60.0 / 90.0 / 2.0  # 16th-pulse feel
hat_t = 31.96
while hat_t < 37.60:
    n_h = int(0.032 * sample_rate)
    t_h = np.linspace(0, 0.032, n_h, endpoint=False)
    noise_h = np.random.randn(n_h) * np.exp(-t_h * 165.0) * 0.075
    b_h, a_h = scipy.signal.butter(2, 6500 / (sample_rate / 2), btype="high")
    hat = scipy.signal.lfilter(b_h, a_h, noise_h)
    idx_h = int(hat_t * sample_rate)
    end_h = min(total_samples, idx_h + n_h)
    if end_h > idx_h:
        music_left[idx_h:end_h] += hat[:end_h - idx_h] * 0.72
        music_right[idx_h:end_h] += hat[:end_h - idx_h] * 0.88
    hat_t += hat_step

# Dramatic contour: S05 "miss." breath vacuum + 2.2s final exponential fadeout
music_env = np.ones(total_samples, dtype=np.float32)
vac_s, vac_e = int(25.10 * sample_rate), int(25.75 * sample_rate)
music_env[vac_s:vac_e] = np.linspace(1.0, 0.10, vac_e - vac_s)
music_env[vac_e:vac_e + int(0.20 * sample_rate)] = np.linspace(0.10, 1.0, int(0.20 * sample_rate))

fin_idx = int(0.45 * sample_rate)
music_env[:fin_idx] *= np.linspace(0.18, 1.0, fin_idx)
fout_idx = int(72.20 * sample_rate)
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


# S01 (0.00 - 5.80s): Hook & Tax Toll Gates
add_transient(*gen_sub_bass_thud(0.45, 115, 36, 1.0), 0.04, gain=0.92)
add_transient(*gen_metallic_tick(0.06, 3900), 2.26, gain=0.58)  # "end."
add_transient(*gen_metallic_tick(0.06, 3900), 5.20, gain=0.58)  # "start,"
add_transient(*gen_directional_whoosh(0.18, "left_to_right"), 5.63, gain=0.92)

# S02 (5.80 - 11.60s): Zero Times Vault Dial
add_transient(*gen_glass_clink(0.22, 3400), 6.96, gain=0.70)
add_transient(*gen_shimmer_burst(0.32), 10.22, gain=0.60)  # "zero times."
add_transient(*gen_directional_whoosh(0.22, "diagonal"), 11.40, gain=0.90)

# S03 (11.60 - 15.43s): HSA Reveal
add_transient(*gen_sub_bass_thud(0.40, 120, 38, 0.90), 12.88, gain=0.78)  # "HSA"
add_transient(*gen_sub_bass_thud(0.42, 115, 34, 0.95), 15.27, gain=0.92)  # iris out

# S04 (15.43 - 23.90s): Debit Card & 80% Cash Trap
add_transient(*gen_metallic_tick(0.06, 4200), 16.38, gain=0.55)  # "qualifies"
add_transient(*gen_paper_thump(0.20, 0.75), 20.24, gain=0.68)  # "debit card"
add_transient(*gen_paper_thump(0.22, 0.82), 21.74, gain=0.75)  # "80%"
add_transient(*gen_directional_whoosh(0.18, "right_to_left"), 23.73, gain=0.92)

# S05 (23.90 - 25.63s): Here Is What They Miss
add_transient(*gen_metallic_tick(0.06, 4600), 24.88, gain=0.62)  # "what"
add_transient(*gen_directional_whoosh(0.20, "dive"), 25.43, gain=0.92)

# S06 (25.63 - 31.65s): Index Fund Skips 3x
add_transient(*gen_metallic_tick(0.05, 3400), 29.86, gain=0.55)  # "three"
add_transient(*gen_metallic_tick(0.05, 3900), 30.44, gain=0.55)  # "times"
add_transient(*gen_shimmer_burst(0.35), 31.48, gain=0.92)  # Epiphany Flash

# S07 (31.65 - 38.15s): Zero Tax In / Grows / Out
add_transient(*gen_glass_clink(0.20, 3100), 31.96, gain=0.65)  # Gate 1
add_transient(*gen_glass_clink(0.20, 3600), 33.58, gain=0.68)  # Gate 2
add_transient(*gen_glass_clink(0.22, 4200), 35.40, gain=0.72)  # Gate 3
add_transient(*gen_sub_bass_thud(0.42, 118, 34, 0.95), 37.98, gain=0.90)  # iris

# S08 (38.15 - 43.67s): $4,400/yr x 30 yrs
add_transient(*gen_paper_thump(0.20, 0.78), 39.78, gain=0.75)  # "$4,400"
add_transient(*gen_metallic_tick(0.06, 3700), 42.74, gain=0.58)  # "30 years"
add_transient(*gen_directional_whoosh(0.22, "diagonal"), 43.47, gain=0.92)

# S09 (43.67 - 51.93s): $340K vs $546K Climax
add_transient(*gen_sub_bass_thud(0.40, 110, 34, 0.90), 46.24, gain=0.78)  # "$340,000"
add_transient(*gen_glass_clink(0.26, 4400), 49.70, gain=0.75)  # "$546,000"
add_transient(*gen_sub_bass_thud(0.45, 130, 36, 0.95), 49.72, gain=0.85)
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 51.77, gain=0.92)

# S10 (51.93 - 59.47s): Receipts Time Capsule
add_transient(*gen_paper_thump(0.18, 0.72), 55.66, gain=0.70)  # "receipts"
add_transient(*gen_glass_clink(0.22, 3800), 57.40, gain=0.68)  # "tax-free"
add_transient(*gen_directional_whoosh(0.22, "z_tumble"), 59.27, gain=0.90)

# S11 (59.47 - 63.83s): Age 65 Unlock
add_transient(*gen_metallic_tick(0.06, 4300), 60.02, gain=0.68)  # padlock click "65"
add_transient(*gen_sub_bass_thud(0.42, 115, 34, 0.95), 63.67, gain=0.92)  # iris

# S12 (63.83 - 74.50s): Stealth Retirement Vault
add_transient(*gen_sub_bass_thud(0.42, 110, 35, 0.90), 63.85, gain=0.85)
add_transient(*gen_metallic_tick(0.06, 3900), 66.66, gain=0.62)  # "invest it"
add_transient(*gen_metallic_tick(0.06, 4100), 67.66, gain=0.62)  # "guard"
add_transient(*gen_sub_bass_thud(0.55, 115, 32, 0.95), 71.96, gain=0.82)  # "vault."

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
