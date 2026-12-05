import os
import sys
import subprocess
import soundfile as sf
import numpy as np
import scipy.signal

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

sample_rate = 44100
total_duration = 71.90  # exactly 71.90s / 4314 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/roth-orchard"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = "/home/phyroosh/.gemini/antigravity/brain/976639b9-9b2d-4485-a4db-439e33387e27/.user_uploaded/uploaded_media_1795450711703.mp3"

# Scene speech cuts: (clip_id, raw_start, raw_end, target_start, target_end)
cuts = [
    # S01: "Two people can invest the exact same $500 a month"
    ("S01", 0.00, 3.38, 0.00, 2.52),
    # S02: "into the exact same index fund,"
    ("S02", 3.38, 5.50, 2.70, 4.90),
    # S03: "yet one walks away with over $100,000 more cash at retirement."
    ("S03", 5.70, 10.30, 5.30, 9.80),
    # S04: "The difference isn't what they bought."
    ("S04_A", 10.84, 12.50, 10.20, 12.04),
    # S04: "It's the account they put it in."
    ("S04_B", 13.00, 14.44, 12.36, 14.12),
    # S05: "Once you claim your company's 401(k) match,"
    ("S05_A", 14.98, 17.16, 14.60, 17.26),
    # S05: "the most powerful tool in personal finance is a Roth IRA."
    ("S05_B", 17.58, 21.08, 17.56, 21.02),
    # S06: "Think of it like an apple orchard."
    ("S06", 21.84, 23.38, 21.40, 23.25),
    # S07: "In a normal account,"
    ("S07_A", 23.64, 24.72, 23.90, 25.04),
    # S07: "you pay taxes on every single apple you pick 30 years from now."
    ("S07_B", 24.98, 28.62, 25.28, 29.26),
    # S08: "With a Roth IRA,"
    ("S08_A", 28.94, 30.14, 29.70, 30.82),
    # S08: "you pay your taxes up front on the seed today."
    ("S08_B", 30.56, 33.24, 31.08, 34.20),
    # S09: "And when that seed grows,"
    ("S09_A", 33.78, 34.72, 34.90, 36.00),
    # S09: "every apple in the orchard is completely tax-free."
    ("S09_B", 35.08, 38.00, 36.70, 39.42),
    # S10: "Here is the math."
    ("S10_A", 38.60, 39.30, 39.80, 40.62),
    # S10: "If you invest $500 a month for 30 years,"
    ("S10_B", 39.98, 42.74, 41.18, 43.96),
    # S10: "you put in $180,000 of your own money."
    ("S10_C", 43.02, 46.22, 44.24, 47.42),
    # S11: "But compounding turns that into over $745,000."
    ("S11", 46.56, 50.82, 47.90, 52.34),
    # S12: "In a standard account,"
    ("S12_A", 51.14, 52.46, 52.80, 54.02),
    # S12: "taxes can easily take over $113,000 of your profit."
    ("S12_B", 52.80, 56.98, 54.28, 58.48),
    # S13: "In a Roth IRA, you keep every single penny."
    ("S13_A", 56.98, 60.38, 58.90, 61.98),
    # S13: "That is $0 in taxes."
    ("S13_B", 60.82, 62.60, 62.40, 64.40),
    # S14: "Pay the tax on the seed today."
    ("S14_A", 63.34, 64.90, 65.10, 66.85),
    # S14: "Keep the entire orchard tomorrow."
    ("S14_B", 65.40, 67.10, 67.66, 69.60),
]

def apply_fades(arr, fade_len=250):  # ~5.6ms smooth raised-cosine fade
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
    
    # Extract and stretch via ffmpeg atempo
    tmp_in = f"/tmp/{cid}_raw.wav"
    tmp_out = f"/tmp/{cid}_stretched.wav"
    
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
        
    clip, sr = sf.read(clip_path)
    if clip.ndim > 1:
        clip = clip[:, 0]
    clip = apply_fades(clip)
    
    tgt_idx = int(tgt_start * sample_rate)
    end_idx = min(total_samples, tgt_idx + len(clip))
    clip_len = end_idx - tgt_idx
    aligned_voice[tgt_idx:end_idx] += clip[:clip_len]
    print(f"Placed {cid:7s}: raw {raw_start:5.2f}-{raw_end:5.2f}s (dur {raw_dur:4.2f}s) -> tgt {tgt_start:5.2f}-{tgt_end:5.2f}s (tempo {tempo:4.2f}) [ends {tgt_start + clip_len/sample_rate:5.2f}s]")

