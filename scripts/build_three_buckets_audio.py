import soundfile as sf
import numpy as np
import subprocess
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import smart_mix_stems, print_telemetry_report

sample_rate = 44100
total_duration = 59.50 # seconds
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/three-buckets"
os.makedirs(out_dir, exist_ok=True)

raw_audio_path = "/home/phyroosh/.gemini/antigravity/brain/2956ca5a-caa9-4f1b-bce4-e5b02924b5a0/.user_uploaded/uploaded_media_1794895504400.mp3"
raw_data, sr = sf.read(raw_audio_path)
if raw_data.ndim > 1:
    raw_data = raw_data[:, 0]
if sr != sample_rate:
    # resample if needed
    import scipy.signal
    raw_data = scipy.signal.resample(raw_data, int(len(raw_data) * sample_rate / sr))

print(f"Loaded raw audio: {len(raw_data)} samples ({len(raw_data)/sample_rate:.2f}s)")

# Helper function to apply smooth fade-in and fade-out to prevent clicks
def apply_fades(arr, fade_len=220): # ~5ms
    if len(arr) < fade_len * 2:
        return arr
    fade_in = np.linspace(0, 1, fade_len)
    fade_out = np.linspace(1, 0, fade_len)
    res = arr.copy()
    res[:fade_len] *= fade_in
    res[-fade_len:] *= fade_out
    return res

# Sentence cut definitions from raw audio (start_s, end_s) -> target_start_s
# S01: 0.00 to 4.25s -> target 0.00s
# S02: 4.80 to 9.15s -> target 5.25s
# S03: 9.60 to 15.00s -> target 10.60s
# S04: 15.48 to 18.25s -> target 16.45s
# S05: 18.85 to 24.35s -> target 20.25s
# S06 Part A: 24.26 to 26.25s -> target 26.25s
# S06 Part B: 26.50 to 28.15s -> target 27.86s
# S06 Part C: 28.55 to 30.45s -> target 29.50s
# S07: 30.80 to 34.75s -> target 31.90s
# S08: 35.20 to 40.85s -> target 36.65s
# S09: 41.15 to 43.45s -> target 42.65s
# S10: 43.95 to 50.15s -> target 45.75s
# S11: 50.10 to 54.85s -> target 52.15s
# S12: 55.10 to 56.55s -> target 56.55s

