import React from "react";
import { Audio, staticFile } from "remotion";
import { SAFE_ZONE } from "../constants";

export const SoundDesign: React.FC = () => {
  return (
    <>
      {/* Master synchronized audio track combining aligned voiceover, Rhodes pad in D minor, and bespoke Foley SFX transients */}
      <Audio src={staticFile(SAFE_ZONE.audioSrc)} volume={1.0} />
    </>
  );
};
