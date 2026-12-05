import os
import sys
import subprocess
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 61.50  # 3690 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/time-to-run"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = "/home/phyroosh/.gemini/antigravity/brain/252a45de-6df1-441b-bc5a-ac5776ef9479/.user_uploaded/uploaded_media_1795968240015.mp3"

# Natural editorial alignment onto 61.50s / 3690-frame timeline (all tempos 1.00x - 1.22x)
cuts = [
    ("S01_A",  0.00,  2.90,  0.00,  2.66),
    ("S01_B",  3.30,  5.74,  2.88,  5.32),
    ("S02",    6.34, 10.48,  5.62,  9.72),
    ("S03_A", 11.10, 12.50, 10.08, 11.38),
    ("S03_B", 12.80, 16.00, 11.58, 14.30),
    ("S03_C", 16.48, 18.88, 14.50, 16.52),
    ("S04_A", 19.44, 21.00, 16.82, 18.14),
    ("S04_B", 21.24, 24.92, 18.32, 21.38),
    ("S04_C", 25.30, 29.80, 21.56, 25.24),
    ("S05",   30.20, 32.36, 25.56, 27.44),
    ("S06",   32.98, 35.86, 27.78, 30.30),
    ("S07_A", 36.30, 37.68, 30.62, 31.82),
    ("S07_B", 37.86, 40.12, 31.98, 33.94),
    ("S07_C", 40.38, 43.42, 34.10, 36.74),
    ("S08_A", 43.92, 48.10, 37.08, 40.54),
    ("S08_B", 48.32, 48.96, 40.84, 41.44),
    ("S08_C", 49.24, 50.48, 41.68, 42.84),
    ("S09_AB",51.14, 55.26, 43.18, 46.72),
    ("S09_C", 55.48, 59.16, 46.92, 50.00),
    ("S10",   59.54, 61.28, 50.32, 51.96),
    ("S11",   61.58, 64.16, 52.28, 54.68),
    ("S12_A", 64.62, 65.36, 55.02, 55.72),
    ("S12_B", 65.56, 66.34, 55.94, 56.68),
    ("S12_C", 66.56, 68.38, 56.90, 58.68),
]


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


aligned_voice = np.zeros(total_samples, dtype=np.float32)

for cid, raw_start, raw_end, tgt_start, tgt_end in cuts:
    raw_dur = raw_end - raw_start
    tgt_dur = tgt_end - tgt_start
    tempo = raw_dur / tgt_dur

    tmp_in = f"/tmp/ttr_{cid}_raw.wav"
    tmp_out = f"/tmp/ttr_{cid}_stretched.wav"

    subprocess.run(
        [
            "ffmpeg", "-y", "-ss", f"{raw_start:.3f}", "-to", f"{raw_end:.3f}",
            "-i", raw_audio_path, "-ar", str(sample_rate), "-ac", "1", tmp_in,
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )

    if abs(tempo - 1.0) > 0.01:
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", tmp_in,
                "-filter:a", f"atempo={tempo:.4f}",
                "-ar", str(sample_rate), "-ac", "1", tmp_out,
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=True,
        )
        clip_path = tmp_out
    else:
        clip_path = tmp_in

    clip, _ = sf.read(clip_path)
    if clip.ndim > 1:
        clip = clip[:, 0]
    clip = apply_fades(clip)

    tgt_idx = int(tgt_start * sample_rate)
    end_idx = min(total_samples, tgt_idx + len(clip))
    clip_len = end_idx - tgt_idx
    aligned_voice[tgt_idx:end_idx] += clip[:clip_len]
    print(f"Placed {cid:7s}: raw {raw_start:5.2f}-{raw_end:5.2f}s -> tgt {tgt_start:5.2f}-{tgt_end:5.2f}s (tempo {tempo:4.2f}x)")

# 1.5s airy hall reverb tail on final word "run." (58.30s -> 60.20s)
reverb_start = int(58.30 * sample_rate)
reverb_end = int(60.20 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(58.72 * sample_rate)].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)

delays = [
    int(0.038 * sample_rate),
    int(0.074 * sample_rate),
    int(0.118 * sample_rate),
    int(0.175 * sample_rate),
    int(0.245 * sample_rate),
    int(0.340 * sample_rate),
]
decays = [0.70, 0.54, 0.40, 0.28, 0.18, 0.10]
for d, g in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g * 0.44

reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.48

voice_wav_path = os.path.join(out_dir, "voiceover_aligned.wav")
sf.write(voice_wav_path, aligned_voice, sample_rate)
print(f"Saved aligned voiceover -> {voice_wav_path}")