# 1.5s Stereo Hall Reverb tail on final syllable of "tomorrow" (69.40s to 71.40s)
reverb_start = int(69.30 * sample_rate)
reverb_end = int(71.40 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(69.65 * sample_rate)].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)

delays = [
    int(0.035 * sample_rate),
    int(0.065 * sample_rate),
    int(0.105 * sample_rate),
    int(0.155 * sample_rate),
    int(0.220 * sample_rate),
    int(0.310 * sample_rate),
]
decays = [0.75, 0.60, 0.45, 0.32, 0.22, 0.12]
for d, g in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g * 0.45

decay_envelope = np.linspace(1, 0, len(reverb_tail)) ** 1.4
reverb_tail *= decay_envelope
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.55

# Save aligned voice
voice_wav_path = os.path.join(out_dir, "voiceover_aligned.wav")
sf.write(voice_wav_path, aligned_voice, sample_rate)
print(f"Saved aligned voiceover to {voice_wav_path}")

# ==============================================================================
# MUSIC BED GENERATION: 88 BPM Minimalist Downtempo Rhodes Pad in D Minor
# ==============================================================================
# Progression: Dm9 -> Bbmaj7 -> Gm9 -> A7alt (D minor harmonic center)
# Warm, contemplative, intelligent, editorial.

music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)

def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.40 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.15 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.06 * np.sin(2 * np.pi * freq * 4 * t)
    tine = 0.30 * np.sin(2 * np.pi * freq * 7.08 * t) * np.exp(-t * 24.0)
    body = (f1 + f2 + f3 + f4) * np.exp(-t * 0.85)
    sig = (body + tine) * velocity
    # Low-pass filter to smooth upper sheen
    b, a = scipy.signal.butter(2, 2600 / (sample_rate / 2), btype="low")
    sig = scipy.signal.lfilter(b, a, sig)
    return sig

def add_pad_chord(notes, start_time, dur_time, vel=0.45):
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

# Progression chords in D minor (MIDI notes):
# Dm9:    D3(50), F3(53), A3(57), C4(60), E4(64)
# Bbmaj7: Bb2(46), F3(53), A3(57), D4(62), F4(65)
# Gm9:    G2(43), Bb3(58), D4(62), F4(65), A4(69)
# A7alt:  A2(45), E3(52), G3(55), C#4(61), F4(65)
chords = [
    # Chord 1: Dm9
    [(50, -0.4), (53, 0.3), (57, -0.2), (60, 0.4), (64, 0.0)],
    # Chord 2: Bbmaj7
    [(46, -0.5), (53, 0.2), (57, -0.3), (62, 0.3), (65, 0.1)],
    # Chord 3: Gm9
    [(43, -0.4), (58, 0.4), (62, -0.2), (65, 0.2), (69, -0.1)],
    # Chord 4: A7alt
    [(45, -0.3), (52, 0.3), (55, -0.4), (61, 0.2), (65, 0.1)],
]

# 88 BPM -> each measure is 4 * (60/88) = 2.727s. 2 measures per chord = 5.455s
chord_dur = 5.455
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    chord_notes = chords[c_idx % len(chords)]
    add_pad_chord(chord_notes, current_t, chord_dur + 0.6, vel=0.42)
    current_t += chord_dur
    c_idx += 1

# Analog warm sub-bass drone (D2 = 73.4 Hz, Bb1 = 58.3 Hz, G1 = 49.0 Hz, A1 = 55.0 Hz)
bass_freqs = [73.4, 58.3, 49.0, 55.0]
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
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.70
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.70
    bass_t += chord_dur
    b_idx += 1

# Master music fade out over the final 2.0s (69.90s to 71.90s)
master_music_fade = np.ones(total_samples, dtype=np.float32)
fade_start_idx = int(69.90 * sample_rate)
master_music_fade[fade_start_idx:] = np.linspace(1.0, 0.0, total_samples - fade_start_idx) ** 1.8

# Master music fade in over the first 0.8s
fade_in_idx = int(0.8 * sample_rate)
master_music_fade[:fade_in_idx] *= np.linspace(0.0, 1.0, fade_in_idx) ** 1.2

