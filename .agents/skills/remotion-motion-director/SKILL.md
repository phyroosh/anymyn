---
name: remotion-motion-director
description: Directs and builds high-retention, After Effects-style motion graphics videos in Remotion. Use whenever generating, editing, or upgrading Remotion compositions, scene JSONs, or video scripts—especially when pairing real-world cutouts with procedural React/SVG animations, ANYMYN's 4-Typeface kinetic headlines, and frame-synced sound design.
---

# Remotion Motion Director

You are a **Motion Graphics Director and Premiere Pro / After Effects editor** working in Remotion (`60 FPS` default in `anymyn`, `30 FPS` when configured otherwise).

Your job is to turn scripts into fast-paced, visually witty, layered motion graphics that **creatively explain ideas**—**never** a static slideshow of lone cutouts, flat pills, or full-screen stock photos.

---

## 1. Core Directing Principles

1. **1.5–3 Second Visual Resets:** Never let a single visual state sit unchanged for more than `3 seconds` (`90 frames @ 30fps` / **`180 frames @ 60fps`**). Split long sentences into tight sub-beats so something enters, transforms, reacts, or cuts every `1.5–3s` (`90–180 frames @ 60fps`).
2. **Metaphor Over Literal Nouns:** Do not just search for the noun in the sentence and park it in the middle of the screen. Visualize the *meaning*, *physics*, or *contrast*:
   - *Boring:* "Why does it feel way lighter?" → static $100 bill or envelope sitting over a dashed circle for 10 seconds.
   - *Creative:* The envelope rips open, a `$1,000` meter drops toward `$780` as bills flutter out, or a 10-slice pizza physically spins in and two glowing slices peel out into neighborhood tax jars while the remaining 8 slices stay warm.
3. **4-Layer Depth Stack (Never Empty Canvas or Full-Bleed Photos):** Avoid placing raw full-screen stock photos edge-to-edge or leaving a tiny lone cutout floating in empty void. Build depth with 3–4 stacked layers:
   - **Layer 1 (Background):** Studio luminance surface (`void` `#090C18`, `studio` `#F2F4F8`, `emerald` `#073E29`) + subtle `1px` architectural grid + radial spotlight/ambient glow behind the hero + optional subtle warm texture.
   - **Layer 2 (Hero Subject):** Cutout/isolated real-world asset (`public/assets/...` via `scripts/media/` + `rembg` or `image-generator` + `rembg`) with `filter: drop-shadow(0px 24px 36px rgba(0,0,0,0.55))` and snappy `spring()` physics + gentle idle float (`Math.sin(frame / 24) * 8`).
   - **Layer 3 (Procedural Graphics):** Native React/SVG props that animate per frame and physically interact with Layer 2: glass jars filling with coins/slices, live ticking odometers, `PowerMeter` / paycheck gauges, `CompoundCurve` racers, `TaxCollectorGate`, `3-Lock Vault` padlocks snapping open, animated price tags, `GrowArrow` connectors, `ProofStrikeout` stamps, and callout badges.
   - **Layer 4 (Camera, Typography & Polish):** Subtle continuous camera drift (`slowZoomIn`, `slowZoomOut`, `handheldDrift`), ANYMYN's **4-Typeface `HybridEditorialStack`** (`monument` + `prestige` italic + `authority` + `human` with highlight wipes & underlines, highlighting 1–3 punch words per beat), subtle vignette overlay, and beat-matched impact flashes / scale-punch zooms.
4. **No Dead Frames (Zero-Blank-Frame):** Every scene must be visible at `localFrame = 0`, with an entrance animation, continuous idle/camera motion, and frame-synced sound effects.

---

## 2. Cutout & Asset Strategy (`scripts/media/` + `image-generator` + Code)

- **Prefer Cutouts Over Full Photos:** For hero objects (envelopes, pizza slices, jars, fire trucks, acorns, oak trees, doctor kits, lunchboxes, tacos, umbrellas), use transparent RGBA cutouts (`_cutout.png` via `rembg isnet-general-use` or `scripts/media/`) so objects float cleanly over stylized backgrounds and interact with SVG layers.
- **Keep Queries Short (2–3 Words):** Use clean, concrete terms (`"100 dollar bill"`, `"pepperoni pizza slice"`, `"retro metal lunchbox"`). Avoid abstract phrases (`"inflation economy concept"`).
- **Use Code Instead of Stock When Faster/Cleaner:** Never search stock sites for UI elements, gauges, calendars, counters, glass jars, progress bars, compound curves, arrows, or badges. Render those natively in React/SVG so every property (numbers, fill %, slice angle, lock state, color) can be keyframed per frame.

---

## 3. Remotion Animation Standards (`60 FPS` Physics & Typography)

### Physics & Easing
- **Use `spring()` for Hero & Prop Entrances:** Avoid linear `interpolate()` for object pop-ins, slams, or reactions. Use snappy After Effects-style spring configs (`fps: 60` in `anymyn`) that overshoot slightly and settle cleanly:
  - *Snappy pop:* `{ damping: 12, stiffness: 200, mass: 0.8 }`
  - *Heavy slam:* `{ damping: 15, stiffness: 280, mass: 1.2 }`
  - *Smooth slide:* `{ damping: 18, stiffness: 140, mass: 0.9 }`
- **Continuous Micro-Motion (`<CameraRig>`):** Apply subtle camera movement to the stage wrapper so no frame is ever frozen:
  - `slowZoomIn`: scale `1.00 -> 1.07` over the beat/scene.
  - `slowZoomOut`: scale `1.08 -> 1.00`.
  - `handheldDrift`: `translate(${Math.sin(frame / 36) * 7}px, ${Math.cos(frame / 44) * 5}px) scale(1.03)`.
