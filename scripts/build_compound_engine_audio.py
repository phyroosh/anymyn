import os
import sys
import soundfile as sf
import numpy as np
import scipy.signal
import subprocess

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

sample_rate = 44100
total_duration = 57.50  # exactly 57.50s / 3450 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/compound-engine"
os.makedirs(out_dir, exist_ok=True)

raw_audio_path = "/home/phyroosh/.gemini/antigravity/brain/90087bea-4c58-43fe-b9ef-717c042a33da/.user_uploaded/uploaded_media_1794915633594.mp3"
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

# Define speech cuts from raw audio to target timeline start:
# Storyboard Timestamps:
# S01: 0.00s - 1.98s ("The safest place you keep your money")
# S02: 2.18s - 4.80s ("might be the exact reason you never build wealth.")
# S03: 5.20s - 7.24s ("Once your emergency buffer is full,")
# S04: 7.50s - 10.64s ("leaving extra cash in a normal bank account feels safe.")
# S05: 11.00s - 13.00s ("But with prices rising every year,")
# S06: 13.24s - 16.96s ("your money sits like an ice block, silently melting in the sun.")
# S07a: 17.40s - 18.42s ("So what do you do?")
# S07b: 18.68s - 20.44s ("Try to pick the next hot stock?")
# S08: 20.80s - 23.72s ("Nine out of 10 people who trade individual stocks")
# S09: 23.94s - 26.86s ("lose money to fees, bad guesses, and panic.")
# S10a: 27.30s - 28.96s ("The proven secret is simpler:")
# S10b: 29.24s - 32.40s ("buy the entire economy through a low-cost index fund.")
# S11a: 32.80s - 34.60s ("Instead of betting on one horse,")
# S11b: 34.86s - 37.96s ("you own a tiny slice of the top 500 companies.")
# S12: 38.40s - 42.10s ("Automate $500 into a low-cost index fund every month.")
# S13a: 42.50s - 45.18s ("In 10 years, while cash quietly decays,")
# S13b: 45.42s - 48.30s ("your compound engine builds over $100,000.")
# S14: 48.70s - 50.34s ("Keep your cash for emergencies,")
# S15: 50.56s - 52.30s ("but let your wealth work for you.")
# S16a: 52.70s - 53.76s ("Turn on the engine")
# S16b: 53.98s - 56.10s ("and let compounding do the heavy lifting.")

# Raw audio timestamps:
# S01: 0.00 - 1.70s
# S02: 1.70 - 4.74s
# S03: 5.28 - 7.00s
# S04: 7.44 - 10.12s
# S05: 10.66 - 12.52s
# S06: 12.90 - 16.16s
# S07a: 16.76 - 17.50s ("So what do you do?")
# S07b: 17.98 - 19.18s ("Try to pick the next hot stock?")
# S08: 19.84 - 22.42s ("Nine out of 10 people who trade individual stocks")
# S09: 22.42 - 25.36s ("lose money to fees, bad guesses, and panic.")
# S10a: 25.36 - 27.44s ("The proven secret is simpler.")
# S10b: 27.94 - 31.08s ("Buy the entire economy through a low-cost index fund.")
# S11a: 31.50 - 32.94s ("Instead of betting on one horse,")
# S11b: 33.38 - 36.16s ("you own a tiny slice of the top 500 companies.")
# S12: 36.84 - 40.56s ("Automate $500 into a low-cost index fund every month.")
# S13a: 41.04 - 43.50s ("In 10 years, while cash quietly decays,")
# S13b: 44.02 - 47.00s ("your compound engine builds over $100,000.")
# S14: 47.62 - 49.26s ("Keep your cash for emergencies,")
# S15: 49.74 - 51.36s ("but let your wealth work for you.")
# S16a: 51.36 - 52.64s ("Turn on the engine")
# S16b: 52.64 - 54.80s ("and let compounding do the heavy lifting.")

