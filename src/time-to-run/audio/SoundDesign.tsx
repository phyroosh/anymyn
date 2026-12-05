import React from "react";
import { Audio, staticFile } from "remotion";
import { VIDEO_CONFIG } from "../constants";

export const SoundDesign: React.FC = () => {
  return (
    <Audio src={staticFile(VIDEO_CONFIG.audioSrc)} volume={1.0} />
  );
};
