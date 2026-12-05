import React from "react";
import { Audio, staticFile } from "remotion";
import { VIDEO_CONFIG } from "../constants";

export const SoundDesign: React.FC = () => {
  return (
    <>
      {/* Master synchronized audio track combining aligned voiceover, ambient Rhodes music bed in D minor, and bespoke Foley SFX transients */}
      <Audio
        src={staticFile(VIDEO_CONFIG.audioSrc)}
        volume={1.0}
      />
    </>
  );
};