cuts = [
    ("S01", 0.00, 1.70, 0.00),
    ("S02", 1.70, 4.74, 2.18),
    ("S03", 5.28, 7.00, 5.20),
    ("S04", 7.44, 10.12, 7.50),
    ("S05", 10.66, 12.52, 11.00),
    ("S06", 12.90, 16.16, 13.24),
    ("S07a", 16.76, 17.50, 17.40),
    ("S07b", 17.98, 19.18, 18.68),
    ("S08", 19.84, 22.42, 20.80),
    ("S09", 22.42, 25.36, 23.94),
    ("S10a", 25.36, 27.44, 27.30),
    ("S10b", 27.94, 31.08, 29.24),
    ("S11a", 31.50, 32.94, 32.80),
    ("S11b", 33.38, 36.16, 34.86),
    ("S12", 36.84, 40.56, 38.40),
    ("S13a", 41.04, 43.50, 42.50),
    ("S13b", 44.02, 47.00, 45.42),
    ("S14", 47.62, 49.26, 48.70),
    ("S15", 49.74, 51.36, 50.56),
    ("S16a", 51.36, 52.64, 52.70),
    ("S16b", 52.64, 54.80, 53.98)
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

# Add a warm studio plate reverb tail to the final word 'lifting.'
reverb_start = int(55.60 * sample_rate)
reverb_end = int(57.40 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(56.15 * sample_rate)].copy()
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)
delays = [int(0.040 * sample_rate), int(0.065 * sample_rate), int(0.095 * sample_rate), int(0.135 * sample_rate), int(0.180 * sample_rate)]
decays = [0.70, 0.58, 0.46, 0.35, 0.25]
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
# MUSIC BED GENERATION: 88 BPM Minimalist Rhodes Piano Pad in D Minor
# ==============================================================================
# Chords in D minor: Dm9, Bbmaj7, Gm9, Asus4/A7
# With dynamic sidechain ducking under voiceover (-6 dB during speech)

t_axis = np.linspace(0, total_duration, total_samples, endpoint=False)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)

def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    # Fundamental + warm bell harmonics
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.45 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.18 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.08 * np.sin(2 * np.pi * freq * 4 * t)
    # Bell tines transient
    tine = 0.35 * np.sin(2 * np.pi * freq * 7.12 * t) * np.exp(-t * 28.0)
    
    body = (f1 + f2 + f3 + f4) * np.exp(-t * 0.85)
    env = np.minimum(t / 0.015, 1.0)
    sig = (body + tine) * env * velocity
    return sig

def mtof(midi_note):
    return 440.0 * (2.0 ** ((midi_note - 69.0) / 12.0))

# 88 BPM: beat = 60/88 = 0.6818s, 4 beats = 2.727s per bar
beat = 60.0 / 88.0
bar = beat * 4.0

# Chord progression:
# Bar 1-2: Dm9 [D3, F3, A3, C4, E4] (MIDI 50, 53, 57, 60, 64)
# Bar 3-4: Bbmaj7 [Bb2, F3, A3, D4] (MIDI 46, 53, 57, 62)
# Bar 5-6: Gm9 [G2, D3, F3, Bb3, A4] (MIDI 43, 50, 53, 58, 69)
# Bar 7-8: Asus4 -> A7 [A2, E3, A3, D4 -> C#4] (MIDI 45, 52, 57, 62 -> 61)

