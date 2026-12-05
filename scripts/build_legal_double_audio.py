import os
import sys
import subprocess
import soundfile as sf
import numpy as np
import scipy.signal

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

sample_rate = 44100
total_duration = 63.70  # exactly 63.70s / 3822 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/legal-double"
os.makedirs(out_dir, exist_ok=True)
raw_audio_path = os.path.join(out_dir, "voiceover.mp3")

# Scene speech cuts: (scene_id, raw_start, raw_end, target_start, target_end)
# Times based on raw voiceover whisper analysis and storyboard target schedule
cuts = [
    # S01: "What if your company offered you a legal way to double your money the exact second you got paid?"
    ("S01", 0.00, 5.25, 0.00, 5.12),
    # S02: "Most people think investing means picking stocks or waiting a year for a 10% return."
    ("S02", 5.92, 10.70, 5.48, 10.56),
    # S03: "But the very first step in investing is much simpler, and it gives you a guaranteed 100% return on day one."
    ("S03", 11.22, 18.25, 10.94, 17.34),
    # S04: "It is called an employer 401(k) match."
    ("S04", 18.76, 21.44, 17.74, 20.48),
    # S05: "If you earn $60,000 and your company matches 5%, you put in $250 every month."
    ("S05", 21.70, 28.46, 20.90, 27.14),
    # S06: "The moment that money hits your account, your employer drops another $250 right beside it."
    ("S06", 28.46, 34.42, 27.50, 33.04),
    # S07: "You instantly turn $250 into $500."
    ("S07", 34.72, 38.16, 33.40, 36.68),
    # S08: "If you skip this, you are not saving money."
    ("S08", 38.78, 41.44, 37.08, 39.82),
    # S09: "You are leaving $3,000 of cash on your boss's desk every single year."
    ("S09", 41.84, 46.42, 40.18, 44.52),
    # S10: "And when you let that free company match compound in a low-cost index fund,"
    ("S10", 46.92, 50.70, 44.90, 49.18),
    # S11: "that free money alone grows into over $370,000 by retirement."
    ("S11", 51.16, 56.10, 49.46, 53.78),
    # S12: "Before you buy a single stock, capture your full company match."
    ("S12", 56.10, 60.54, 54.22, 58.10),
    # S13: "It is the only place on earth where free money is guaranteed."
    ("S13", 60.72, 64.30, 58.48, 62.12),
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
    print(f"Placed {cid}: raw {raw_start:5.2f}-{raw_end:5.2f}s (dur {raw_dur:4.2f}s) -> tgt {tgt_start:5.2f}-{tgt_end:5.2f}s (tempo {tempo:4.2f}) [ends {tgt_start + clip_len/sample_rate:5.2f}s]")

# 1.5s Stereo Hall Reverb tail on final syllable of "guaranteed" (62.00s to 63.60s)
reverb_start = int(61.80 * sample_rate)
reverb_end = int(63.65 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(62.15 * sample_rate)].copy()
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
# MUSIC BED GENERATION: 84 BPM Minimalist Lo-Fi Rhodes Pad in D Major
# ==============================================================================
# Warm chord progression: Dmaj7 -> Gmaj7 -> Bm9 -> A7sus4
# Sidechain ducking under voiceover (-6 dB during speech)

t_axis = np.linspace(0, total_duration, total_samples, endpoint=False)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)

def generate_rhodes_tone(freq, dur, velocity=0.8):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.42 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.16 * np.sin(2 * np.pi * freq * 3 * t)
    f4 = 0.07 * np.sin(2 * np.pi * freq * 4 * t)
    tine = 0.32 * np.sin(2 * np.pi * freq * 7.12 * t) * np.exp(-t * 26.0)
    body = (f1 + f2 + f3 + f4) * np.exp(-t * 0.80)
    sig = (body + tine) * velocity
    # Gentle low-pass filter to smooth out high frequencies
    b, a = scipy.signal.butter(2, 2800 / (sample_rate / 2), btype="low")
    sig = scipy.signal.lfilter(b, a, sig)
    return sig

def add_pad_chord(notes, start_time, dur_time, vel=0.55):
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

