/**
 * Smart Audio Volume Configuration for Remotion Compositions
 * ============================================================
 * Standard volume multipliers and helper functions for Remotion <Audio> components
 * to guarantee optimal voiceover prominence, subtle music beds, and non-intrusive SFX.
 *
 * Rules:
 * 1. Voiceover is ALWAYS 1.0 (the anchor).
 * 2. BGM must sit at 0.10 - 0.15 in pauses, ducking to 0.02 - 0.04 during speech (-14 dB).
 * 3. Speech-synchronous SFX accents (clicks, pops) must sit at 0.12 - 0.20 (-14 to -18 dB below voice).
 * 4. Scene transition SFX (in pauses) can reach 0.30 - 0.40.
 */

export const SMART_VOLUMES = {
  // Voiceover / Dialogue (Centerpiece)
  VOICE: 1.0,

  // Background Music Bed (BGM)
  BGM_PAUSE: 0.12,     // Atmospheric level in intros, pauses, outros (~ -18 dBFS)
  BGM_DUCKED: 0.025,   // Deep dynamic ducking during active speech (~ -32 dBFS)

  // Sound Effects (SFX)
  SFX_ACCENT: 0.16,     // Speech-synchronous kinetic accents (clicks, ticks, badge pops)
  SFX_TRANSITION: 0.35, // Punctuation hits during pauses (whip whooshes, scene thuds)
  SFX_SUBTLE: 0.08,     // Micro-textures, paper flutters, gear ticks
} as const;

/**
 * Returns dynamic BGM volume keyframed by whether speech is active at current frame.
 * @param isSpeaking Boolean or speech weight (0.0 to 1.0)
 */
export function getSmartBgmVolume(speechIntensity: number = 0): number {
  const clamped = Math.max(0, Math.min(1, speechIntensity));
  return SMART_VOLUMES.BGM_PAUSE - clamped * (SMART_VOLUMES.BGM_PAUSE - SMART_VOLUMES.BGM_DUCKED);
}