chord_progression = [
    # (start_bar, duration_bars, notes)
    (0, 2, [50, 57, 60, 64]),
    (2, 2, [46, 53, 57, 62]),
    (4, 2, [43, 50, 58, 62]),
    (6, 2, [45, 52, 57, 61]),
    (8, 2, [50, 57, 60, 64]),
    (10, 2, [46, 53, 57, 62]),
    (12, 2, [43, 50, 58, 62]),
    (14, 2, [45, 52, 57, 61]),
    (16, 2, [50, 57, 60, 64]),
    (18, 2, [46, 53, 57, 62]),
    (20, 2, [45, 52, 57, 61]),
    (22, 2, [50, 57, 62, 64])  # Resolving pure root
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
        # stereo pan spread
        pan = 0.5 + 0.3 * np.sin(i * 1.5)
        music_left[start_idx:end_idx] += tone[:actual_len] * (1.0 - pan * 0.5)
        music_right[start_idx:end_idx] += tone[:actual_len] * (0.5 + pan * 0.5)

# Add subtle warm analog synth pad drone beneath
pad_drone = np.sin(2 * np.pi * mtof(38) * t_axis) * 0.08 + np.sin(2 * np.pi * mtof(50) * t_axis) * 0.05
# Gentle lowpass filter on pad
b_lp, a_lp = scipy.signal.butter(2, 600.0 / (sample_rate / 2.0), btype='low')
pad_drone = scipy.signal.filtfilt(b_lp, a_lp, pad_drone)
music_left += pad_drone * 0.7
music_right += pad_drone * 0.7

# Fade out music smoothly over the final 2.0 seconds
fade_start = int(55.50 * sample_rate)
fade_len = total_samples - fade_start
music_fade = np.linspace(1, 0, fade_len) ** 2.0
music_left[fade_start:] *= music_fade
music_right[fade_start:] *= music_fade

# Sidechain ducking and vocal pocket EQ handled by audio_mixer during master mixdown

music_stereo = np.column_stack([music_left, music_right])
music_wav_path = os.path.join(out_dir, "ambient_music.wav")
sf.write(music_wav_path, music_stereo, sample_rate)
print(f"Saved ambient music bed to {music_wav_path}")

# ==============================================================================
# SFX GENERATION: 18+ Bespoke Foley & Narrative Audio Transients
# ==============================================================================

def save_sfx(name, audio_mono_or_stereo):
    if audio_mono_or_stereo.ndim == 1:
        # Convert to stereo
        stereo = np.column_stack([audio_mono_or_stereo, audio_mono_or_stereo])
    else:
        stereo = audio_mono_or_stereo
    # Peak normalize to -1 dB
    peak = np.max(np.abs(stereo))
    if peak > 0:
        stereo = stereo * (0.90 / peak)
    path = os.path.join(out_dir, f"{name}.wav")
    sf.write(path, stereo, sample_rate)
    return stereo

# 1. Sub-Bass Impact (45 Hz punch + 35 Hz decay)
def gen_sub_impact(dur=0.85):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = 60.0 * np.exp(-t * 8.0) + 38.0
    sig = np.sin(2 * np.pi * freq * t) * np.exp(-t * 4.5)
    # transient click
    click = np.random.normal(0, 0.2, n) * np.exp(-t * 120.0)
    return sig + click

# 2. Safe Dial Tumbler Click
def gen_safe_dial_click(dur=0.22):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    t1 = np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 90.0)
    t2 = np.sin(2 * np.pi * 5400 * t) * np.exp(-t * 130.0)
    noise = np.random.normal(0, 0.4, n) * np.exp(-t * 160.0)
    return t1 + t2 + noise

# 3. Cast Iron Padlock Drop Thud + Severed Shackle Clink
def gen_padlock_thud(dur=0.90):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    thud = np.sin(2 * np.pi * 75 * np.exp(-t * 12.0) * t) * np.exp(-t * 7.0)
    shackle = (0.5 * np.sin(2 * np.pi * 1850 * t) + 0.3 * np.sin(2 * np.pi * 2920 * t)) * np.exp(-t * 18.0)
    slide = np.random.normal(0, 0.15, n) * np.exp(-np.abs(t - 0.08) * 40.0)
    return thud + shackle + slide

# 4. Reverse Cymbal Swell
def gen_reverse_swell(dur=0.60):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.normal(0, 0.5, n)
    # High-pass filter
    b_hp, a_hp = scipy.signal.butter(2, 2200.0 / (sample_rate / 2.0), btype='high')
    noise = scipy.signal.filtfilt(b_hp, a_hp, noise)
    envelope = (t / dur) ** 3.5
    return noise * envelope

# 5. Apothecary Glass Clink & Banknote Rustle
def gen_glass_clink(dur=0.55):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    glass = (np.sin(2 * np.pi * 4200 * t) + 0.4 * np.sin(2 * np.pi * 8400 * t)) * np.exp(-t * 14.0)
    rustle = np.random.normal(0, 0.25, n) * np.exp(-t * 30.0)
    return glass + rustle

# 6. Brass Teller Latch Click
def gen_brass_latch(dur=0.30):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    c1 = np.sin(2 * np.pi * 1450 * t) * np.exp(-t * 60.0)
    c2 = np.sin(2 * np.pi * 3100 * t) * np.exp(-t * 90.0)
    thud = np.sin(2 * np.pi * 110 * t) * np.exp(-t * 35.0)
    return c1 + c2 + thud

