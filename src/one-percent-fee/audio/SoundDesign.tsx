import React from "react";
import { Audio, staticFile } from "remotion";
import { SAFE_ZONE } from "../constants";

export const SoundDesign: React.FC = () => {
  return (
    <>
      {/* Master synchronized audio track: aligned voiceover, 88 BPM D minor Rhodes bed, and bespoke Foley SFX */}
      <Audio src={staticFile(SAFE_ZONE.audioSrc)} volume={1.0} />
    </>
  );
};