# ==============================================================================
# MUSIC BED: 88 BPM Minimalist Lo-Fi Ambient Rhodes Pad in D Minor
# ==============================================================================
np.random.seed(42)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.38 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.14 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.05 * np.sin(2 * np.pi * freq * 4 * t)
    tine = 0.26 * np.sin(2 * np.pi * freq * 7.08 * t) * np.exp(-t * 24.0)
    body = (f1 + f2 + f3 + f4) * np.exp(-t * 0.85)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2400 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_pad_chord(notes, start_time, dur_time, vel=0.42):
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
    [(50, -0.4), (53, 0.3), (57, -0.2), (60, 0.4), (64, 0.0)],
    [(46, -0.5), (53, 0.2), (57, -0.3), (62, 0.3), (65, 0.1)],
    [(43, -0.4), (58, 0.4), (62, -0.2), (65, 0.2), (69, -0.1)],
    [(45, -0.3), (52, 0.3), (55, -0.4), (61, 0.2), (65, 0.1)],
]

chord_dur = 5.4545
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.6, vel=0.42)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [73.42, 58.27, 49.00, 55.00]
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.22 * np.sin(2 * np.pi * freq * t) + 0.06 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.68
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.68
    bass_t += chord_dur
    b_idx += 1

# Subtle rhythmic hi-hat pulse during S07 climb (30.62s - 36.74s)
hat_step = 60.0 / 88.0 / 2.0
hat_t = 30.62
while hat_t < 36.60:
    n_h = int(0.035 * sample_rate)
    t_h = np.linspace(0, 0.035, n_h, endpoint=False)
    noise_h = np.random.randn(n_h) * np.exp(-t_h * 160.0) * 0.08
    b_h, a_h = scipy.signal.butter(2, 6500 / (sample_rate / 2), btype="high")
    hat = scipy.signal.lfilter(b_h, a_h, noise_h)
    idx_h = int(hat_t * sample_rate)
    end_h = min(total_samples, idx_h + n_h)
    if end_h > idx_h:
        music_left[idx_h:end_h] += hat[:end_h - idx_h] * 0.72
        music_right[idx_h:end_h] += hat[:end_h - idx_h] * 0.88
    hat_t += hat_step

# Dramatic contour: S05 "loses." pause vacuum + S10 dark hold + 2.0s exponential fadeout
music_env = np.ones(total_samples, dtype=np.float32)
vac_s, vac_e = int(26.95 * sample_rate), int(27.60 * sample_rate)
music_env[vac_s:vac_e] = np.linspace(1.0, 0.08, vac_e - vac_s)
music_env[vac_e:vac_e + int(0.18 * sample_rate)] = np.linspace(0.08, 1.0, int(0.18 * sample_rate))

dark_s, dark_e = int(50.32 * sample_rate), int(52.10 * sample_rate)
music_env[dark_s:dark_e] *= 0.35

fin_idx = int(0.50 * sample_rate)
music_env[:fin_idx] *= np.linspace(0.15, 1.0, fin_idx)
fout_idx = int(59.40 * sample_rate)
music_env[fout_idx:] *= np.linspace(1.0, 0.0, total_samples - fout_idx) ** 1.8

music_left *= music_env
music_right *= music_env

# ==============================================================================
# BESPOKE SOUND DESIGN TRANSIENTS & FOLEY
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


def gen_sub_bass_thud(dur=0.45, freq_start=110, freq_end=34, punch=1.0):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = np.geomspace(freq_start, freq_end, n)
    phase = 2 * np.pi * np.cumsum(freqs) / sample_rate
    env = np.exp(-t * 9.5) * (1.0 - np.exp(-t * 220.0))
    sig = np.sin(phase) * env * punch
    click_len = int(0.008 * sample_rate)
    sig[:click_len] += np.random.randn(click_len) * np.linspace(0.25, 0.0, click_len) * 0.35
    return sig * 0.85, sig * 0.85


def gen_directional_whoosh(dur=0.24, direction="diagonal"):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.35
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
    return whoosh * 0.88, whoosh * 0.88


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


def gen_glass_clink(dur=0.22):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    chime = (np.sin(2 * np.pi * 3200 * t) * 0.5 + np.sin(2 * np.pi * 4900 * t) * 0.3) * np.exp(-t * 36.0)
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


def gen_dime_clink(dur=0.26):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    ring = (
        np.sin(2 * np.pi * 4650 * t) * 0.45
        + np.sin(2 * np.pi * 6820 * t) * 0.35
        + np.sin(2 * np.pi * 9100 * t) * 0.20
    ) * np.exp(-t * 22.0)
    return ring * 0.65, ring * 0.72


def gen_reverse_cymbal(dur=0.22):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.30
    b, a = scipy.signal.butter(2, [2200 / (sample_rate / 2), 9500 / (sample_rate / 2)], btype="band")
    sig = scipy.signal.lfilter(b, a, noise) * (np.linspace(0.01, 1.0, n) ** 2.4) * 0.38
    return sig * 0.85, sig * 0.90


def gen_shimmer_burst(dur=0.40):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    partials = [2200, 3100, 4200, 5600, 7400]
    shimmer = np.zeros(n)
    for p in partials:
        shimmer += np.sin(2 * np.pi * p * t + np.random.uniform(0, 2 * np.pi)) / np.sqrt(p / 1000.0)
    sig = shimmer * (np.sin(np.pi * (t / dur)) ** 1.4) * np.exp(-t * 4.5) * 0.16
    return sig * 0.85, sig * 1.0


