import os
import subprocess
import sys
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 69.50  # 4,170 frames @ 60 FPS
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/lifethings-part-1"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/lifethings-part-1/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/lifethings-part-1/audio/voiceover_gemini_raw.wav"

if not os.path.exists(raw_wav_path):
    subprocess.run(
        ["ffmpeg", "-y", "-i", raw_mp3_path, "-ar", str(sample_rate), "-ac", "1", raw_wav_path],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

raw_audio, raw_sr = sf.read(raw_wav_path, dtype="float32")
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

# Subtle airy plate reverb decay tail on final word "work." (68.18s -> 69.35s)
reverb_start = int(68.18 * sample_rate)
reverb_end = min(total_samples, int(69.35 * sample_rate))
tail_slice_end = min(total_samples, int(68.55 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(max(0, reverb_end - reverb_start), dtype=np.float32)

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
            reverb_tail[i + d] += tail_signal[i] * g_val * 0.38

if len(reverb_tail) > 0:
    reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
    aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.42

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
# MUSIC BED: 86 BPM Grounded Podcast Rhodes Pad (Cmaj7 -> Am9 -> Fmaj7 -> G6)
# ==============================================================================
np.random.seed(42)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def generate_rhodes_tone(freq, dur, velocity=0.75):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = np.sin(2 * np.pi * freq * t)
    f2 = 0.32 * np.sin(2 * np.pi * freq * 2 * t)
    f3 = 0.10 * np.sin(2 * np.pi * freq * 3 * t)
    tine = 0.18 * np.sin(2 * np.pi * freq * 7.02 * t) * np.exp(-t * 22.0)
    body = (f1 + f2 + f3) * np.exp(-t * 0.72)
    sig = (body + tine) * velocity
    b, a = scipy.signal.butter(2, 2200 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


def add_pad_chord(notes, start_time, dur_time, vel=0.38):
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
    [(48, -0.4), (55, 0.3), (59, -0.2), (64, 0.4), (67, 0.0)],  # Cmaj7
    [(57, -0.5), (60, 0.2), (64, -0.3), (67, 0.3), (71, 0.1)],  # Am9
    [(53, -0.4), (57, 0.4), (60, -0.2), (64, 0.2), (69, -0.1)], # Fmaj7
    [(55, -0.3), (59, 0.3), (62, -0.4), (64, 0.2), (67, 0.1)],  # G6
]

chord_dur = 60.0 / 86.0 * 8.0
current_t = 0.0
c_idx = 0
while current_t < total_duration:
    add_pad_chord(chords[c_idx % len(chords)], current_t, chord_dur + 0.55, vel=0.38)
    current_t += chord_dur
    c_idx += 1

bass_freqs = [65.41, 110.00, 87.31, 98.00]
bass_t = 0.0
b_idx = 0
while bass_t < total_duration:
    freq = bass_freqs[b_idx % len(bass_freqs)]
    dur = chord_dur + 0.2
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sub = 0.18 * np.sin(2 * np.pi * freq * t) + 0.05 * np.sin(2 * np.pi * freq * 2 * t)
    sub = apply_fades(sub, fade_len=int(0.12 * sample_rate))
    idx_start = int(bass_t * sample_rate)
    idx_end = min(total_samples, idx_start + len(sub))
    actual_len = idx_end - idx_start
    if actual_len > 0:
        music_left[idx_start:idx_end] += sub[:actual_len] * 0.62
        music_right[idx_start:idx_end] += sub[:actual_len] * 0.62
    bass_t += chord_dur
    b_idx += 1

fade_out_samples = int(1.8 * sample_rate)
music_left[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)
music_right[-fade_out_samples:] *= np.linspace(1, 0, fade_out_samples)


# ==============================================================================
# SFX & TRANSITION FOLEY (Locked to Whisper Breath Pauses)
# ==============================================================================
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)


def add_transient(sig_l, sig_r, t_sec, gain=1.0):
    idx = int(t_sec * sample_rate)
    if idx < 0 or idx >= total_samples:
        return
    end = min(total_samples, idx + len(sig_l))
    length = end - idx
    if length > 0:
        sfx_left[idx:end] += sig_l[:length] * gain
        sfx_right[idx:end] += sig_r[:length] * gain


def gen_sub_bass_thud(dur=0.45, f0=120, f1=34, amp=0.9):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = f0 * np.exp(-t * 14.0) + f1
    phase = 2 * np.pi * np.cumsum(freq) / sample_rate
    sig = np.sin(phase) * np.exp(-t * 9.5) * amp
    sig = apply_fades(sig, fade_len=60)
    return sig, sig


def gen_metallic_tick(dur=0.06, freq=3800):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 1.47 * t)) * np.exp(-t * 95.0) * 0.45
    return sig, sig * 0.9