# 7. Balance Scale Creak + Iron 5kg Weight Clank
def gen_scale_clank(dur=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    creak = np.sin(2 * np.pi * 420 * (1 + 0.1 * np.sin(2 * np.pi * 25 * t)) * t) * np.exp(-t * 8.0)
    clank = np.sin(2 * np.pi * 920 * t) * np.exp(-t * 16.0) + np.sin(2 * np.pi * 1650 * t) * np.exp(-t * 22.0)
    thud = np.sin(2 * np.pi * 65 * t) * np.exp(-t * 12.0)
    return 0.4 * creak + clank + thud

# 8. Ice Crack & Water Sizzle/Drip
def gen_ice_crack(dur=0.65):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    crack = np.random.normal(0, 0.5, n) * np.exp(-t * 180.0)
    ping = np.sin(2 * np.pi * 3800 * t) * np.exp(-t * 35.0)
    drip = np.sin(2 * np.pi * (1200 + 400 * t) * t) * np.exp(-np.abs(t - 0.12) * 50.0)
    return crack + 0.6 * ping + 0.4 * drip

# 9. Acrylic Die Tap & Amber Voltage Hum Click
def gen_die_tap(dur=0.45):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tap = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 70.0)
    hum = np.sin(2 * np.pi * 120 * t) * np.exp(-t * 15.0) * (1.0 + 0.3 * np.sin(2 * np.pi * 60 * t))
    return tap + 0.5 * hum

# 10. Ceramic Porcelain Cup Fracture Crunch
def gen_porcelain_fracture(dur=0.80):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    crunch = np.random.normal(0, 0.6, n) * np.exp(-t * 45.0)
    shards = (np.sin(2 * np.pi * 2800 * t) + np.sin(2 * np.pi * 4600 * t) + np.sin(2 * np.pi * 7100 * t)) * np.exp(-t * 28.0)
    thud = np.sin(2 * np.pi * 95 * t) * np.exp(-t * 15.0)
    return crunch + 0.5 * shards + thud

# 11. Brokerage Receipt Tear & Wax Stamp Thud
def gen_receipt_stamp(dur=0.85):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tear = np.random.normal(0, 0.3, n) * np.exp(-t * 60.0)
    stamp = np.sin(2 * np.pi * 55 * t) * np.exp(-np.abs(t - 0.15) * 16.0)
    brass = np.sin(2 * np.pi * 1600 * t) * np.exp(-np.abs(t - 0.15) * 45.0)
    return tear + stamp + 0.4 * brass

# 12. Directional Stereo Whip Whoosh (L->R or R->L or Diagonal)
def gen_whip_whoosh(dur=0.35, pan_dir=1.0):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.normal(0, 0.4, n)
    b_bp, a_bp = scipy.signal.butter(2, [350.0 / (sample_rate / 2.0), 4500.0 / (sample_rate / 2.0)], btype='band')
    noise = scipy.signal.filtfilt(b_bp, a_bp, noise)
    env = np.sin(np.pi * (t / dur)) ** 2.0
    mono = noise * env
    # panning
    pan = np.linspace(0.1 if pan_dir > 0 else 0.9, 0.9 if pan_dir > 0 else 0.1, n)
    left = mono * (1.0 - pan)
    right = mono * pan
    return np.column_stack([left, right])

# 13. Emerald Architectural Prism Chord Chime
def gen_prism_chime(dur=1.40):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [587.33, 739.99, 880.00, 1174.66, 1760.00]  # D maj9 sparkle
    chime = np.zeros(n)
    for i, f in enumerate(freqs):
        chime += (1.0 / (i + 1)) * np.sin(2 * np.pi * f * t) * np.exp(-t * (3.0 + i * 1.2))
    thud = np.sin(2 * np.pi * 50 * t) * np.exp(-t * 6.0)
    return chime + 0.6 * thud

# 14. Ebony Chess Piece Set-Down
def gen_wood_chess(dur=0.45):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    wood = np.sin(2 * np.pi * 340 * t) * np.exp(-t * 35.0)
    tap = np.random.normal(0, 0.25, n) * np.exp(-t * 110.0)
    return wood + tap

# 15. Pneumatic Hex Tile Piston Click
def gen_piston_click(dur=0.35):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    piston = np.sin(2 * np.pi * 880 * t) * np.exp(-t * 50.0)
    air = np.random.normal(0, 0.2, n) * np.exp(-t * 25.0)
    return piston + air

# 16. Swiss Mechanical Metronome Tick (88 BPM locked transient)
def gen_metronome_tick(dur=0.12):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    tick = np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 140.0) + np.sin(2 * np.pi * 4200 * t) * np.exp(-t * 210.0)
    wood = np.sin(2 * np.pi * 520 * t) * np.exp(-t * 80.0)
    return tick + 0.5 * wood