# Progression chords (MIDI notes):
# Dmaj7: D3(50), F#3(54), A3(57), C#4(61), E4(64)
# Gmaj7: G2(43), G3(55), B3(59), D4(62), F#4(66)
# Bm9:   B2(47), F#3(54), A3(57), C#4(61), D4(62)
# Asus4: A2(45), E3(52), A3(57), D4(62), E4(64)
chords = [
    # Chord 1: Dmaj7
    [(50, -0.4), (54, 0.3), (57, -0.2), (61, 0.4), (64, 0.0)],
    # Chord 2: Gmaj7
    [(43, -0.5), (55, 0.2), (59, -0.3), (62, 0.3), (66, 0.1)],
    # Chord 3: Bm9
    [(47, -0.4), (54, 0.4), (57, -0.2), (61, 0.2), (62, -0.1)],
    # Chord 4: Asus4
    [(45, -0.3), (52, 0.3), (57, -0.4), (62, 0.2), (64, 0.1)],
]

# 84 BPM -> each measure is 4 * (60/84) = 2.857s. 2 measures per chord = 5.714s
chord_dur = 5.714
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    chord_notes = chords[c_idx % len(chords)]
    add_pad_chord(chord_notes, current_t, chord_dur + 0.6, vel=0.42)
    current_t += chord_dur
    c_idx += 1

# Analog warm sub-bass drone (D2 = 73.4 Hz, G1 = 49.0 Hz, B1 = 61.7 Hz, A1 = 55.0 Hz)
bass_freqs = [73.4, 49.0, 61.7, 55.0]
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.22 * np.sin(2 * np.pi * freq * t) + 0.07 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.7
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.7
    bass_t += chord_dur
    b_idx += 1

# Master music fade out over the final 2.0s (61.70s to 63.70s)
master_music_fade = np.ones(total_samples, dtype=np.float32)
fade_start_idx = int(61.70 * sample_rate)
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
    # Subtle harmonic saturation
    sig = np.tanh(sig * 1.5) * 0.75
    return sig, sig

def gen_metallic_tick(dur=0.08, freq=2800):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.sin(2 * np.pi * freq * t) * np.exp(-t * 85.0)
    sig += 0.4 * np.sin(2 * np.pi * (freq * 1.62) * t) * np.exp(-t * 110.0)
    sig += 0.25 * np.random.randn(n) * np.exp(-t * 130.0)
    sig *= 0.5
    return sig, sig

def gen_directional_whoosh(dur=0.32, direction="center", low_pass=False):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n)
    env = (np.sin(np.pi * (t / dur)) ** 2)
    cutoff = 900 if low_pass else 3200
    b, a = scipy.signal.butter(3, cutoff / (sample_rate / 2), btype="low")
    filtered = scipy.signal.lfilter(b, a, noise) * env * 0.65
    
    if direction == "left_to_right":
        pan = np.linspace(-0.8, 0.8, n)
    elif direction == "right_to_left":
        pan = np.linspace(0.8, -0.8, n)
    else:
        pan = np.zeros(n)
        
    left_gain = np.cos((pan + 1) * np.pi / 4)
    right_gain = np.sin((pan + 1) * np.pi / 4)
    return filtered * left_gain, filtered * right_gain

def gen_reverse_cymbal(dur=0.38):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n)
    b, a = scipy.signal.butter(2, [1800 / (sample_rate / 2), 12000 / (sample_rate / 2)], btype="band")
    band_noise = scipy.signal.lfilter(b, a, noise)
    # Exponential swell
    env = (t / dur) ** 3.2
    sig = band_noise * env * 0.55
    return sig * 0.85, sig * 1.15

def gen_foley_thud_drop(dur=0.25, freq=160, click_bright=True):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    body = np.sin(2 * np.pi * freq * np.exp(-t * 18.0) * t) * np.exp(-t * 16.0)
    click = np.random.randn(n) * np.exp(-t * 120.0) * (0.4 if click_bright else 0.1)
    sig = (body + click) * 0.7
    return sig, sig

def gen_shimmer_burst(dur=0.45):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    s = np.zeros(n)
    for f in [3520, 4400, 5280, 7040]:
        s += 0.25 * np.sin(2 * np.pi * f * t) * np.exp(-t * 7.5)
    s += 0.18 * np.random.randn(n) * np.exp(-t * 14.0)
    return s * 0.9, s * 1.1

def gen_harmonic_riser_tick(step_idx=0):
    freq = 440.0 * (1.25 ** step_idx)  # rising major third steps
    dur = 0.14
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.sin(2 * np.pi * freq * t) * np.exp(-t * 32.0)
    sig += 0.3 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 45.0)
    sig *= 0.35
    return sig, sig