cuts = [
    (1, 0.00, 4.25, 0.00),
    (2, 4.80, 9.15, 5.25),
    (3, 9.60, 15.00, 10.60),
    (4, 15.48, 18.25, 16.45),
    (5, 18.85, 24.35, 20.25),
    (6.1, 24.26, 26.25, 26.25),
    (6.2, 26.50, 28.15, 27.86),
    (6.3, 28.55, 30.45, 29.50),
    (7, 30.80, 34.75, 31.90),
    (8, 35.20, 40.85, 36.65),
    (9, 41.15, 43.45, 42.65),
    (10, 43.95, 50.15, 45.75),
    (11, 50.10, 54.85, 52.15),
    (12, 55.10, 56.55, 56.55)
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
    print(f"Placed chunk {cid}: raw {raw_start:.2f}-{raw_end:.2f}s -> target {tgt_start:.2f}s ({tgt_start + len(clip)/sample_rate:.2f}s)")

# Add a subtle stereo reverb tail to the final word 'budgeting.'
reverb_start = int(57.70 * sample_rate)
reverb_end = int(59.40 * sample_rate)
tail_signal = aligned_voice[reverb_start:int(58.05 * sample_rate)].copy()
# simple decaying feedback delay network for tail
reverb_tail = np.zeros(reverb_end - reverb_start, dtype=np.float32)
delays = [int(0.035 * sample_rate), int(0.052 * sample_rate), int(0.078 * sample_rate), int(0.115 * sample_rate)]
decays = [0.65, 0.55, 0.45, 0.35]
for d, g in zip(delays, decays):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * g * 0.4
# smooth decay to zero at 59.4s
decay_envelope = np.linspace(1, 0, len(reverb_tail)) ** 1.5
reverb_tail *= decay_envelope
aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.4

# Save aligned voice
voice_wav_path = os.path.join(out_dir, "voiceover_aligned.wav")
sf.write(voice_wav_path, aligned_voice, sample_rate)
print(f"Saved: {voice_wav_path}")

# ==========================================
# 2. SYNTHESIZE AMBIENT MUSIC BED
# ==========================================
# 88 BPM, D minor key
# D3=146.83, F3=174.61, A3=220.00, C4=261.63, E4=329.63
music = np.zeros(total_samples, dtype=np.float32)
t_arr = np.arange(total_samples) / sample_rate
beat_len = 60 / 88 # 0.6818s

# Warm D minor chord progression across scenes
for i in range(total_samples):
    t = t_arr[i]
    
    # Chord structure:
    # 0 - 20s (Scenes 1-4): Tension / Exhaustion / Deception (D min -> Bb maj / D min)
    # 20 - 45s (Scenes 5-9): Pivot & Architecture (D min9 -> G min7 -> F maj7 -> D min)
    # 45 - 52s (Scene 10): Warning / Diagnostic (Suspenseful A sus4 / D min)
    # 52 - 59.5s (Scenes 11-12): Resolution (D min9 -> D sus2, soft fade out)
    
    if t < 20.0:
        # D min
        f_root = 146.83 # D3
        f_third = 174.61 # F3
        f_fifth = 220.00 # A3
        f_octave = 293.66 # D4
        chords = (np.sin(2 * np.pi * f_root * t) * 0.12 +
                  np.sin(2 * np.pi * f_third * t) * 0.10 +
                  np.sin(2 * np.pi * f_fifth * t) * 0.08 +
                  np.sin(2 * np.pi * f_octave * t + np.sin(t * 0.4)) * 0.05)
        # Deep sub drone
        sub = np.sin(2 * np.pi * (f_root / 2) * t) * 0.16
        # Subtle lo-fi vinyl flutter
        flutter = (1.0 + 0.03 * np.sin(2 * np.pi * 0.8 * t))
        music[i] = (chords + sub) * flutter
        
    elif t < 45.0:
        # Pivot into Emerald & 50/30/20: warm lo-fi Rhodes chords with gentle pulse
        f_root = 146.83 # D3
        f_third = 174.61 # F3
        f_fifth = 220.00 # A3
        f_seventh = 261.63 # C4
        f_ninth = 329.63 # E4
        
        # Rhodes tone has warm bell harmonic
        bell = (np.sin(2 * np.pi * f_root * t) * 0.10 +
                np.sin(2 * np.pi * f_third * t) * 0.08 +
                np.sin(2 * np.pi * f_fifth * t) * 0.07 +
                np.sin(2 * np.pi * f_seventh * t) * 0.05 +
                np.sin(2 * np.pi * f_ninth * t) * 0.04 +
                np.sin(2 * np.pi * f_root * 3 * t) * 0.02 * np.exp(-(t % beat_len) * 6))
        sub = np.sin(2 * np.pi * (f_root / 2) * t) * 0.14
        
        # Soft downtempo kick / heartbeat on beat
        bt = t % beat_len
        pulse = np.sin(2 * np.pi * 55 * bt) * np.exp(-bt * 14) * 0.12
        music[i] = bell + sub + pulse
        
    elif t < 52.0:
        # Warning Scene: beat drops out, tense sustained harmonic drone
        f_root = 146.83
        f_fourth = 220.00
        f_fifth = 246.94 # B3 tension
        tone = (np.sin(2 * np.pi * f_root * t) * 0.12 +
                np.sin(2 * np.pi * f_fourth * t) * 0.09 +
                np.sin(2 * np.pi * f_fifth * t) * 0.08 +
                np.sin(2 * np.pi * (f_root / 2) * t) * 0.16)
        music[i] = tone
        
    else:
        # Final Resolution: Warm rich D minor 9 pad swelling into tail
        f_root = 146.83
        f_third = 174.61
        f_fifth = 220.00
        f_ninth = 329.63
        f_high = 440.00
        
        # Swell slightly during tail hold (58.0 - 59.5s)
        tail_boost = 1.3 if t >= 57.8 else 1.0
        tone = (np.sin(2 * np.pi * f_root * t) * 0.14 +
                np.sin(2 * np.pi * f_third * t) * 0.10 +
                np.sin(2 * np.pi * f_fifth * t) * 0.09 +
                np.sin(2 * np.pi * f_ninth * t) * 0.06 +
                np.sin(2 * np.pi * f_high * t + np.sin(t * 0.5)) * 0.04 +
                np.sin(2 * np.pi * (f_root / 2) * t) * 0.18) * tail_boost
        music[i] = tone

# Apply master music envelope: fade in at start, fade out at very end
music_env = np.ones(total_samples, dtype=np.float32)
# 1.5s fade in
music_env[:int(1.5 * sample_rate)] = np.linspace(0, 1, int(1.5 * sample_rate))
# fade out from 58.5s to 59.5s
fade_out_start = int(58.5 * sample_rate)
music_env[fade_out_start:] = np.linspace(1, 0, total_samples - fade_out_start)

# Voice ducking: wherever voiceover energy is present, duck music by -5dB (multiplier 0.56)
voice_env = np.abs(aligned_voice)
# smooth voice envelope with 0.1s moving window
win = int(0.1 * sample_rate)
voice_smooth = np.convolve(voice_env, np.ones(win)/win, mode='same')
duck_factor = 1.0 - np.clip(voice_smooth * 3.5, 0, 0.48)
music *= music_env * duck_factor * 0.70

music_wav_path = os.path.join(out_dir, "music_bed.wav")
sf.write(music_wav_path, music, sample_rate)
print(f"Saved: {music_wav_path}")

# ==========================================
# 3. SYNTHESIZE DEDICATED SFX TRANSIENTS
# ==========================================
def write_sfx(name, arr):
    p = os.path.join(out_dir, name)
    sf.write(p, arr, sample_rate)
    print(f"Generated SFX: {name} ({len(arr)/sample_rate:.3f}s)")

# 1. Whoosh diagonal (0.28s)
n = int(0.28 * sample_rate)
t = np.arange(n) / sample_rate
noise = np.random.uniform(-1, 1, n)
env = np.sin(np.pi * t / t[-1]) ** 2
# sweeping resonant filter effect
f_sweep = 300 + 2500 * np.sin(np.pi * t / t[-1])
whoosh_diag = noise * env * np.sin(2 * np.pi * f_sweep * t) * 0.6
write_sfx("whoosh_diagonal.wav", whoosh_diag.astype(np.float32))

# 2. Whoosh whip (0.20s snappy stereo whip)
n = int(0.20 * sample_rate)
t = np.arange(n) / sample_rate
noise = np.random.uniform(-1, 1, n)
env = np.sin(np.pi * t / t[-1]) ** 3
whoosh_whip = noise * env * 0.8
write_sfx("whoosh_whip.wav", whoosh_whip.astype(np.float32))

# 3. Whoosh spatial (0.35s deep 3D tumble)
n = int(0.35 * sample_rate)
t = np.arange(n) / sample_rate
sub_sweep = np.sin(2 * np.pi * (160 - 100 * t / t[-1]) * t)
env = np.sin(np.pi * t / t[-1]) ** 1.8
whoosh_spatial = (np.random.uniform(-0.5, 0.5, n) * env + sub_sweep * env * 0.7) * 0.7
write_sfx("whoosh_spatial.wav", whoosh_spatial.astype(np.float32))

# 4. Floor dive whoosh (0.25s downward pitch drop)
n = int(0.25 * sample_rate)
t = np.arange(n) / sample_rate
pitch_drop = np.sin(2 * np.pi * (350 * np.exp(-t * 8)) * t)
env = np.sin(np.pi * t / t[-1]) ** 1.5
whoosh_down = (pitch_drop * 0.6 + np.random.uniform(-0.3, 0.3, n)) * env * 0.7
write_sfx("whoosh_down.wav", whoosh_down.astype(np.float32))

# 5. Sub impact (0.55s 45 Hz dark void entry thud)
n = int(0.55 * sample_rate)
t = np.arange(n) / sample_rate
sub_thud = np.sin(2 * np.pi * (45 * np.exp(-t * 2)) * t) * np.exp(-t * 7)
sub_click = np.sin(2 * np.pi * 950 * t) * np.exp(-t * 80) * 0.4
sub_impact = (sub_thud * 0.85 + sub_click)
write_sfx("sub_impact.wav", sub_impact.astype(np.float32))

# 6. Accent pop thud (0.18s low-frequency accent box pop)
n = int(0.18 * sample_rate)
t = np.arange(n) / sample_rate
pop = np.sin(2 * np.pi * (110 * np.exp(-t * 18)) * t) * np.exp(-t * 22)
write_sfx("accent_pop.wav", pop.astype(np.float32))

# 7. Iris drop (0.35s sub-bass blackout drop)
n = int(0.35 * sample_rate)
t = np.arange(n) / sample_rate
iris = np.sin(2 * np.pi * (70 * np.exp(-t * 5)) * t) * np.exp(-t * 8) * 0.8
write_sfx("iris_drop.wav", iris.astype(np.float32))

# 8. Text click (0.04s crisp metallic tick)
n = int(0.04 * sample_rate)
t = np.arange(n) / sample_rate
t_click = (np.sin(2 * np.pi * 3200 * t) * 0.6 + np.sin(2 * np.pi * 4800 * t) * 0.4) * np.exp(-t * 140)
write_sfx("text_click.wav", t_click.astype(np.float32))

# 9. Mechanical tally click (0.08s dual-ratchet click)
n = int(0.08 * sample_rate)
t = np.arange(n) / sample_rate
tally = np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 110) * 0.7
if int(0.025 * sample_rate) < n:
    tally[int(0.025 * sample_rate):] += np.sin(2 * np.pi * 3100 * t[:n - int(0.025 * sample_rate)]) * np.exp(-t[:n - int(0.025 * sample_rate)] * 130) * 0.6