# 17. Gold Bullion Cascading Clink (10-bar rapid cascade)
def gen_gold_cascade(dur=1.35):
    n = int(dur * sample_rate)
    sig = np.zeros(n)
    delays = np.linspace(0, 1.0, 10)
    base_freqs = np.linspace(1200, 3200, 10)
    for d, f in zip(delays, base_freqs):
        idx = int(d * sample_rate)
        sub_len = min(n - idx, int(0.35 * sample_rate))
        t = np.linspace(0, sub_len / sample_rate, sub_len, endpoint=False)
        clink = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * (f * 1.62) * t)) * np.exp(-t * 25.0)
        sig[idx:idx+sub_len] += clink * 0.35
    thud = np.sin(2 * np.pi * 42 * np.linspace(0, dur, n, endpoint=False)) * np.exp(-np.linspace(0, dur, n, endpoint=False) * 4.0)
    return sig + 0.5 * thud

# 18. Emergency Break-Glass Cabinet Latch Click
def gen_emergency_latch(dur=0.40):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    metal = np.sin(2 * np.pi * 1750 * t) * np.exp(-t * 55.0)
    spring = np.sin(2 * np.pi * 820 * t) * np.exp(-t * 30.0)
    return metal + spring

# 19. Planetary Clockwork Gear Mesh Hum & Click
def gen_clockwork_gears(dur=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    teeth = np.sin(2 * np.pi * 640 * (1.0 + 0.2 * np.sin(2 * np.pi * 45 * t)) * t) * np.exp(-t * 12.0)
    clicks = np.zeros(n)
    for c_t in [0.05, 0.18, 0.32, 0.48]:
        idx = int(c_t * sample_rate)
        if idx < n:
            sub = min(n - idx, 1000)
            clicks[idx:idx+sub] += np.random.normal(0, 0.3, sub) * np.exp(-np.linspace(0, 10, sub))
    return teeth + clicks

# 20. Optical Shimmer Burst (Scene 15 -> 16 Epiphany Flash)
def gen_shimmer_burst(dur=0.85):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [2400, 3600, 4800, 7200, 9600]
    shimmer = np.zeros(n)
    for f in freqs:
        shimmer += np.sin(2 * np.pi * f * t) * np.exp(-t * 6.5)
    env = np.sin(np.pi * (t / dur)) ** 1.5
    return shimmer * env

# 21. Heavy Aviation Toggle Switch Clunk & Cyan Ignition Hum
def gen_aviation_toggle(dur=1.20):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    clunk = np.sin(2 * np.pi * 85 * np.exp(-t * 15.0) * t) * np.exp(-t * 9.0)
    lever_metal = np.sin(2 * np.pi * 1450 * t) * np.exp(-t * 40.0)
    cyan_hum = np.sin(2 * np.pi * 120 * t) * (1 - np.exp(-t * 20.0)) * np.exp(-t * 2.2)
    return clunk + 0.6 * lever_metal + 0.8 * cyan_hum

# Save all individual SFX
save_sfx("sfx_sub_impact", gen_sub_impact())
save_sfx("sfx_safe_dial_click", gen_safe_dial_click())
save_sfx("sfx_padlock_thud", gen_padlock_thud())
save_sfx("sfx_reverse_swell", gen_reverse_swell())
save_sfx("sfx_glass_clink", gen_glass_clink())
save_sfx("sfx_brass_latch", gen_brass_latch())
save_sfx("sfx_scale_clank", gen_scale_clank())
save_sfx("sfx_ice_crack", gen_ice_crack())
save_sfx("sfx_die_tap", gen_die_tap())
save_sfx("sfx_porcelain_fracture", gen_porcelain_fracture())
save_sfx("sfx_receipt_stamp", gen_receipt_stamp())
save_sfx("sfx_whip_lr", gen_whip_whoosh(pan_dir=1.0))
save_sfx("sfx_whip_rl", gen_whip_whoosh(pan_dir=-1.0))
save_sfx("sfx_prism_chime", gen_prism_chime())
save_sfx("sfx_wood_chess", gen_wood_chess())
save_sfx("sfx_piston_click", gen_piston_click())
save_sfx("sfx_metronome_tick", gen_metronome_tick())
save_sfx("sfx_gold_cascade", gen_gold_cascade())
save_sfx("sfx_emergency_latch", gen_emergency_latch())
save_sfx("sfx_clockwork_gears", gen_clockwork_gears())
save_sfx("sfx_shimmer_burst", gen_shimmer_burst())
save_sfx("sfx_aviation_toggle", gen_aviation_toggle())

print("Generated and saved all 22 SFX files.")

# ==============================================================================
# MASTER AUDIO MIXDOWN
# ==============================================================================
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)

