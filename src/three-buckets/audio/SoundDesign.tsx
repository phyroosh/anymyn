import React from "react";
import { Audio, staticFile } from "remotion";

export const SoundDesign: React.FC = () => {
  return (
    <>
      {/* Master synchronized audio track combining voiceover, ambient music bed, and Foley SFX */}
      <Audio
        src={staticFile("audio/three-buckets/master_audio.mp3")}
        volume={1.0}
      />
    </>
  );
};