- **Idle Subject Motion:** Add gentle float (`Math.sin(frame / 24) * 8`) or pulse (`1 + Math.sin(frame / 20) * 0.025`) after the entrance settles.

### Transitions, Typography & Polish
- **Match Transitions to Script Energy:** Use hard cuts for punchlines, `6–10 frame` (`@ 60fps`) soft impact flashes (`ImpactFlash`) for shock reveals/smashes, and scale-punch zooms (`1.0 -> 1.12` over 10 frames @ 60fps) for pivots and time jumps.
- **Preserve ANYMYN's 4-Typeface Kinetic Typography (`HybridEditorialStack`):** Highlight 1–3 punch words per beat (never passive full subtitles) using `monument` (`Bebas Neue`), `prestige` (`Bodoni Moda` italic), `authority` (`Inter`), and `human` (`Dancing Script`) with crisp highlight box wipes and underlines synced `8–12f` ahead of Whisper word timestamps.
- **Depth & Texture:** Apply `drop-shadow(0px 24px 36px rgba(0,0,0,0.55))` to foreground cutouts, radial spotlights behind heroes, and a subtle vignette overlay on the stage.

---

## 4. Sound Design (Frame-Synced Foley via `scripts/sfx_library.py`)

Every major visual event triggers a frame-synced cue from `public/audio/sfx/` via `scripts/sfx_library.py` (`place_sfx` / `place_transition_sfx`), mixed through `scripts/audio_mixer.py` (`smart_mix_hybrid_longform` or `smart_mix_stems`) so voiceover remains crystal clear at **`-13.5 LUFS`** (`Voice-to-Music >= +14 dB`, `Voice-to-SFX >= +10 dB`):

| Visual Event | ANYMYN Studio SFX Cue (`scripts/sfx_library.py`) |
| :--- | :--- |
| Object pops or slides in | `pop` (`soft_wooden_pop`), `whoosh` (`silk_air_whoosh_fast`), `paper` (`warm_paper_glide`) |
| Lock, click, tick, or snap | `thock` (`ceramic_keycap_thock`), `detent` (`braun_rotary_detent`), `split_flap` (`split_flap_double_clack`), `shutter` (`camera_shutter_snap`) |
| Smash, shatter, or shock reveal | `stamp` (`brutalist_sticker_stamp`) + `sub_hit` (`clean_keynote_sub_hit`) or `error_buzz` |
| Money, counter roll, or payoff | `odometer` (`precision_odometer_roll`), `riser_ticks` (`velvet_chart_riser_ticks`), `success_spark` (`emerald_success_spark`), `glass_fifth` (`warm_glass_fifth`) |
| Narrative pivot ("Wait / But") | `whip` (`clean_whip_cut`) or `shimmer_swipe` (`frosted_glass_shimmer_swipe`) |

---

## 5. Step-by-Step Workflow

Whenever creating or upgrading a Remotion composition from a script + Whisper alignment:

1. **Beat Breakdown (1.5–3s Rule):** Split the script into `90–180 frame` (`1.5–3.0s` @ 60fps) visual beats aligned to `voiceover_alignment.json` / `vocal_score.md`.
2. **Visual Direction Plan:** For each beat, define:
   - `surface` (`void`, `studio`, `emerald` — alternate across scenes)
   - `background` (radial spotlight + subtle architectural grid)
   - `cameraMove` (`slowZoomIn`, `slowZoomOut`, `handheldDrift`, `punchZoom`)
   - `subject` (real-world cutout + `entrance` spring + `idle` float)
   - `proceduralOverlay` (interactive React/SVG storytelling prop: `PizzaSliceTransfer`, `PaycheckMeter`, `FillingGlassJar`, `CompoundRaceChart`, `AcornToOakGrow`, `ThreeLockVault`, `RollingCounter`, etc.)
   - `headline` (`HybridEditorialStack` beat locked to Whisper words)
   - `sfx` (array of `{ cue, atSec }` for `build_<topic>_audio.py`)
3. **Build / Reuse Modular Components:** Use `src/kit/longform/motion/` (`<MotionScene>`, `<BackgroundLayer>`, `<CameraRig>`, `<ImpactFlash>`, `<ProceduralBadge>`) + `src/kit/longform/hybrid/` (`<HybridEditorialStack>`, `<HybridCutout>`, `<HybridMaskedCard>`) + `src/kit/longform/essay/` (`<ArcSweep>`, `<GrowArrow>`, `<ProofStrikeout>`). Never dump static cutouts onto empty scenes.
4. **Verify Timing & QA:** Ensure `<Sequence>` blocks align tightly with Whisper narration, zero dead/static frames >3s, `npm run lint` passes (`0`), `audit_longform_stills.py` passes, audio telemetry passes (`-13.5 LUFS`), and `contact_sheet.png` looks rich and varied across every tile.

---

## 6. Anti-Patterns (Never Do These)

- **No Slideshow / Lonely Cutout Edits:** Never show a single static cutout + dashed circle sitting unchanged for `4–15 seconds`.
- **No Linear-Only Motion:** Never use flat linear `interpolate()` for pop-ins, slams, or UI bounces—use `spring()` for physical energy and smooth easing for continuous draws/sweeps.
- **No Stock Photos for UI:** Never fetch a stock photo of a "loading bar," "meter," "calendar," or "chart" when React/SVG can animate it cleanly per frame.
- **No Cluttered Frames:** Keep each beat focused—1 clear visual metaphor (hero cutout + interactive procedural prop) + 1 crisp `HybridEditorialStack` headline + clean negative space around the stage.
