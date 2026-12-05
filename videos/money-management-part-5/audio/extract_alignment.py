#!/usr/bin/env python3
"""
Extract word-level Whisper timestamps for Money Management Skills Part 5.
"""
import whisper
import json
from pathlib import Path

audio_path = "videos/money-management-part-5/audio/voiceover_elevenlabs_original.mp3"
if not Path(audio_path).exists():
    audio_path = "videos/money-management-part-5/audio/voiceover_elevenlabs_original.wav"

assert Path(audio_path).exists(), f"Voiceover audio not found: {audio_path}"

model = whisper.load_model("small")
result = model.transcribe(audio_path, word_timestamps=True, language="en")

words_data = []
for segment in result.get("segments", []):
    for word_info in segment.get("words", []):
        word_clean = word_info.get("word", "").strip()
        words_data.append({
            "word": word_clean,
            "start_sec": round(word_info.get("start", 0.0), 3),
            "end_sec": round(word_info.get("end", 0.0), 3),
            "duration_sec": round(word_info.get("end", 0.0) - word_info.get("start", 0.0), 3),
            "probability": round(word_info.get("probability", 1.0), 3)
        })

output = {
    "source": "openai-whisper-small-word-timestamps",
    "language": result.get("language", "en"),
    "transcript": result.get("text", "").strip(),
    "total_words": len(words_data),
    "speech_end_sec": words_data[-1]["end_sec"] if words_data else 0.0,
    "words": words_data
}

out_path = Path("videos/money-management-part-5/audio/voiceover_alignment.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(output, f, indent=2)

print(f"Alignment extracted: {len(words_data)} words, speech_end_sec = {output['speech_end_sec']}")
print("Transcript preview:", output["transcript"][:150] + "...")