music_left *= master_music_fade
music_right *= master_music_fade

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

def gen_sub_bass_thud(dur=0.45, freq_start=110, freq_end=35, punch=1.0):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = np.geomspace(freq_start, freq_end, n)
    phase = 2 * np.pi * np.cumsum(freqs) / sample_rate
    env = np.exp(-t * 9.5) * (1.0 - np.exp(-t * 220.0))
    sig = np.sin(phase) * env * punch
    click = np.random.randn(int(0.008 * sample_rate)) * np.linspace(0.3, 0.0, int(0.008 * sample_rate))
    out = sig.copy()
    out[:len(click)] += click * 0.4
    return out * 0.85, out * 0.85

def gen_directional_whoosh(dur=0.32, direction="left_to_right"):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.35
    b, a = scipy.signal.butter(2, [350 / (sample_rate / 2), 3400 / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise)
    env = np.sin(np.pi * (t / dur)) ** 2.2
    whoosh = filtered * env
    ramp = np.linspace(0, 1, n)
    if direction == "left_to_right":
        left = whoosh * np.cos(ramp * np.pi / 2)
        right = whoosh * np.sin(ramp * np.pi / 2)
    elif direction == "right_to_left":
        left = whoosh * np.sin(ramp * np.pi / 2)
        right = whoosh * np.cos(ramp * np.pi / 2)
    elif direction == "dive":
        sweep = np.geomspace(1800, 250, n) / (sample_rate / 2)
        b_sw, a_sw = scipy.signal.butter(2, 600 / (sample_rate / 2), btype="low")
        whoosh_low = scipy.signal.lfilter(b_sw, a_sw, whoosh)
        left = whoosh_low * 0.9
        right = whoosh_low * 0.9
    else:  # upward vertical or diagonal
        left = whoosh * 0.85
        right = whoosh * 0.85
    return left, right

def gen_metallic_tick(dur=0.08, base_freq=3800):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tone = (
        np.sin(2 * np.pi * base_freq * t) * 0.5 +
        np.sin(2 * np.pi * (base_freq * 1.62) * t) * 0.3 +
        np.sin(2 * np.pi * (base_freq * 2.41) * t) * 0.2
    )
    env = np.exp(-t * 90.0)
    sig = tone * env * 0.45
    return sig * 0.7, sig * 0.9

def gen_ceramic_clink(dur=0.20):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tone = (
        np.sin(2 * np.pi * 2150 * t) * 0.6 +
        np.sin(2 * np.pi * 4320 * t) * 0.3 +
        np.sin(2 * np.pi * 6800 * t) * 0.1
    )
    env = np.exp(-t * 45.0)
    thud = np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30.0) * 0.4
    sig = (tone * env + thud) * 0.4
    return sig, sig

def gen_blade_slice(dur=0.18):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.4
    b, a = scipy.signal.butter(2, [1800 / (sample_rate / 2), 6500 / (sample_rate / 2)], btype="band")
    swish = scipy.signal.lfilter(b, a, noise)
    env = np.sin(np.pi * (t / dur)) ** 1.8
    ring = np.sin(2 * np.pi * 5200 * t) * np.exp(-t * 35.0) * 0.25
    sig = (swish * env + ring) * 0.4
    return sig * 0.9, sig * 0.7

def gen_guillotine_shear(dur=0.35):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    # Fast steel scrape + heavy metallic thud
    scrape = np.random.randn(n) * 0.4 * np.exp(-t * 22.0)
    b, a = scipy.signal.butter(2, [1200 / (sample_rate / 2), 5500 / (sample_rate / 2)], btype="band")
    scrape = scipy.signal.lfilter(b, a, scrape)
    thud = np.sin(2 * np.pi * 75 * t) * np.exp(-t * 12.0) * 0.7
    ring = np.sin(2 * np.pi * 1450 * t) * np.exp(-t * 25.0) * 0.3
    sig = (scrape * 0.5 + thud + ring) * 0.5
    return sig, sig