write_sfx("tally_click.wav", tally.astype(np.float32))

# 10. Padlock lock click (0.24s solid heavy brass shackle lock)
n = int(0.24 * sample_rate)
t = np.arange(n) / sample_rate
shackle_transient = (np.sin(2 * np.pi * 1800 * t) * 0.5 + np.sin(2 * np.pi * 2600 * t) * 0.4) * np.exp(-t * 70)
shackle_body = np.sin(2 * np.pi * 280 * t) * np.exp(-t * 16) * 0.6
padlock = (shackle_transient + shackle_body) * 0.8
write_sfx("padlock_lock.wav", padlock.astype(np.float32))

# 11. Graphite snap (0.06s crisp mechanical pencil lead snap)
n = int(0.06 * sample_rate)
t = np.arange(n) / sample_rate
graphite = (np.sin(2 * np.pi * 4200 * t) * 0.7 + np.random.uniform(-0.3, 0.3, n)) * np.exp(-t * 120) * 0.7
write_sfx("graphite_snap.wav", graphite.astype(np.float32))

# 12. Glass stress crack (0.20s sharp fracture snap)
n = int(0.20 * sample_rate)
t = np.arange(n) / sample_rate
glass = (np.sin(2 * np.pi * 5200 * t) * 0.5 + np.sin(2 * np.pi * 3800 * t) * 0.4) * np.exp(-t * 60) * 0.8
write_sfx("glass_crack.wav", glass.astype(np.float32))

