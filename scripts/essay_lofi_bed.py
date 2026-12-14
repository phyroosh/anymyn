#!/usr/bin/env python3
"""
Warm, low-pass-filtered Lo-Fi Chillhop instrumental generator (~68 BPM, 48 kHz stereo)
for ANYMYN Programmatic Visual Essay Long-Form videos.
Soft Rhodes chords + muted brushed groove, zero competing lead melody.
"""

from __future__ import annotations

import numpy as np
import scipy.signal


def _rhodes_voice(freq: float, dur: float, sr: int, vel: float = 0.45) -> np.ndarray:
    n = max(1, int(dur * sr))
    t = np.linspace(0.0, dur, n, endpoint=False)
    fundamental = np.sin(2.0 * np.pi * freq * t)
    h2 = 0.28 * np.sin(2.0 * np.pi * freq * 2.0 * t)
    h3 = 0.08 * np.sin(2.0 * np.pi * freq * 3.0 * t)
    bell = 0.05 * np.sin(2.0 * np.pi * freq * 5.0 * t) * np.exp(-t * 14.0)
    env = (1.0 - np.exp(-t * 28.0)) * np.exp(-t * 0.72)
    return ((fundamental + h2 + h3) * env + bell) * vel


def build_lofi_chillhop_bed(
    duration_sec: float,
    sr: int = 48000,
    bpm: float = 68.0,
    seed: int = 707,
) -> np.ndarray:
    """Synthesize a calm, low-pass-filtered stereo Rhodes + brushed drum lo-fi bed."""
    rng = np.random.default_rng(seed)
    n_total = int(np.ceil(duration_sec * sr))
    left = np.zeros(n_total, dtype=np.float32)
    right = np.zeros(n_total, dtype=np.float32)

    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4.0

    # Calm jazz-chillhop progression: Fmaj7 -> Em7 -> Dm9 -> Cmaj7
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [146.83, 174.61, 220.00, 261.63, 329.63],  # Dm9
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
    ]

    num_bars = int(np.ceil(duration_sec / bar_sec)) + 1
    for bar_idx in range(num_bars):
        t0 = bar_idx * bar_sec
        if t0 >= duration_sec:
            break
        chord = chords[bar_idx % len(chords)]

        # Warm Rhodes pad voicing on beat 1 (and subtle re-voicing on beat 3)
        for offset_beat, vel in ((0.0, 0.24), (2.5, 0.12)):
            note_t = t0 + offset_beat * beat_sec
            if note_t >= duration_sec:
                continue
            dur = min(bar_sec * 0.85, duration_sec - note_t + 0.1)
            i0 = int(note_t * sr)
            for j, f in enumerate(chord):
                sig = _rhodes_voice(f, dur, sr, vel=vel / len(chord) * 2.2)
                i1 = min(n_total, i0 + len(sig))
                seg = sig[: i1 - i0]
                pan = -0.22 + (j / max(1, len(chord) - 1)) * 0.44
                left[i0:i1] += seg * (0.5 - pan * 0.35)
                right[i0:i1] += seg * (0.5 + pan * 0.35)

        # Warm muted root bass on beats 1 and 3
        root_f = chord[0] * 0.5
        for b_off, vel in ((0.0, 0.20), (2.0, 0.14)):
            bt = t0 + b_off * beat_sec
            if bt >= duration_sec:
                continue
            dur = min(beat_sec * 1.8, duration_sec - bt + 0.05)
            t_b = np.linspace(0.0, dur, max(1, int(dur * sr)), endpoint=False)
            bass = np.sin(2.0 * np.pi * root_f * t_b) * (1.0 - np.exp(-t_b * 35.0)) * np.exp(-t_b * 1.4) * vel
            i0 = int(bt * sr)
            i1 = min(n_total, i0 + len(bass))
            left[i0:i1] += bass[: i1 - i0] * 0.7
            right[i0:i1] += bass[: i1 - i0] * 0.7

        # Soft brushed drums: muted kick (1, 2.5), soft brush snare (2, 4), subtle 8th shaker
        for b_off in (0.0, 2.5):
            kt = t0 + b_off * beat_sec
            if kt >= duration_sec:
                continue
            k_dur = 0.18
            tk = np.linspace(0.0, k_dur, int(k_dur * sr), endpoint=False)
            k_freq = 54.0 + 48.0 * np.exp(-tk * 38.0)
            kick = np.sin(2.0 * np.pi * np.cumsum(k_freq) / sr) * np.exp(-tk * 18.0) * 0.18
            i0 = int(kt * sr)
            i1 = min(n_total, i0 + len(kick))
            left[i0:i1] += kick[: i1 - i0] * 0.7
            right[i0:i1] += kick[: i1 - i0] * 0.7

        for b_off in (1.0, 3.0):
            st = t0 + b_off * beat_sec
            if st >= duration_sec:
                continue
            s_dur = 0.11
            ns = int(s_dur * sr)
            ts = np.linspace(0.0, s_dur, ns, endpoint=False)
            brush = rng.normal(0.0, 1.0, ns) * np.exp(-ts * 28.0) * 0.035
            b_lp, a_lp = scipy.signal.butter(2, 1900.0 / (sr / 2.0), btype="low")
            brush = scipy.signal.lfilter(b_lp, a_lp, brush)
            i0 = int(st * sr)
            i1 = min(n_total, i0 + len(brush))
            left[i0:i1] += brush[: i1 - i0] * 0.65
            right[i0:i1] += brush[: i1 - i0] * 0.75

        for eighth in range(8):
            ht = t0 + eighth * (beat_sec * 0.5)
            if ht >= duration_sec:
                continue
            h_dur = 0.045
            nh = int(h_dur * sr)
            th = np.linspace(0.0, h_dur, nh, endpoint=False)
            hat = rng.normal(0.0, 1.0, nh) * np.exp(-th * 65.0) * (0.015 if eighth % 2 == 0 else 0.009)
            b_hp, a_hp = scipy.signal.butter(2, [1400.0 / (sr / 2.0), 3400.0 / (sr / 2.0)], btype="band")
            hat = scipy.signal.lfilter(b_hp, a_hp, hat)
            i0 = int(ht * sr)
            i1 = min(n_total, i0 + len(hat))
            left[i0:i1] += hat[: i1 - i0] * 0.6
            right[i0:i1] += hat[: i1 - i0] * 0.8

    # Master warm low-pass filter (~2.3 kHz) so bed stays silky behind dry baritone VO
    b_master, a_master = scipy.signal.butter(2, 2300.0 / (sr / 2.0), btype="low")
    left = scipy.signal.filtfilt(b_master, a_master, left)
    right = scipy.signal.filtfilt(b_master, a_master, right)

    stereo = np.column_stack([left, right]).astype(np.float32)
    return stereo
