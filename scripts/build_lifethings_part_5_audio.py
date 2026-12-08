#!/usr/bin/env python3
"""
Smart Audio Engineering for lifethings-part-5:
"The Sticky-Bubblegum Brain Trap: Why One Mean Comment Ruins Ten Nice Ones"
Outputs public/audio/lifethings-part-5/master_audio.wav & .mp3 at -13.5 LUFS.
"""

import os
import subprocess
import sys
from math import gcd
import numpy as np
import scipy.signal
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
from audio_mixer import print_telemetry_report, smart_mix_stems

sample_rate = 44100
total_duration = 71.00  # 4,260 frames @ 60 FPS (69.32s speech end + 1.68s resolving tail)
total_samples = int(total_duration * sample_rate)

out_dir = "/home/phyroosh/anymyn/public/audio/lifethings-part-5"
os.makedirs(out_dir, exist_ok=True)
raw_mp3_path = "/home/phyroosh/anymyn/videos/lifethings-part-5/audio/voiceover_gemini_original.mp3"
raw_wav_path = "/home/phyroosh/anymyn/videos/lifethings-part-5/audio/voiceover_gemini_raw.wav"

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
    g = gcd(sample_rate, raw_sr)
    resampled_voice = scipy.signal.resample_poly(raw_audio, sample_rate // g, raw_sr // g).astype(np.float32)
else:
    resampled_voice = raw_audio.astype(np.float32)

aligned_voice = np.zeros(total_samples, dtype=np.float32)
copy_len = min(len(resampled_voice), total_samples)
aligned_voice[:copy_len] = resampled_voice[:copy_len]

# Warm plate reverb decay tail on final word "too." (68.90s -> 70.70s)
reverb_start = int(68.90 * sample_rate)
reverb_end = min(total_samples, int(70.70 * sample_rate))
tail_slice_end = min(total_samples, int(69.38 * sample_rate))
tail_signal = aligned_voice[reverb_start:tail_slice_end].copy()
reverb_tail = np.zeros(max(0, reverb_end - reverb_start), dtype=np.float32)
for d, dec in zip([1588, 3263, 5292, 7849, 11025], [0.65, 0.48, 0.34, 0.22, 0.12]):
    for i in range(len(tail_signal)):
        if i + d < len(reverb_tail):
            reverb_tail[i + d] += tail_signal[i] * dec * 0.35
if len(reverb_tail) > 0:
    reverb_tail *= np.linspace(1, 0, len(reverb_tail)) ** 1.5
    aligned_voice[reverb_start:reverb_end] += reverb_tail * 0.40


def apply_fades(arr, fade_len=240):
    if len(arr) < fade_len * 2:
        return arr
    t = np.linspace(0, np.pi, fade_len)
    res = arr.copy()
    res[:fade_len] *= 0.5 * (1 - np.cos(t))
    res[-fade_len:] *= 0.5 * (1 + np.cos(t))
    return res


np.random.seed(405)
music_left = np.zeros(total_samples, dtype=np.float32)
music_right = np.zeros(total_samples, dtype=np.float32)


def rhodes_tone(freq, dur, vel=0.72):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * freq * t) + 0.26 * np.sin(4 * np.pi * freq * t)) * np.exp(-t * 0.72) * vel
    b, a = scipy.signal.butter(2, 2050 / (sample_rate / 2), btype="low")
    return scipy.signal.lfilter(b, a, sig)


chords = [
    [(48, -0.3), (55, 0.3), (59, -0.15), (64, 0.2)],  # Cmaj7
    [(45, -0.2), (52, 0.2), (55, -0.3), (60, 0.15)],  # Am7
    [(53, -0.25), (57, 0.25), (60, -0.1), (64, 0.2)], # Fmaj7
    [(55, -0.2), (59, 0.2), (62, -0.25), (64, 0.2)],  # G6
]

bar_dur = 2.857
cur = 0.0
ci = 0
while cur < total_duration - 0.5:
    dur = min(bar_dur, total_duration - cur)
    for midi, pan in chords[ci % len(chords)]:
        freq = 440.0 * (2.0 ** ((midi - 69) / 12.0))
        tone = apply_fades(rhodes_tone(freq, dur, 0.34), fade_len=int(0.08 * sample_rate))
        s0 = int(cur * sample_rate)
        s1 = min(total_samples, s0 + len(tone))
        ln = s1 - s0
        if ln > 0:
            music_left[s0:s1] += tone[:ln] * (0.5 - 0.35 * pan)
            music_right[s0:s1] += tone[:ln] * (0.5 + 0.35 * pan)
    cur += bar_dur
    ci += 1

music_stereo = np.stack([music_left, music_right], axis=1)
sfx_left = np.zeros(total_samples, dtype=np.float32)
sfx_right = np.zeros(total_samples, dtype=np.float32)


def add_sfx(arr, t_sec, gain=0.35, pan=0.0):
    s0 = int(t_sec * sample_rate)
    s1 = min(total_samples, s0 + len(arr))
    ln = s1 - s0
    if ln <= 0:
        return
    sfx_left[s0:s1] += arr[:ln] * gain * (1.0 - max(0.0, pan))
    sfx_right[s0:s1] += arr[:ln] * gain * (1.0 + min(0.0, pan))


def whoosh(dur=0.22):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.randn(n).astype(np.float32)
    b, a = scipy.signal.butter(2, [300 / (sample_rate / 2), 2600 / (sample_rate / 2)], btype="band")
    return apply_fades(scipy.signal.lfilter(b, a, noise) * np.sin(np.pi * t / dur) ** 1.5)


def ping_bell(freq=980.0, dur=0.14):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    return apply_fades(np.sin(2 * np.pi * freq * t) * np.exp(-t * 22.0), fade_len=50)


def click_tick(freq=1220.0, dur=0.05):
    n = int(dur * sample_rate)
    t = np.linspace(0, dur, n, endpoint=False)
    return apply_fades(np.sin(2 * np.pi * freq * t) * np.exp(-t * 55.0), fade_len=40)


# Breath pause transitions (strictly inside detected pauses)
for t_whoosh in [9.10, 19.15, 27.50, 32.83, 41.10, 47.33, 55.60, 64.15]:
    add_sfx(whoosh(), t_whoosh, gain=0.45)

# Key emphasis pings
for t_ping in [26.18, 30.10, 48.56, 57.88, 63.60, 66.30]:
    add_sfx(ping_bell(940.0), t_ping, gain=0.24)

# Plosive ticks
for t_tick in [0.62, 5.06, 15.34, 24.86, 39.78, 44.38, 51.38]:
    add_sfx(click_tick(1240.0), t_tick, gain=0.28)

sfx_stereo = np.stack([sfx_left, sfx_right], axis=1)

master_stereo, telemetry = smart_mix_stems(
    voice=aligned_voice,
    music=music_stereo,
    sfx=sfx_stereo,
    sr=sample_rate,
    target_lufs=-13.2,
    output_wav_path=os.path.join(out_dir, "master_audio.wav"),
    output_mp3_path=os.path.join(out_dir, "master_audio.mp3"),
)
print_telemetry_report(telemetry)