# --- Placing All SFX according to Storyboard Timestamps & Frames (at 60 FPS) ---
# f0000: Dark Void Arrival Sub-Bass Thud
add_transient(*gen_sub_bass_thud(0.60, 120, 32, 1.2), 0.00, gain=1.1)
# f0095 (1.58s): "legal" metallic tick
add_transient(*gen_metallic_tick(0.08, 2900), 1.58, gain=0.85)
# f0141 (2.35s): "double" metallic tick
add_transient(*gen_metallic_tick(0.08, 3100), 2.35, gain=0.90)
# f0210 (3.50s): "exact" metallic tick
add_transient(*gen_metallic_tick(0.08, 3300), 3.50, gain=0.90)

# f0309 (5.15s): High-mid bar slice whoosh (Transition 01 -> 02)
add_transient(*gen_directional_whoosh(0.28, "left_to_right"), 5.15, gain=0.95)
# f0335 (5.58s): Brass hourglass settle on tabletop
add_transient(*gen_foley_thud_drop(0.22, 180, click_bright=True), 5.58, gain=0.90)
# f0572 (9.53s): "10%" mechanical tick
add_transient(*gen_metallic_tick(0.08, 2600), 9.53, gain=0.85)

# f0641 (10.68s): Sharp L->R horizontal whip pan whoosh (Transition 02 -> 03)
add_transient(*gen_directional_whoosh(0.24, "left_to_right"), 10.68, gain=1.15)
# f0649 (10.82s): Warm low-mid impact as Emerald canvas locks in
add_transient(*gen_sub_bass_thud(0.40, 105, 42, 1.0), 10.82, gain=1.0)
# f0938 (15.63s): Deep sub-thud + crystalline transient click on "100%"
add_transient(*gen_sub_bass_thud(0.50, 115, 38, 1.1), 15.63, gain=1.05)
add_transient(*gen_metallic_tick(0.10, 3400), 15.63, gain=0.95)

# f1042 (17.37s): Reverse cymbal swell pre-iris (Transition 03 -> 04)
add_transient(*gen_reverse_cymbal(0.24), 17.37, gain=0.85)
# f1056 (17.60s): Sub-bass drop on full black
add_transient(*gen_sub_bass_thud(0.55, 110, 32, 1.15), 17.60, gain=1.1)
# f1148 (19.13s): "401(k)" cyan pop sub-thud + click
add_transient(*gen_sub_bass_thud(0.40, 95, 38, 0.9), 19.13, gain=0.95)
add_transient(*gen_metallic_tick(0.08, 3600), 19.13, gain=0.90)

# f1232 (20.53s): Bar slice whoosh (Transition 04 -> 05)
add_transient(*gen_directional_whoosh(0.26, "center"), 20.53, gain=0.95)
# f1512 (25.20s): "$250" Mint Green pop click
add_transient(*gen_metallic_tick(0.08, 3000), 25.20, gain=0.90)
# f1524 (25.40s): Crisp paper-strap on slate tray settle
add_transient(*gen_foley_thud_drop(0.20, 210, click_bright=False), 25.40, gain=0.85)

# f1632 (27.20s): Floor Dive descending low-pass whoosh (Transition 05 -> 06)
add_transient(*gen_directional_whoosh(0.32, "center", low_pass=True), 27.20, gain=1.1)
# f1830 (30.50s): Employer drop descent
add_transient(*gen_directional_whoosh(0.20, "center", low_pass=True), 30.50, gain=0.75)
# f1844 (30.73s): Heavy tactile magnetic-lock clack + sub-bass thud
add_transient(*gen_sub_bass_thud(0.45, 130, 36, 1.15), 30.73, gain=1.1)
add_transient(*gen_foley_thud_drop(0.18, 260, click_bright=True), 30.73, gain=1.0)
# f1877 (31.28s): High-frequency tick on "+$250"
add_transient(*gen_metallic_tick(0.08, 3500), 31.28, gain=0.90)

# f1990 (33.17s): Vertical bottom->top whip pan whoosh (Transition 06 -> 07)
add_transient(*gen_directional_whoosh(0.24, "center"), 33.17, gain=1.1)
# f2136 (35.60s): Crisp double-transient metallic chime + sub-drop on "$500"
add_transient(*gen_sub_bass_thud(0.48, 120, 38, 1.1), 35.60, gain=1.05)
add_transient(*gen_metallic_tick(0.10, 3200), 35.60, gain=0.95)
add_transient(*gen_metallic_tick(0.08, 4800), 35.64, gain=0.80)