def gen_directional_whoosh(dur=0.22, pan_dir="left_to_right"):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n)
    b, a = scipy.signal.butter(2, [350 / (sample_rate / 2), 2600 / (sample_rate / 2)], btype="band")
    filtered = scipy.signal.lfilter(b, a, noise)
    env = np.sin(np.pi * t / dur) ** 1.6 * 0.55
    sig = filtered * env
    if pan_dir == "left_to_right":
        pan = np.linspace(-0.7, 0.7, n)
    else:
        pan = np.linspace(0.7, -0.7, n)
    return sig * np.cos((pan + 1) * np.pi / 4), sig * np.sin((pan + 1) * np.pi / 4)


def gen_shimmer_burst(dur=0.32):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [1046.5, 1318.5, 1568.0, 2093.0]
    sig = sum(np.sin(2 * np.pi * f * t) for f in freqs) / len(freqs)
    sig *= np.exp(-t * 9.0) * 0.42
    sig = apply_fades(sig, fade_len=80)
    return sig, sig


# Scene cues & breath pause transitions
add_transient(*gen_metallic_tick(0.05, 4200), 1.42, gain=0.45)          # "harder"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 5.65, gain=0.88)  # S01->S02 pause

add_transient(*gen_metallic_tick(0.06, 3600), 9.04, gain=0.55)          # "Pull"
add_transient(*gen_sub_bass_thud(0.42, 115, 36, 0.85), 12.85, gain=0.85) # S02->S03 black_hole_iris

add_transient(*gen_metallic_tick(0.05, 4000), 16.84, gain=0.52)         # "nail"
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 19.78, gain=0.90) # S03->S04 whip_pan_right

add_transient(*gen_shimmer_burst(0.28), 20.50, gain=0.58)               # "1908"
add_transient(*gen_directional_whoosh(0.20, "right_to_left"), 27.95, gain=0.90) # S04->S05 whip_pan_left

add_transient(*gen_metallic_tick(0.06, 4400), 29.20, gain=0.62)         # "60%"
add_transient(*gen_sub_bass_thud(0.42, 125, 34, 0.88), 34.45, gain=0.82) # "crashes."
add_transient(*gen_directional_whoosh(0.22, "left_to_right"), 35.25, gain=0.90) # S05->S06 floor_dive

add_transient(*gen_shimmer_burst(0.30), 41.78, gain=0.88)               # S06->S07 epiphany_flash
add_transient(*gen_metallic_tick(0.06, 3900), 45.25, gain=0.55)         # "nervous alarm"
add_transient(*gen_directional_whoosh(0.22, "right_to_left"), 48.62, gain=0.90) # S07->S08 z_tumble

add_transient(*gen_metallic_tick(0.06, 4600), 53.18, gain=0.60)         # "twist"
add_transient(*gen_sub_bass_thud(0.36, 135, 38, 0.85), 54.70, gain=0.78) # "snap."
add_transient(*gen_directional_whoosh(0.20, "left_to_right"), 55.10, gain=0.82) # S08->S09

add_transient(*gen_shimmer_burst(0.32), 58.42, gain=0.62)               # "calm"
add_transient(*gen_shimmer_burst(0.36), 62.32, gain=0.86)               # S09->S10 resolving_fade
add_transient(*gen_sub_bass_thud(0.42, 108, 34, 0.78), 64.62, gain=0.72) # "Relax"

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
