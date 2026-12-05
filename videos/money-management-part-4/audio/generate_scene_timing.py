import json
from pathlib import Path

scenes = [
    {
        "id": "scene1",
        "name": "The Golden Trap",
        "start_sec": 0.0,
        "end_sec": 5.0,
        "start_frame": 0,
        "duration_frames": 150,
        "text": "Getting a twenty thousand rupee raise might be the most expensive mistake you ever make."
    },
    {
        "id": "scene2",
        "name": "The Upward Ratchet",
        "start_sec": 5.0,
        "end_sec": 16.333,
        "start_frame": 150,
        "duration_frames": 340,
        "text": "When your pay jumps from sixty thousand to eighty thousand rupees, you don’t feel richer. Nicer dinners and a bigger apartment silently expand until every single new rupee is gone."
    },
    {
        "id": "scene3",
        "name": "The Phantom Fragility",
        "start_sec": 16.333,
        "end_sec": 26.667,
        "start_frame": 490,
        "duration_frames": 310,
        "text": "Worse, your ninety thousand rupee emergency buffer from Part Three now covers barely two months of higher bills. You make more money, but you are actually less safe."
    },
    {
        "id": "scene4",
        "name": "The Fifty Percent Raise Rule",
        "start_sec": 26.667,
        "end_sec": 36.667,
        "start_frame": 800,
        "duration_frames": 300,
        "text": "To stop the leak, apply the fifty percent raise rule. The day your hike arrives, send exactly half into Future You, and use the other half to upgrade your lifestyle."
    },
    {
        "id": "scene5",
        "name": "The Eight Lakh Payoff",
        "start_sec": 36.667,
        "end_sec": 47.900,
        "start_frame": 1100,
        "duration_frames": 337,
        "text": "Ten thousand rupees boosts your everyday fun completely guilt-free. The other ten thousand pushes your savings to twenty-two thousand a month, building an extra eight lakh rupees in five years."
    },
    {
        "id": "scene6",
        "name": "The Growing Fortress",
        "start_sec": 47.900,
        "end_sec": 55.500,
        "start_frame": 1437,
        "duration_frames": 228,
        "text": "Never let your expenses race your income. Split every raise in half, and let your future grow with you."
    }
]

total_frames = sum(s["duration_frames"] for s in scenes)
total_duration_sec = scenes[-1]["end_sec"]

out_path = Path("videos/money-management-part-4/audio/scene_timing.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(scenes, f, indent=2)

print(f"scene_timing.json generated: {len(scenes)} scenes, {total_frames} frames ({total_duration_sec}s @ 30 FPS)")