# 13. Plate slide (0.35s ceramic stoneware slide scrape)
n = int(0.35 * sample_rate)
t = np.arange(n) / sample_rate
plate = (np.random.uniform(-0.4, 0.4, n) * np.sin(np.pi * t / t[-1]) * 0.6)
write_sfx("plate_slide.wav", plate.astype(np.float32))

# 14. Steel cylinder thud (0.35s heavy brushed steel canister settle)
n = int(0.35 * sample_rate)
t = np.arange(n) / sample_rate
cyl = (np.sin(2 * np.pi * 115 * t) * 0.7 + np.sin(2 * np.pi * 450 * t) * 0.3) * np.exp(-t * 18) * 0.8
write_sfx("cylinder_thud.wav", cyl.astype(np.float32))

# 15. Gauge clockwork tick (0.05s precision dial tick)
n = int(0.05 * sample_rate)
t = np.arange(n) / sample_rate
gauge = np.sin(2 * np.pi * 2800 * t) * np.exp(-t * 150) * 0.6
write_sfx("gauge_tick.wav", gauge.astype(np.float32))

# 16. Warning cockpit chime (0.50s dual-tone chime: 880 & 1174 Hz)
n = int(0.50 * sample_rate)
t = np.arange(n) / sample_rate
chime = (np.sin(2 * np.pi * 880 * t) * 0.5 + np.sin(2 * np.pi * 1174 * t) * 0.4) * np.exp(-t * 7) * 0.6
write_sfx("warning_chime.wav", chime.astype(np.float32))

# 17. Reverse cymbal swell (0.22s)
n = int(0.22 * sample_rate)
t = np.arange(n) / sample_rate
rev = np.random.uniform(-0.5, 0.5, n) * ((t / t[-1]) ** 2.2) * 0.7
write_sfx("reverse_cymbal.wav", rev.astype(np.float32))

# 18. Epiphany shimmer (0.40s high-frequency bloom)
n = int(0.40 * sample_rate)
t = np.arange(n) / sample_rate
shimmer = (np.sin(2 * np.pi * 1400 * t) * 0.3 + np.sin(2 * np.pi * 2100 * t) * 0.25 + np.sin(2 * np.pi * 2800 * t) * 0.2) * np.sin(np.pi * t / t[-1]) * 0.6
write_sfx("epiphany_shimmer.wav", shimmer.astype(np.float32))

