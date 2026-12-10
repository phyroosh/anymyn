#!/usr/bin/env python3
"""Verification tests for public/audio/sfx/, scripts/sfx_library.py, and src/audio/sfxCatalog.ts."""

import os
import re
import sys
import unittest
from pathlib import Path

import numpy as np
import soundfile as sf

SCRIPTS_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPTS_DIR.parent
sys.path.insert(0, str(SCRIPTS_DIR))

from audio_mixer import smart_mix_stems
from sfx_library import (
    SFX_ALIASES,
    SFX_CATALOG,
    SFX_DIR,
    TRANSITION_SFX_MAP,
    list_sfx,
    load_sfx,
    place_sfx,
    place_transition_sfx,
    resolve_sfx,
)


class TestSfxLibrary(unittest.TestCase):
    def test_all_wav_files_cataloged_and_valid(self):
        wavs = sorted(p.name for p in SFX_DIR.glob("*.wav"))
        self.assertEqual(len(wavs), 23, f"Expected 23 curated WAV files, found {len(wavs)}")

        catalog_files = sorted(meta["filename"] for meta in SFX_CATALOG.values())
        self.assertEqual(wavs, catalog_files, "Disk WAVs and SFX_CATALOG must stay 1:1")

        for item in list_sfx():
            info = sf.info(str(SFX_DIR / item["filename"]))
            self.assertEqual(info.samplerate, 48000)
            self.assertEqual(info.channels, 2)
            self.assertGreater(info.duration, 0.05)

    def test_all_aliases_and_transitions_resolve(self):
        for alias in SFX_ALIASES:
            canonical_id, path = resolve_sfx(alias)
            self.assertIn(canonical_id, SFX_CATALOG)
            self.assertTrue(path.is_file())

        expected_transitions = {
            "diagonal_slice",
            "black_hole_iris",
            "whip_pan_right",
            "whip_pan_left",
            "floor_dive",
            "epiphany_flash",
            "z_tumble",
            "resolving_fade",
        }
        self.assertEqual(set(TRANSITION_SFX_MAP.keys()), expected_transitions)
        for t_type, key in TRANSITION_SFX_MAP.items():
            canonical_id, path = resolve_sfx(key)
            self.assertEqual(canonical_id, key, f"Bad transition mapping for {t_type}")
            self.assertTrue(path.is_file())

    def test_ts_catalog_parity(self):
        ts_path = ROOT_DIR / "src" / "audio" / "sfxCatalog.ts"
        self.assertTrue(ts_path.is_file(), "src/audio/sfxCatalog.ts must exist")
        ts_text = ts_path.read_text(encoding="utf-8")
        referenced = sorted(set(re.findall(r"audio/sfx/([a-z0-9_]+\.wav)", ts_text)))
        disk_files = sorted(p.name for p in SFX_DIR.glob("*.wav"))
        self.assertEqual(referenced, disk_files, "src/audio/sfxCatalog.ts must match all 23 WAV files")

    def test_resample_pan_and_smart_mix(self):
        sr = 44100
        dur = 5.0
        n = int(sr * dur)
        t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)

        # Synthetic syllable-modulated speech segments so smart_mix_stems runs EBU R128 + ducking QA
        voice = np.zeros(n, dtype=np.float32)
        s1, e1 = int(0.4 * sr), int(2.2 * sr)
        s2, e2 = int(3.0 * sr), int(4.6 * sr)
        env1 = 0.55 + 0.45 * np.sin(2 * np.pi * 4.5 * t[: e1 - s1])
        env2 = 0.55 + 0.45 * np.sin(2 * np.pi * 4.5 * t[: e2 - s2])
        voice[s1:e1] = 0.45 * env1 * np.sin(2 * np.pi * 260 * t[: e1 - s1])
        voice[s2:e2] = 0.45 * env2 * np.sin(2 * np.pi * 310 * t[: e2 - s2])

        music_l = 0.25 * np.sin(2 * np.pi * 220 * t)
        music_r = 0.25 * np.sin(2 * np.pi * 220 * t)
        music = np.column_stack([music_l, music_r]).astype(np.float32)

        sfx_l = np.zeros(n, dtype=np.float32)
        sfx_r = np.zeros(n, dtype=np.float32)

        l_sig, r_sig = load_sfx("pop", target_sr=sr, pan=-0.5, max_dur=0.10)
        self.assertEqual(len(l_sig), int(0.10 * sr))
        self.assertGreater(np.max(np.abs(l_sig)), np.max(np.abs(r_sig)))

        self.assertGreater(place_sfx(sfx_l, sfx_r, "pop", 0.5), 0)
        self.assertGreater(place_sfx(sfx_l, sfx_r, "thock", 1.2), 0)
        self.assertGreater(place_transition_sfx(sfx_l, sfx_r, "whip_pan_right", 2.45), 0)
        self.assertGreater(place_sfx(sfx_l, sfx_r, "emerald_spark", 3.5), 0)

        sfx_stem = np.column_stack([sfx_l, sfx_r]).astype(np.float32)
        master, telemetry = smart_mix_stems(voice=voice, music=music, sfx=sfx_stem, sr=sr)

        self.assertEqual(master.shape[1], 2)
        self.assertTrue(telemetry["mix"]["speech_intelligibility_pass"])
        self.assertTrue(telemetry["mix"]["loudness_pass"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
