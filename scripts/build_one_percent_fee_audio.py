import os
import sys
import subprocess
import soundfile as sf
import numpy as np
import scipy.signal

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

sample_rate = 44100
total_duration = 61.50  # exactly 61.50s / 3690 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/one-percent-fee"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = "/home/phyroosh/.gemini/antigravity/brain/51b1e193-45b1-4031-acbc-234131dc0947/.user_uploaded/uploaded_media_1795581943538.mp3"

# Scene speech cuts: (clip_id, raw_start, raw_end, target_start, target_end)
cuts = [
    # S01: "A 1% investment fee doesn't take 1% of your money."
    ("S01", 0.00, 3.46, 0.00, 3.58),
    # S02_A: "Over your career,"
    ("S02_A", 3.88, 4.86, 3.90, 4.84),
    # S02_B: "it quietly takes nearly a quarter of everything you build."
    ("S02_B", 5.02, 8.26, 5.06, 7.90),
    # S03_A: "Inside a 401(k) or a Roth IRA,"
    ("S03_A", 8.80, 11.44, 8.25, 10.62),
    # S03_B: "every fund charges a small yearly fee called an expense ratio."
    ("S03_B", 11.78, 15.36, 10.88, 14.00),
    # S04_A: "On paper,"
    ("S04_A", 15.72, 16.38, 14.30, 14.92),
    # S04_B: "1% sounds like nothing."
    ("S04_B", 16.56, 18.02, 15.14, 16.70),
    # S05: "Here is the trap."
    ("S05", 18.44, 19.56, 17.05, 18.18),
    # S06_A: "That fee isn't taken out once."
    ("S06_A", 20.00, 21.74, 18.90, 20.72),
    # S06_B: "It drains your account every single year."
    ("S06_B", 22.14, 24.66, 21.02, 23.40),
    # S07_A: "And every dollar taken today"
    ("S07_A", 25.00, 26.68, 23.75, 25.44),
    # S07_B: "is a dollar that can never grow for you tomorrow."
    ("S07_B", 26.74, 29.06, 25.66, 28.40),
    # S08_A: "Look at the numbers."
    ("S08_A", 29.48, 30.48, 28.75, 29.74),
    # S08_B: "Put $500 a month from age 25 to 65 into an index fund charging 0.03%,"
    ("S08_B", 30.88, 37.50, 30.06, 35.40),
    # S09: "and you end up with over $1.7 million."
    ("S09", 37.70, 40.38, 35.65, 38.50),
    # S10_A1: "Same money,"
    ("S10_A1", 40.94, 41.78, 39.15, 39.88),
    # S10_A2: "same market,"
    ("S10_A2", 41.94, 42.74, 40.08, 40.82),
    # S10_B: "with a 1% fee?"
    ("S10_B", 42.90, 44.12, 41.04, 42.26),
    # S10_C: "You drop to just over 1.3 million."
    ("S10_C", 44.42, 46.72, 42.54, 45.00),
    # S11: "That tiny 1% fee silently cost you over $418,000."
    ("S11", 47.08, 52.70, 45.35, 49.40),
    # S12_A: "Nearly a quarter of your entire retirement,"
    ("S12_A", 52.78, 55.26, 49.75, 52.22),
    # S12_B: "gone."
    ("S12_B", 55.62, 56.14, 52.54, 53.20),
    # S13_A: "Check your fund's expense ratio today."
    ("S13_A", 56.60, 58.50, 53.55, 55.66),
    # S13_B: "Keep your fees near zero,"
    ("S13_B", 58.84, 60.26, 55.98, 57.65),
    # S14: "and keep your future compounding for you."
    ("S14", 60.42, 62.54, 57.95, 60.45),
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

    tmp_in = f"/tmp/opf_{cid}_raw.wav"
    tmp_out = f"/tmp/opf_{cid}_stretched.wav"

    cmd_extract = [
        "ffmpeg", "-y", "-ss", f"{raw_start:.3f}", "-to", f"{raw_end:.3f}",
        "-i", raw_audio_path, "-ar", str(sample_rate), "-ac", "1", tmp_in
    ]
    subprocess.run(cmd_extract, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

    if abs(tempo - 1.0) > 0.01:
        cmd_tempo = [
            "ffmpeg", "-y", "-i", tmp_in,
            "-filter:a", f"atempo={tempo:.4f}",
            "-ar", str(sample_rate), "-ac", "1", tmp_out
        ]
        subprocess.run(cmd_tempo, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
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
    print(f"Placed {cid:7s}: raw {raw_start:5.2f}-{raw_end:5.2f}s -> tgt {tgt_start:5.2f}-{tgt_end:5.2f}s (tempo {tempo:4.2f})")

# 1.5s Stereo Airy Studio Reverb tail on final syllable of "you." (60.00s -> 61.45s)
reverb_start = int(60.00 * sample_rate)
reverb_end = int(61.45 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(60.45 * sample_rate)].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)

delays = [
    int(0.035 * sample_rate),
    int(0.068 * sample_rate),
    int(0.110 * sample_rate),
    int(0.165 * sample_rate),
    int(0.235 * sample_rate),
    int(0.320 * sample_rate),
]
decays = [0.72, 0.56, 0.42, 0.30, 0.20, 0.12]
for d, g in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g * 0.42

decay_envelope = np.linspace(1, 0, len(reverb_tail)) ** 1.5
reverb_tail *= decay_envelope
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.48

voice_wav_path = os.path.join(out_dir, "voiceover_aligned.wav")
sf.write(voice_wav_path, aligned_voice, sample_rate)
print(f"Saved aligned voiceover to {voice_wav_path}")

# ==============================================================================
# MUSIC BED GENERATION: 88 BPM Minimalist Lo-Fi Ambient Rhodes Pad in D Minor
# ==============================================================================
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
    sig = scipy.signal.lfilter(b, a, sig)
    return sig


def add_pad_chord(notes, start_time, dur_time, vel=0.42):
    for midi_note, pan in notes:
        freq = 440.0 * (2.0 ** ((midi_note - 69) / 12.0))
        tone = generate_rhodes_tone(freq, dur_time, vel)
        tone = apply_fades(tone, fade_len=int(0.08 * sample_rate))

        idx_start = int(start_time * sample_rate)
        idx_end = min(total_samples, idx_start + len(tone))
        actual_len = idx_end - idx_start
        if actual_len <= 0:
            continue

        left_gain = np.cos((pan + 1) * np.pi / 4)
        right_gain = np.sin((pan + 1) * np.pi / 4)

        music_left[idx_start:idx_end] += tone[:actual_len] * left_gain
        music_right[idx_start:idx_end] += tone[:actual_len] * right_gain


# D minor progression: Dm9 -> Bbmaj7 -> Gm9 -> Asus4/A7
chords = [
    [(50, -0.4), (53, 0.3), (57, -0.2), (60, 0.4), (64, 0.0)],
    [(46, -0.5), (53, 0.2), (57, -0.3), (62, 0.3), (65, 0.1)],
    [(43, -0.4), (58, 0.4), (62, -0.2), (65, 0.2), (69, -0.1)],
    [(45, -0.3), (52, 0.3), (55, -0.4), (61, 0.2), (65, 0.1)],
]

# 88 BPM -> 2 measures = 5.4545s
chord_dur = 5.4545
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    chord_notes = chords[c_idx % len(chords)]
    add_pad_chord(chord_notes, current_t, chord_dur + 0.6, vel=0.42)
    current_t += chord_dur
    c_idx += 1

# Warm sub-bass drone (D2, Bb1, G1, A1)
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

# Subtle lo-fi hi-hat pulse during Scene 08 numbers climb (28.75s - 35.40s)
hat_step = 60.0 / 88.0 / 2.0  # 8th-note pulse
hat_t = 28.75
while hat_t < 35.30:
    n_h = int(0.035 * sample_rate)
    t_h = np.linspace(0, 0.035, n_h, endpoint=False)
    noise_h = np.random.randn(n_h) * np.exp(-t_h * 160.0) * 0.08
    b_h, a_h = scipy.signal.butter(2, 6500 / (sample_rate / 2), btype="high")
    hat = scipy.signal.lfilter(b_h, a_h, noise_h)
    idx_h = int(hat_t * sample_rate)
    end_h = min(total_samples, idx_h + n_h)
    if end_h > idx_h:
        music_left[idx_h:end_h] += hat[:end_h - idx_h] * 0.7
        music_right[idx_h:end_h] += hat[:end_h - idx_h] * 0.9
    hat_t += hat_step

# Dramatic musical contour:
# 1. Vacuum before S04->S05 whip pan (16.70s - 17.05s)
music_env = np.ones(total_samples, dtype=np.float32)
vac_s, vac_e = int(16.72 * sample_rate), int(17.05 * sample_rate)
music_env[vac_s:vac_e] = np.linspace(1.0, 0.05, vac_e - vac_s)
music_env[vac_e:vac_e + int(0.15 * sample_rate)] = np.linspace(0.05, 1.0, int(0.15 * sample_rate))

# 2. Drop nearly silent under "$418,000." and "gone." (48.80s - 53.30s)
drop_s, drop_e = int(48.80 * sample_rate), int(49.20 * sample_rate)
rec_s, rec_e = int(53.35 * sample_rate), int(53.85 * sample_rate)
music_env[drop_s:drop_e] = np.linspace(1.0, 0.12, drop_e - drop_s)
music_env[drop_e:rec_s] = 0.12
music_env[rec_s:rec_e] = np.linspace(0.12, 1.0, rec_e - rec_s)

# 3. Fade in over first 0.5s, fade out cleanly over final 1.05s (60.45s -> 61.50s)
fin_idx = int(0.50 * sample_rate)
music_env[:fin_idx] *= np.linspace(0.15, 1.0, fin_idx)
fout_idx = int(60.45 * sample_rate)
music_env[fout_idx:] *= np.linspace(1.0, 0.0, total_samples - fout_idx) ** 1.8

music_left *= music_env
music_right *= music_env

# ==============================================================================
# BESPOKE SOUND DESIGN TRANSIENTS & FOLEY (Per Storyboard Cue Sheet)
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
    click = np.random.randn(click_len) * np.linspace(0.25, 0.0, click_len)
    out = sig.copy()
    out[:click_len] += click * 0.35
    return out * 0.85, out * 0.85


def gen_directional_whoosh(dur=0.26, direction="diagonal"):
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
    env = np.sin(np.pi * (t / dur)) ** 2.0
    whoosh = filtered * env
    ramp = np.linspace(0, 1, n)
    if direction == "left_to_right":
        return whoosh * np.cos(ramp * np.pi / 2), whoosh * np.sin(ramp * np.pi / 2)
    elif direction == "right_to_left":
        return whoosh * np.sin(ramp * np.pi / 2), whoosh * np.cos(ramp * np.pi / 2)
    elif direction == "z_tumble":
        return whoosh * 0.95, whoosh * 0.78
    return whoosh * 0.88, whoosh * 0.88


def gen_metallic_tick(dur=0.07, base_freq=3800):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tone = (
        np.sin(2 * np.pi * base_freq * t) * 0.5 +
        np.sin(2 * np.pi * (base_freq * 1.62) * t) * 0.3 +
        np.sin(2 * np.pi * (base_freq * 2.41) * t) * 0.2
    )
    env = np.exp(-t * 95.0)
    sig = tone * env * 0.42
    return sig * 0.75, sig * 0.90


def gen_wood_slide(dur=0.22):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    knock = np.sin(2 * np.pi * 240 * t) * np.exp(-t * 42.0) * 0.55
    scrape = np.random.randn(n) * 0.25 * np.exp(-t * 25.0)
    b, a = scipy.signal.butter(2, [450 / (sample_rate / 2), 2200 / (sample_rate / 2)], btype="band")
    scrape = scipy.signal.lfilter(b, a, scrape)
    sig = knock + scrape
    return sig * 0.85, sig * 0.95


def gen_paper_rustle(dur=0.24):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.30
    b, a = scipy.signal.butter(2, [2000 / (sample_rate / 2), 8000 / (sample_rate / 2)], btype="band")
    crisp = scipy.signal.lfilter(b, a, noise)
    env = (np.sin(np.pi * (t / dur)) ** 1.5) * np.exp(-t * 8.0)
    sig = crisp * env
    return sig * 0.85, sig * 0.90


def gen_brass_settle(dur=0.30):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    thud = np.sin(2 * np.pi * 135 * t) * np.exp(-t * 22.0) * 0.65
    ring = (np.sin(2 * np.pi * 2900 * t) * 0.4 + np.sin(2 * np.pi * 4350 * t) * 0.25) * np.exp(-t * 26.0)
    sig = (thud + ring * 0.35) * 0.75
    return sig, sig


def gen_glass_settle(dur=0.24):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    chime = (np.sin(2 * np.pi * 3400 * t) * 0.5 + np.sin(2 * np.pi * 5100 * t) * 0.3) * np.exp(-t * 36.0)
    tap = np.sin(2 * np.pi * 280 * t) * np.exp(-t * 45.0) * 0.45
    sig = (chime * 0.45 + tap) * 0.7
    return sig, sig


def gen_reverse_cymbal(dur=0.26):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.32
    b, a = scipy.signal.butter(2, [2200 / (sample_rate / 2), 9500 / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise)
    env = np.linspace(0.01, 1.0, n) ** 2.4
    sig = filtered * env * 0.38
    return sig * 0.85, sig * 0.90


def gen_shimmer_burst(dur=0.45):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    partials = [2200, 3100, 4200, 5600, 7400]
    shimmer = np.zeros(n)
    for p in partials:
        phase = np.random.uniform(0, 2 * np.pi)
        shimmer += np.sin(2 * np.pi * p * t + phase) * (1.0 / np.sqrt(p / 1000.0))
    env = (np.sin(np.pi * (t / dur)) ** 1.4) * np.exp(-t * 4.5)
    sig = shimmer * env * 0.16
    return sig * 0.85, sig * 1.0


# Place all SFX transients per Storyboard timings (frames / 60.0):
# S01:
add_transient(*gen_sub_bass_thud(0.45, 115, 36, 1.0), 5 / 60.0, gain=0.95)
for f_tick in [35, 69, 117, 132]:
    add_transient(*gen_metallic_tick(0.06, 3900), f_tick / 60.0, gain=0.60)
add_transient(*gen_sub_bass_thud(0.38, 130, 42, 0.9), 94 / 60.0, gain=0.70)  # Crimson "doesn't"
add_transient(*gen_directional_whoosh(0.24, "diagonal"), 217 / 60.0, gain=0.95)  # S01->S02

# S02:
add_transient(*gen_wood_slide(0.20), 240 / 60.0, gain=0.65)  # Walnut settle
for f_tick in [260, 310, 336, 356, 416, 443]:
    add_transient(*gen_metallic_tick(0.05, 3600), f_tick / 60.0, gain=0.55)
add_transient(*gen_wood_slide(0.24), 382 / 60.0, gain=0.80)  # Quarter-wedge split
add_transient(*gen_reverse_cymbal(0.22), 473 / 60.0, gain=0.85)  # Pre-iris
add_transient(*gen_sub_bass_thud(0.50, 120, 32, 1.1), 487 / 60.0, gain=1.00)  # Iris black drop

# S03:
add_transient(*gen_sub_bass_thud(0.42, 105, 34, 0.9), 495 / 60.0, gain=0.85)
for f_tick in [521, 566, 580, 599, 669, 686]:
    add_transient(*gen_metallic_tick(0.05, 3800), f_tick / 60.0, gain=0.55)
add_transient(*gen_sub_bass_thud(0.36, 135, 48, 0.8), 794 / 60.0, gain=0.65)  # Cyan "expense"
add_transient(*gen_metallic_tick(0.08, 4600), 794 / 60.0, gain=0.70)
add_transient(*gen_directional_whoosh(0.24, "diagonal"), 841 / 60.0, gain=0.95)  # S03->S04

# S04:
add_transient(*gen_paper_rustle(0.26), 858 / 60.0, gain=0.75)  # Cotton paper settle
add_transient(*gen_metallic_tick(0.05, 4200), 867 / 60.0, gain=0.60)  # Pen-nib click
add_transient(*gen_metallic_tick(0.05, 3500), 906 / 60.0, gain=0.55)
add_transient(*gen_directional_whoosh(0.22, "left_to_right"), 1009 / 60.0, gain=1.00)  # Whip pan R

# S05:
add_transient(*gen_sub_bass_thud(0.50, 115, 32, 1.15), 1056 / 60.0, gain=0.95)  # "trap."
add_transient(*gen_directional_whoosh(0.26, "dive"), 1121 / 60.0, gain=1.00)  # Floor dive

# S06:
for f_tick in [1161, 1181, 1215]:
    add_transient(*gen_metallic_tick(0.05, 3600), f_tick / 60.0, gain=0.55)
add_transient(*gen_sub_bass_thud(0.42, 125, 38, 0.95), 1268 / 60.0, gain=0.75)  # "drains"
for f_ratchet in [1268, 1331, 1350, 1373]:
    add_transient(*gen_metallic_tick(0.06, 2900), f_ratchet / 60.0, gain=0.65)  # Gauge ticks
add_transient(*gen_directional_whoosh(0.24, "diagonal"), 1407 / 60.0, gain=0.95)  # S06->S07

# S07:
add_transient(*gen_wood_slide(0.20), 1430 / 60.0, gain=0.65)  # Ceramic pot settle
for f_tick in [1452, 1476, 1497]:
    add_transient(*gen_metallic_tick(0.05, 3600), f_tick / 60.0, gain=0.55)
add_transient(*gen_glass_settle(0.20), 1596 / 60.0, gain=0.65)  # Copper seed clink
add_transient(*gen_sub_bass_thud(0.40, 120, 38, 0.9), 1596 / 60.0, gain=0.70)  # Crimson "never"
add_transient(*gen_reverse_cymbal(0.22), 1704 / 60.0, gain=0.85)  # Pre-iris
add_transient(*gen_sub_bass_thud(0.50, 115, 30, 1.1), 1718 / 60.0, gain=1.00)  # Iris black drop

# S08:
add_transient(*gen_sub_bass_thud(0.42, 110, 34, 0.9), 1725 / 60.0, gain=0.85)
for f_tick in [1738, 1752, 1808, 1856, 1996, 2010]:
    add_transient(*gen_metallic_tick(0.05, 3800), f_tick / 60.0, gain=0.55)
for idx_sw in range(6):
    add_transient(*gen_metallic_tick(0.04, 2800 + idx_sw * 240), (1886 + idx_sw * 7) / 60.0, gain=0.45)  # 25->65 sweep
add_transient(*gen_sub_bass_thud(0.35, 130, 46, 0.85), 2028 / 60.0, gain=0.65)  # Cyan "0.03%"
add_transient(*gen_metallic_tick(0.08, 4800), 2028 / 60.0, gain=0.70)
add_transient(*gen_directional_whoosh(0.22, "diagonal"), 2125 / 60.0, gain=0.95)  # S08->S09

# S09:
add_transient(*gen_brass_settle(0.32), 2196 / 60.0, gain=0.75)  # Brass 1kg weight settle
add_transient(*gen_sub_bass_thud(0.45, 120, 38, 0.95), 2196 / 60.0, gain=0.75)  # Mint "$1.7"
add_transient(*gen_shimmer_burst(0.35), 2196 / 60.0, gain=0.65)
add_transient(*gen_directional_whoosh(0.22, "right_to_left"), 2336 / 60.0, gain=1.00)  # Whip pan L

# S10:
add_transient(*gen_sub_bass_thud(0.45, 110, 34, 0.95), 2349 / 60.0, gain=0.85)
for f_tick in [2369, 2403, 2420, 2477, 2508]:
    add_transient(*gen_metallic_tick(0.05, 3600), f_tick / 60.0, gain=0.55)
add_transient(*gen_sub_bass_thud(0.48, 120, 34, 1.0), 2561 / 60.0, gain=0.80)  # "drop"
add_transient(*gen_sub_bass_thud(0.50, 115, 32, 1.0), 2615 / 60.0, gain=0.80)  # Crimson "1.3"
add_transient(*gen_directional_whoosh(0.26, "dive"), 2707 / 60.0, gain=1.00)  # Floor dive

# S11:
add_transient(*gen_brass_settle(0.36), 2728 / 60.0, gain=0.85)  # Heavy metal floor thud
for f_tick in [2727, 2747, 2776, 2814]:
    add_transient(*gen_metallic_tick(0.05, 3400), f_tick / 60.0, gain=0.55)
add_transient(*gen_sub_bass_thud(0.55, 110, 28, 1.15), 2853 / 60.0, gain=0.90)  # "$418,000."
add_transient(*gen_metallic_tick(0.07, 2400), 2853 / 60.0, gain=0.70)  # Brass weight roll stop
add_transient(*gen_reverse_cymbal(0.22), 2964 / 60.0, gain=0.85)  # Pre-iris
add_transient(*gen_sub_bass_thud(0.50, 110, 28, 1.1), 2978 / 60.0, gain=1.00)  # Iris black drop

# S12:
for f_tick in [3011, 3059, 3087]:
    add_transient(*gen_metallic_tick(0.05, 3200), f_tick / 60.0, gain=0.50)
add_transient(*gen_sub_bass_thud(0.60, 100, 28, 1.2), 3150 / 60.0, gain=0.95)  # Hollow boom on "gone."
add_transient(*gen_shimmer_burst(0.45), 3198 / 60.0, gain=0.95)  # Epiphany Flash bloom
add_transient(*gen_sub_bass_thud(0.42, 115, 38, 0.9), 3213 / 60.0, gain=0.85)  # Clean entry hit S13

# S13:
add_transient(*gen_glass_settle(0.24), 3218 / 60.0, gain=0.75)  # Loupe glass settle
for f_tick in [3262, 3287, 3310, 3357, 3384]:
    add_transient(*gen_metallic_tick(0.05, 3800), f_tick / 60.0, gain=0.55)
add_transient(*gen_sub_bass_thud(0.40, 130, 42, 0.85), 3405 / 60.0, gain=0.70)  # Mint "near zero"
add_transient(*gen_shimmer_burst(0.32), 3405 / 60.0, gain=0.65)
add_transient(*gen_directional_whoosh(0.26, "z_tumble"), 3460 / 60.0, gain=1.00)  # 3D Z-Tumble

# S14:
add_transient(*gen_sub_bass_thud(0.50, 100, 30, 0.95), 3477 / 60.0, gain=0.85)  # Void arrival
add_transient(*gen_shimmer_burst(0.55), 3542 / 60.0, gain=0.80)  # "COMPOUNDING" chime
add_transient(*gen_sub_bass_thud(0.55, 95, 30, 0.9), 3542 / 60.0, gain=0.70)

# ==============================================================================
# MASTER STEREO MIX & EXPORT VIA AUDIO_MIXER
# ==============================================================================
music_stem = np.column_stack([music_left, music_right])
sfx_stem = np.column_stack([sfx_left, sfx_right]) * 0.85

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
print(f"Successfully generated smart-balanced master audio: {master_mp3_path}")
print(f"Total duration: {len(master_stereo)/sample_rate:.2f}s ({len(master_stereo)} samples)")
