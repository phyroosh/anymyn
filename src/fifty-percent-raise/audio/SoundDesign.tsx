import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { TIMING } from "../constants";
import { SMART_VOLUMES } from "../../audio/volumeConfig";

export const SoundDesign: React.FC = () => {
  return (
    <>
      {/* Downtempo Electronic Ambient Music Bed */}
      <Audio
        src={staticFile("audio/ambient_bed.wav")}
        volume={SMART_VOLUMES.BGM_PAUSE}
      />

      {/* SYNCHRONIZED SCENE SFX TRIGGER CUES - SMART VOLUME BALANCED */}

      {/* Scene 1: The Golden Temptation */}
      <Sequence durationInFrames={30}>
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_TRANSITION} />
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_TRANSITION} />
      </Sequence>

      {/* Scene 2: The Salary Jump */}
      <Sequence from={TIMING.sceneFrames} durationInFrames={25}>
        <Audio src={staticFile("audio/click.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>
      <Sequence from={TIMING.sceneFrames * 2 - 12} durationInFrames={20}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 3: The Expensive Mistake */}
      <Sequence from={TIMING.sceneFrames * 2 + 10} durationInFrames={30}>
        <Audio src={staticFile("audio/glass_crack.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 4: You Ever Make */}
      <Sequence from={TIMING.sceneFrames * 3 + 8} durationInFrames={25}>
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 7: The Nicer Dinner */}
      <Sequence from={TIMING.sceneFrames * 6 + 10} durationInFrames={25}>
        <Audio src={staticFile("audio/click.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 8: You Don't Feel Richer */}
      <Sequence from={TIMING.sceneFrames * 7 + 6} durationInFrames={30}>
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 11: Every Single New Rupee */}
      <Sequence from={TIMING.sceneFrames * 10 + 6} durationInFrames={25}>
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 13: The Emergency Buffer */}
      <Sequence from={TIMING.sceneFrames * 12 + 10} durationInFrames={30}>
        <Audio src={staticFile("audio/glass_crack.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 16: Barely Two Months */}
      <Sequence from={TIMING.sceneFrames * 15 + 8} durationInFrames={30}>
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 19: But Less Security */}
      <Sequence from={TIMING.sceneFrames * 18 + 12} durationInFrames={30}>
        <Audio src={staticFile("audio/glass_crack.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 21: Stop the Leak */}
      <Sequence from={TIMING.sceneFrames * 20 + 8} durationInFrames={25}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 23: Fifty Percent */}
      <Sequence from={TIMING.sceneFrames * 22 + 6} durationInFrames={35}>
        <Audio src={staticFile("audio/money_split.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 24: The Fifty-Fifty Principle */}
      <Sequence from={TIMING.sceneFrames * 23 + 10} durationInFrames={35}>
        <Audio src={staticFile("audio/money_split.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 26: Divide It Immediately */}
      <Sequence from={TIMING.sceneFrames * 25 + 8} durationInFrames={35}>
        <Audio src={staticFile("audio/money_split.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 29: Ten Thousand for Today */}
      <Sequence from={TIMING.sceneFrames * 28 + 6} durationInFrames={35}>
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/shimmer_rise.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
      </Sequence>

      {/* Scene 31: Completely Guilt-Free */}
      <Sequence from={TIMING.sceneFrames * 30 + 12} durationInFrames={25}>
        <Audio src={staticFile("audio/click.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
      </Sequence>

      {/* Scene 34: Twenty-Two Thousand Monthly */}
      <Sequence from={TIMING.sceneFrames * 33 + 6} durationInFrames={35}>
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/shimmer_rise.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
      </Sequence>

      {/* Scene 36: Eight Lakh Rupees */}
      <Sequence from={TIMING.sceneFrames * 35 + 8} durationInFrames={40}>
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_TRANSITION} />
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/shimmer_rise.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
      </Sequence>

      {/* Scene 38: The Race */}
      <Sequence from={TIMING.sceneFrames * 37 + 10} durationInFrames={30}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 39: Split Every Raise */}
      <Sequence from={TIMING.sceneFrames * 38 + 8} durationInFrames={35}>
        <Audio src={staticFile("audio/money_split.wav")} volume={SMART_VOLUMES.SFX_ACCENT} />
      </Sequence>

      {/* Scene 41: Your Future */}
      <Sequence from={TIMING.sceneFrames * 40 + 6} durationInFrames={40}>
        <Audio src={staticFile("audio/shimmer_rise.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
      </Sequence>

      {/* Scene 42: Grow With You */}
      <Sequence from={TIMING.sceneFrames * 41 + 6} durationInFrames={60}>
        <Audio src={staticFile("audio/sub_bass_drop.wav")} volume={SMART_VOLUMES.SFX_TRANSITION} />
        <Audio src={staticFile("audio/shimmer_rise.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
        <Audio src={staticFile("audio/coin_impact.wav")} volume={SMART_VOLUMES.SFX_SUBTLE} />
      </Sequence>
    </>
  );
};