# f2202 (36.70s): Reverse cymbal swell pre-iris (Transition 07 -> 08)
add_transient(*gen_reverse_cymbal(0.24), 36.70, gain=0.85)
# f2216 (36.94s): Stark sub-bass drop on pure black
add_transient(*gen_sub_bass_thud(0.55, 110, 32, 1.2), 36.94, gain=1.15)
# f2315 (38.58s): Crimson Red "not" box wipe thud + click
add_transient(*gen_sub_bass_thud(0.40, 100, 36, 1.0), 38.58, gain=1.0)
add_transient(*gen_metallic_tick(0.08, 2700), 38.58, gain=0.95)

# f2391 (39.85s): Bar slice whoosh (Transition 08 -> 09)
add_transient(*gen_directional_whoosh(0.26, "center"), 39.85, gain=0.95)
# f2451 (40.85s): Sub-thud + click on Crimson "$3,000"
add_transient(*gen_sub_bass_thud(0.45, 105, 35, 1.05), 40.85, gain=1.0)
add_transient(*gen_metallic_tick(0.08, 2900), 40.85, gain=0.95)
# f2463 (41.05s): Heavy dry cash-brick slap onto hardwood desk
add_transient(*gen_foley_thud_drop(0.25, 190, click_bright=False), 41.05, gain=1.05)

# f2675 (44.58s): Floor Dive deep downward whoosh (Transition 09 -> 10)
add_transient(*gen_directional_whoosh(0.30, "center", low_pass=True), 44.58, gain=1.1)
# f2819 (46.98s): "compound" Amber Gold pop click
add_transient(*gen_metallic_tick(0.08, 3200), 46.98, gain=0.90)
# f2819-f2875: Five sequential ascending harmonic chimes for compounding pillars
for step in range(5):
    t_step = 46.98 + step * (10.0 / 60.0)
    add_transient(*gen_harmonic_riser_tick(step), t_step, gain=0.75)

# f2954 (49.23s): Epiphany high-frequency shimmer burst (Transition 10 -> 11)
add_transient(*gen_shimmer_burst(0.40), 49.23, gain=1.1)
# f2962 (49.37s): Deep sub-impact as Scene 11 lands
add_transient(*gen_sub_bass_thud(0.55, 125, 34, 1.2), 49.37, gain=1.15)

# f3039 (50.65s): Cascading paper-stack flutters as currency towers drop
for cascade in range(4):
    t_casc = 50.65 + cascade * 0.12
    add_transient(*gen_foley_thud_drop(0.16, 220, click_bright=False), t_casc, gain=0.65)
# f3093 (51.55s): Crisp metallic accent click + deep sub-thud on "$370,000"
add_transient(*gen_sub_bass_thud(0.50, 115, 36, 1.1), 51.55, gain=1.1)
add_transient(*gen_metallic_tick(0.09, 3600), 51.55, gain=0.95)

# f3233 (53.88s): 3D Z-Tumble spatial whoosh (Transition 11 -> 12)
add_transient(*gen_directional_whoosh(0.30, "right_to_left"), 53.88, gain=1.1)
# f3336 (55.60s): Strikethrough wipe pencil brush tick
add_transient(*gen_metallic_tick(0.06, 4200), 55.60, gain=0.70)
# f3364 (56.07s): "capture" grounded thud + sharp click
add_transient(*gen_sub_bass_thud(0.42, 110, 40, 1.05), 56.07, gain=1.0)
add_transient(*gen_metallic_tick(0.08, 3300), 56.07, gain=0.95)

# f3488 (58.13s): Reverse cymbal swell pre-iris (Transition 12 -> 13)
add_transient(*gen_reverse_cymbal(0.24), 58.13, gain=0.85)
# f3502 (58.36s): Solemn sub-bass drop on Scene 13 arrival
add_transient(*gen_sub_bass_thud(0.60, 105, 30, 1.2), 58.36, gain=1.15)
# f3689 (61.48s): "GUARANTEED" warm low tonal swell + delicate glass-harmonic shimmer
add_transient(*gen_sub_bass_thud(0.70, 95, 28, 1.15), 61.48, gain=1.1)
add_transient(*gen_shimmer_burst(0.60), 61.48, gain=0.90)

# ==============================================================================
# MASTER STEREO MIX & EXPORT
# ==============================================================================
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
print(f"Successfully generated smart-balanced master audio: {master_mp3_path}")
print(f"Total duration: {len(master_stereo)/sample_rate:.2f}s ({len(master_stereo)} samples)")