def mix_sfx(name, target_time, gain=0.65):
    path = os.path.join(out_dir, f"{name}.wav")
    data, _ = sf.read(path)
    start_idx = int(target_time * sample_rate)
    if start_idx >= total_samples:
        return
    end_idx = min(total_samples, start_idx + len(data))
    l = end_idx - start_idx
    if data.ndim == 1:
        sfx_left[start_idx:end_idx] += data[:l] * gain
        sfx_right[start_idx:end_idx] += data[:l] * gain
    else:
        sfx_left[start_idx:end_idx] += data[:l, 0] * gain
        sfx_right[start_idx:end_idx] += data[:l, 1] * gain

# SFX Events matching storyboard:
# S01:
mix_sfx("sfx_sub_impact", 0.00, gain=0.7)
mix_sfx("sfx_safe_dial_click", 0.10, gain=0.55)
mix_sfx("sfx_safe_dial_click", 1.50, gain=0.55)
mix_sfx("sfx_whip_lr", 1.96, gain=0.6)

# S02:
mix_sfx("sfx_padlock_thud", 2.22, gain=0.75)
mix_sfx("sfx_reverse_swell", 4.35, gain=0.6)
mix_sfx("sfx_sub_impact", 4.90, gain=0.65)

# S03:
mix_sfx("sfx_glass_clink", 5.65, gain=0.6)
mix_sfx("sfx_whip_lr", 7.20, gain=0.55)

# S04:
mix_sfx("sfx_brass_latch", 8.26, gain=0.6)
mix_sfx("sfx_whip_lr", 10.70, gain=0.65)

# S05:
mix_sfx("sfx_scale_clank", 11.85, gain=0.7)
mix_sfx("sfx_whip_lr", 13.00, gain=0.55)

# S06:
mix_sfx("sfx_ice_crack", 14.70, gain=0.65)
mix_sfx("sfx_reverse_swell", 16.50, gain=0.6)
mix_sfx("sfx_sub_impact", 17.05, gain=0.65)

# S07:
mix_sfx("sfx_die_tap", 17.35, gain=0.6)
mix_sfx("sfx_whip_lr", 20.50, gain=0.65)

# S08:
mix_sfx("sfx_porcelain_fracture", 20.76, gain=0.8)
mix_sfx("sfx_whip_lr", 23.70, gain=0.65)

# S09:
mix_sfx("sfx_receipt_stamp", 23.90, gain=0.7)
mix_sfx("sfx_receipt_stamp", 26.35, gain=0.75)
mix_sfx("sfx_whip_rl", 26.95, gain=0.75)

# S10:
mix_sfx("sfx_prism_chime", 27.10, gain=0.8)
mix_sfx("sfx_whip_lr", 32.45, gain=0.6)

# S11:
mix_sfx("sfx_wood_chess", 32.85, gain=0.65)
mix_sfx("sfx_piston_click", 35.75, gain=0.65)
mix_sfx("sfx_reverse_swell", 37.50, gain=0.6)
mix_sfx("sfx_sub_impact", 38.05, gain=0.65)

# S12: Metronome ticks at 88 BPM (every 0.6818s)
for t_m in [38.50, 39.18, 39.86, 40.55, 41.23, 41.91]:
    mix_sfx("sfx_metronome_tick", t_m, gain=0.5)
mix_sfx("sfx_whip_lr", 42.15, gain=0.65)

# S13:
mix_sfx("sfx_gold_cascade", 45.45, gain=0.8)
mix_sfx("sfx_sub_impact", 47.22, gain=0.7)
mix_sfx("sfx_whip_lr", 48.35, gain=0.65)

# S14:
mix_sfx("sfx_emergency_latch", 48.66, gain=0.65)
mix_sfx("sfx_whip_lr", 50.35, gain=0.65)

# S15:
mix_sfx("sfx_clockwork_gears", 50.60, gain=0.65)
mix_sfx("sfx_shimmer_burst", 52.35, gain=0.75)

# S16:
mix_sfx("sfx_aviation_toggle", 52.66, gain=0.85)
mix_sfx("sfx_sub_impact", 54.30, gain=0.8)

# Smart Stem Mixing & Mastering via audio_mixer engine
music_stem = np.column_stack([music_left, music_right])
sfx_stem = np.column_stack([sfx_left, sfx_right])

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
print(f"Exported master audio MP3: {master_mp3_path}")