def gen_coin_settle(dur=0.40):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    ring = (
        np.sin(2 * np.pi * 4850 * t) * 0.5 +
        np.sin(2 * np.pi * 7200 * t) * 0.3 +
        np.sin(2 * np.pi * 9600 * t) * 0.2
    ) * np.exp(-t * 18.0)
    # micro bounce clicks
    bounce = np.zeros(n)
    for b_idx in [0, int(0.04 * sample_rate), int(0.09 * sample_rate), int(0.15 * sample_rate)]:
        if b_idx < n:
            bounce[b_idx:min(n, b_idx + 100)] += np.linspace(0.4, 0, min(n - b_idx, 100))
    sig = (ring * 0.4 + bounce * 0.2)
    return sig * 0.8, sig * 0.9

def gen_shimmer_burst(dur=0.55):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    partials = [2400, 3150, 4200, 5600, 7200, 9400]
    shimmer = np.zeros(n)
    for p in partials:
        phase = np.random.uniform(0, 2 * np.pi)
        shimmer += np.sin(2 * np.pi * p * t + phase) * (1.0 / np.sqrt(p / 1000.0))
    env = (np.sin(np.pi * (t / dur)) ** 1.5) * np.exp(-t * 4.0)
    sig = shimmer * env * 0.16
    return sig * 0.8, sig * 1.0