# ==========================================
# 4. ASSEMBLE SYNCHRONIZED MASTER MIX
# ==========================================
sfx_stem = np.zeros(total_samples, dtype=np.float32)

# Function to overlay SFX at specific timestamp
def overlay_sfx(name, t_sec, gain=0.6):
    sfx_data, _ = sf.read(os.path.join(out_dir, name))
    idx = int(t_sec * sample_rate)
    end = min(total_samples, idx + len(sfx_data))
    sfx_stem[idx:end] += sfx_data[:end - idx] * gain

# Overlay SFX matching the storyboard timeline:
overlay_sfx("sub_impact.wav", 0.00, 0.7)
overlay_sfx("tally_click.wav", 3.60, 0.5) # rupee highlight
overlay_sfx("whoosh_diagonal.wav", 4.78, 0.6) # S01 -> S02
overlay_sfx("graphite_snap.wav", 5.17, 0.6) # pencil drop
overlay_sfx("accent_pop.wav", 9.65, 0.7) # quit highlight
overlay_sfx("reverse_cymbal.wav", 10.02, 0.5)
overlay_sfx("iris_drop.wav", 10.23, 0.7) # S02 -> S03 iris
overlay_sfx("glass_crack.wav", 15.30, 0.8) # lies crack
overlay_sfx("whoosh_diagonal.wav", 15.98, 0.6) # S03 -> S04
overlay_sfx("plate_slide.wav", 17.16, 0.5) # plate slide
overlay_sfx("accent_pop.wav", 18.16, 0.7) # steals pop
overlay_sfx("whoosh_whip.wav", 19.67, 0.8) # S04 -> S05 whip pan
overlay_sfx("cylinder_thud.wav", 23.70, 0.6) # cylinder 1
overlay_sfx("cylinder_thud.wav", 24.08, 0.6) # cylinder 2
overlay_sfx("cylinder_thud.wav", 24.50, 0.7) # cylinder 3
overlay_sfx("whoosh_down.wav", 25.82, 0.7) # S05 -> S06 floor dive
overlay_sfx("text_click.wav", 26.22, 0.5) # 50%
overlay_sfx("text_click.wav", 27.83, 0.5) # 30%
overlay_sfx("text_click.wav", 29.60, 0.5) # 20%
overlay_sfx("reverse_cymbal.wav", 31.32, 0.5)
overlay_sfx("iris_drop.wav", 31.50, 0.7) # S06 -> S07 iris
overlay_sfx("accent_pop.wav", 33.95, 0.7) # 30,000 green box
overlay_sfx("whoosh_diagonal.wav", 36.22, 0.6) # S07 -> S08
overlay_sfx("accent_pop.wav", 39.80, 0.7) # guilt-free
overlay_sfx("whoosh_whip.wav", 42.32, 0.8) # S08 -> S09 whip tilt
overlay_sfx("padlock_lock.wav", 43.55, 0.85) # padlock lock click
overlay_sfx("epiphany_shimmer.wav", 45.33, 0.7) # S09 -> S10 epiphany flash
overlay_sfx("gauge_tick.wav", 47.92, 0.6)
overlay_sfx("warning_chime.wav", 48.68, 0.75) # 50% lamp
overlay_sfx("warning_chime.wav", 50.14, 0.75) # warning light
overlay_sfx("whoosh_whip.wav", 51.62, 0.8) # S10 -> S11 whip pan
overlay_sfx("cylinder_thud.wav", 53.98, 0.6) # glass wall 1
overlay_sfx("cylinder_thud.wav", 54.38, 0.6) # glass wall 2
overlay_sfx("cylinder_thud.wav", 54.68, 0.7) # glass wall 3
overlay_sfx("whoosh_spatial.wav", 56.22, 0.8) # S11 -> S12 3D tumble
overlay_sfx("sub_impact.wav", 57.66, 0.8) # BUDGETING impact

# Smart Stem Mixing & Mastering via audio_mixer engine
master_wav_path = os.path.join(out_dir, "master_audio.wav")
master_mp3_path = os.path.join(out_dir, "master_audio.mp3")

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music,
    sfx=sfx_stem,
    sr=sample_rate,
    output_wav_path=master_wav_path,
    output_mp3_path=master_mp3_path
)

print_telemetry_report(telemetry)
print(f"Successfully generated smart-balanced master audio: {master_mp3_path}")