# Cue placement anchored to 12-scene storyboard (60 FPS -> seconds)
# S01 (0.00 - 5.48s)
add_transient(*gen_sub_bass_thud(0.45, 115, 36, 1.0), 0.04, gain=0.95)
for t_tick in [1.32, 2.02, 2.86, 4.92]:
    add_transient(*gen_metallic_tick(0.06, 3900), t_tick, gain=0.58)
add_transient(*gen_directional_whoosh(0.22, "diagonal"), 5.30, gain=0.92)

# S02 (5.48 - 9.90s)
add_transient(*gen_glass_clink(0.22), 5.85, gain=0.75)
add_transient(*gen_paper_thump(0.18, 0.65), 6.85, gain=0.70)
add_transient(*gen_reverse_cymbal(0.20), 9.66, gain=0.80)
add_transient(*gen_sub_bass_thud(0.45, 120, 34, 1.0), 9.88, gain=0.95)

# S03 (9.90 - 16.65s)
for k in range(8):
    add_transient(*gen_metallic_tick(0.04, 4300), 11.10 + k * 0.35, gain=0.32)
add_transient(*gen_metallic_tick(0.06, 2800), 14.05, gain=0.72)  # detent lock at 35
add_transient(*gen_sub_bass_thud(0.38, 125, 40, 0.85), 14.52, gain=0.70)  # "$60,000"
add_transient(*gen_directional_whoosh(0.22, "left_to_right"), 16.48, gain=0.95)

# S04 (16.65 - 25.40s)
add_transient(*gen_paper_thump(0.20, 0.72), 18.80, gain=0.72)
add_transient(*gen_paper_thump(0.20, 0.78), 21.85, gain=0.78)
add_transient(*gen_paper_thump(0.24, 0.90), 23.80, gain=0.88)  # 3rd cash brick "three times"
add_transient(*gen_directional_whoosh(0.24, "dive"), 25.22, gain=0.95)

# S05 (25.40 - 27.60s)
add_transient(*gen_sub_bass_thud(0.45, 110, 32, 1.0), 25.40, gain=0.92)
add_transient(*gen_sub_bass_thud(0.40, 130, 36, 1.0), 26.82, gain=0.85)  # "loses."
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 27.42, gain=0.95)

# S06 (27.60 - 30.45s)
add_transient(*gen_metallic_tick(0.06, 3600), 28.88, gain=0.65)  # "not"
add_transient(*gen_shimmer_burst(0.32), 29.45, gain=0.55)  # exponential bend
add_transient(*gen_directional_whoosh(0.22, "diagonal"), 30.28, gain=0.90)

# S07 (30.45 - 36.90s)
for step_idx, t_step in enumerate([31.20, 32.00, 32.90, 33.80]):
    add_transient(*gen_metallic_tick(0.05, 3200 + step_idx * 450), t_step, gain=0.58)
add_transient(*gen_glass_clink(0.24), 35.10, gain=0.65)  # brass sphere apex settle
add_transient(*gen_shimmer_burst(0.40), 36.74, gain=0.95)  # Epiphany Flash

# S08 (36.90 - 43.00s)
add_transient(*gen_sub_bass_thud(0.48, 120, 34, 1.05), 36.90, gain=0.98)
add_transient(*gen_metallic_tick(0.06, 3500), 38.75, gain=0.62)  # "$745,000"
add_transient(*gen_sub_bass_thud(0.45, 135, 38, 1.0), 41.68, gain=0.90)  # "$1 million"
add_transient(*gen_directional_whoosh(0.25, "z_tumble"), 42.80, gain=0.92)

# S09 (43.00 - 50.15s)
add_transient(*gen_dime_clink(0.26), 45.80, gain=0.72)  # "dime"
add_transient(*gen_glass_clink(0.26), 48.35, gain=0.70)  # "$255,000"
add_transient(*gen_reverse_cymbal(0.20), 49.94, gain=0.80)
add_transient(*gen_sub_bass_thud(0.45, 118, 32, 1.0), 50.14, gain=0.95)

# S10 (50.15 - 52.10s)
add_transient(*gen_metallic_tick(0.07, 4600), 50.56, gain=0.65)  # "cannot"
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 51.94, gain=0.95)

# S11 (52.10 - 54.85s)
add_transient(*gen_metallic_tick(0.06, 4000), 52.50, gain=0.62)  # "today"
add_transient(*gen_directional_whoosh(0.22, "diagonal"), 54.68, gain=0.90)

# S12 (54.85 - 61.50s)
add_transient(*gen_sub_bass_thud(0.42, 108, 35, 0.90), 54.86, gain=0.85)
add_transient(*gen_metallic_tick(0.06, 3700), 55.30, gain=0.58)
add_transient(*gen_sub_bass_thud(0.55, 115, 32, 0.95), 58.15, gain=0.82)  # "TIME TO RUN"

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