def gen_reverse_cymbal(dur=0.28):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n) * 0.35
    b, a = scipy.signal.butter(2, [2200 / (sample_rate / 2), 9500 / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise)
    env = np.linspace(0.01, 1.0, n) ** 2.4
    sig = filtered * env * 0.4
    return sig * 0.8, sig * 0.9

# Place all SFX transients per Storyboard timings:
# S01:
add_transient(*gen_sub_bass_thud(0.50, 115, 36, 1.1), 0.00, gain=1.0)
add_transient(*gen_metallic_tick(0.06, 4200), 0.00, gain=0.8)
add_transient(*gen_metallic_tick(0.06, 3900), 0.20, gain=0.6)
add_transient(*gen_metallic_tick(0.06, 3600), 1.22, gain=0.6)
add_transient(*gen_sub_bass_thud(0.35, 140, 50, 0.9), 1.83, gain=0.65)  # "$500/mo"
add_transient(*gen_directional_whoosh(0.24, "diagonal"), 2.47, gain=0.95)  # S01->S02

# S02:
add_transient(*gen_ceramic_clink(0.22), 2.90, gain=0.75)  # Cups settle
add_transient(*gen_metallic_tick(0.06, 3600), 3.73, gain=0.6)  # "index"
add_transient(*gen_metallic_tick(0.06, 3200), 4.17, gain=0.6)  # "fund"
add_transient(*gen_reverse_cymbal(0.22), 5.07, gain=0.80)  # Pre-iris
add_transient(*gen_sub_bass_thud(0.55, 120, 32, 1.2), 5.30, gain=1.05)  # S03 Void drop

# S03:
add_transient(*gen_sub_bass_thud(0.50, 110, 35, 1.0), 6.96, gain=0.80)  # "+$100,000"
add_transient(*gen_metallic_tick(0.08, 3800), 6.96, gain=0.75)
add_transient(*gen_directional_whoosh(0.24, "left_to_right"), 10.03, gain=1.0)  # S03->S04

# S04:
add_transient(*gen_sub_bass_thud(0.40, 130, 42, 0.9), 10.82, gain=0.65)  # Crimson "isn't"
add_transient(*gen_metallic_tick(0.09, 3200), 12.27, gain=0.75)  # Canister lock
add_transient(*gen_metallic_tick(0.07, 3600), 12.65, gain=0.65)  # "account" box wipe
add_transient(*gen_directional_whoosh(0.24, "left_to_right"), 14.43, gain=1.0)  # S04->S05

# S05:
add_transient(*gen_sub_bass_thud(0.50, 105, 34, 1.0), 14.60, gain=0.95)  # Emerald arrival
add_transient(*gen_metallic_tick(0.08, 4100), 18.00, gain=0.70)  # Caliper slide
add_transient(*gen_sub_bass_thud(0.55, 115, 32, 1.0), 20.20, gain=0.80)  # "ROTH"
add_transient(*gen_shimmer_burst(0.40), 21.32, gain=0.95)  # Epiphany flash S05->S06
add_transient(*gen_sub_bass_thud(0.40, 120, 45, 0.9), 21.35, gain=0.85)

# S06:
add_transient(*gen_ceramic_clink(0.18), 21.63, gain=0.70)  # Apple wood settle
add_transient(*gen_metallic_tick(0.06, 3500), 22.23, gain=0.6)  # "apple"
add_transient(*gen_metallic_tick(0.06, 3200), 22.60, gain=0.6)  # "orchard"
add_transient(*gen_directional_whoosh(0.26, "dive"), 23.70, gain=1.0)  # S06->S07 floor dive

# S07:
add_transient(*gen_sub_bass_thud(0.50, 110, 32, 1.0), 23.90, gain=0.95)  # Void arrival
add_transient(*gen_blade_slice(0.20), 25.70, gain=0.75)  # "taxes" blade slice
add_transient(*gen_sub_bass_thud(0.45, 125, 38, 0.95), 25.70, gain=0.75)
add_transient(*gen_directional_whoosh(0.24, "right_to_left"), 29.53, gain=1.0)  # S07->S08

# S08:
add_transient(*gen_sub_bass_thud(0.40, 130, 40, 0.9), 33.00, gain=0.70)  # "seed"
add_transient(*gen_metallic_tick(0.09, 4500), 33.10, gain=0.75)  # Brass scale clink
add_transient(*gen_directional_whoosh(0.24, "diagonal"), 34.70, gain=0.95)  # S08->S09

# S09:
add_transient(*gen_metallic_tick(0.10, 3200), 35.50, gain=0.65)  # Branch growth hum
for node_i in range(7):
    add_transient(*gen_metallic_tick(0.04, 3800 + node_i * 200), 36.70 + node_i * 0.05, gain=0.45)
add_transient(*gen_sub_bass_thud(0.55, 105, 30, 1.05), 38.80, gain=0.85)  # "tax-free"
add_transient(*gen_shimmer_burst(0.45), 38.80, gain=0.85)
add_transient(*gen_directional_whoosh(0.24, "diagonal"), 39.60, gain=0.95)  # S09->S10

# S10:
add_transient(*gen_metallic_tick(0.07, 3600), 40.27, gain=0.65)  # "math"
for disc_i in range(6):
    add_transient(*gen_metallic_tick(0.05, 2600 + disc_i * 120), 41.87 + disc_i * 0.20, gain=0.55)
add_transient(*gen_sub_bass_thud(0.50, 115, 36, 1.0), 44.75, gain=0.80)  # "$180,000"
add_transient(*gen_directional_whoosh(0.24, "up"), 47.73, gain=1.05)  # S10->S11 vertical tilt

# S11:
add_transient(*gen_sub_bass_thud(0.55, 105, 32, 1.1), 50.00, gain=0.85)  # "+$745,000"
add_transient(*gen_shimmer_burst(0.50), 50.00, gain=0.85)
add_transient(*gen_directional_whoosh(0.26, "dive"), 52.60, gain=1.05)  # S11->S12 floor dive

# S12:
add_transient(*gen_sub_bass_thud(0.50, 110, 30, 1.0), 52.80, gain=0.95)  # Void arrival
add_transient(*gen_guillotine_shear(0.35), 55.94, gain=0.80)  # "-$113,000" shear
add_transient(*gen_sub_bass_thud(0.60, 115, 28, 1.1), 55.94, gain=0.85)
add_transient(*gen_directional_whoosh(0.24, "left_to_right"), 58.73, gain=1.0)  # S12->S13

# S13:
add_transient(*gen_coin_settle(0.35), 59.17, gain=0.80)  # Copper coin settle
add_transient(*gen_sub_bass_thud(0.50, 110, 34, 1.0), 62.82, gain=0.80)  # "$0"
add_transient(*gen_shimmer_burst(0.35), 62.82, gain=0.80)
add_transient(*gen_directional_whoosh(0.28, "diagonal"), 64.87, gain=1.0)  # S13->S14 3D tumble

# S14:
add_transient(*gen_sub_bass_thud(0.50, 100, 30, 1.0), 65.10, gain=0.95)  # Void return
add_transient(*gen_sub_bass_thud(0.65, 95, 28, 1.1), 68.60, gain=0.85)  # "ORCHARD"
add_transient(*gen_shimmer_burst(0.60), 68.60, gain=0.85)

# ==============================================================================
# MASTER STEREO MIX & EXPORT VIA AUDIO_MIXER
# ==============================================================================
music_stem = np.column_stack([music_left, music_right])
sfx_stem = np.column_stack([sfx_left, sfx_right]) * 0.80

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
