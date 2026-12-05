#!/usr/bin/env python3
"""
Synchronizes scene boundaries to spoken audio for Money Management Skills Part 5.
"""
import json
from pathlib import Path

scenes = [
    {
        "id": "scene1",
        "name": "The Safe Decay Hook",
        "start_sec": 0.0,
        "end_sec": 5.5,
        "start_frame": 0,
        "duration_frames": 165,
        "text": "The safest place you keep your money might be the exact reason you never build wealth."
    },
    {
        "id": "scene2",
        "name": "The Melting Ice Block",
        "start_sec": 5.5,
        "end_sec": 16.0,
        "start_frame": 165,
        "duration_frames": 315,
        "text": "Once your emergency buffer is full, leaving extra cash in a normal bank account feels safe. But with prices rising every year, your money sits like an ice block silently melting in the sun."
    },
    {
        "id": "scene3",
        "name": "The Stock Picking Casino",
        "start_sec": 16.0,
        "end_sec": 26.5,
        "start_frame": 480,
        "duration_frames": 315,
        "text": "So what do you do? Try to pick the next hot stock? Nine out of ten people who trade individual stocks lose money to fees, bad guesses, and panic."
    },
    {
        "id": "scene4",
        "name": "The Compound Engine",
        "start_sec": 26.5,
        "end_sec": 38.0,
        "start_frame": 795,
        "duration_frames": 345,
        "text": "The proven secret is simpler: buy the entire economy through a low-cost index fund. Instead of betting on one horse, you own a tiny slice of the top five hundred companies."
    },
    {
        "id": "scene5",
        "name": "The Hundred-Thousand Dollar Payoff",
        "start_sec": 38.0,
        "end_sec": 49.5,
        "start_frame": 1140,
        "duration_frames": 345,
        "text": "Automate five hundred dollars into a low-cost index fund every month. In ten years, while cash quietly decays, your compound engine builds over one hundred thousand dollars."
    },
    {
        "id": "scene6",
        "name": "The Unstoppable Flywheel",
        "start_sec": 49.5,
        "end_sec": 57.0,
        "start_frame": 1485,
        "duration_frames": 225,
        "text": "Keep your cash for emergencies, but let your wealth work for you. Turn on the engine, and let compounding do the heavy lifting."
    }
]

total_frames = sum(s["duration_frames"] for s in scenes)
total_duration_sec = scenes[-1]["end_sec"]

out_path = Path("videos/money-management-part-5/audio/scene_timing.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(scenes, f, indent=2)

print(f"scene_timing.json generated: {len(scenes)} scenes, {total_frames} frames ({total_duration_sec}s @ 30 FPS)")
