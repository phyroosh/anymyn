---
name: real-world-visual-assets
description: Discover, contextually rank, cut out (rembg), and choreograph real-world visual assets (photos, cutouts, products, people, locations, AI fallback) alongside Remotion SVG motion graphics.
metadata:
  tags: images, photos, cutouts, rembg, unsplash, wikimedia, parallax, callouts, remotion
---

# Real-World Visual Assets & Motion Compositing

Use this skill whenever generating or updating a video in `anymyn` so concrete subjects (people, objects, products, brands, locations, settings) are represented by **choreographed real-world visual assets** rather than shapes alone, while preserving all Safe-Zone, Zero-Blank-Frame, Audio, and Typography invariants.

## 1. Decision Rule: Real Asset vs. Pure SVG

For every scene in a storyboard:
- **Use real-world imagery** when narration depicts concrete entities, actions, products, brands, landmarks, or environments (`parallax_composite`, `hero_cutout`, `masked_card`, `split_compare`, `hybrid_photo_svg`).
- **Keep `pure_svg`** for pure numbers/math equations, abstract metaphors without literal photographic subjects, or rapid rhetorical beats where typography is the hero.
- **Never force a bad image:** If real-world sources fail the contextual relevance gate (and AI fallback is unavailable or unwanted), fall back cleanly to `pure_svg` via `SmartHeroSlot`.

## 2. Offline Asset Discovery, Ranking & Cutout Pipeline (`scripts/media/`)

Remotion renders must remain 100% offline and deterministic. Always resolve assets into `public/assets/<topic>/` before rendering:

1. **Author or generate a Scene Visual Brief (`scripts/<topic>_visual_brief.json`):**
   - Describe the **holistic scene meaning** (`visual_intent`), not isolated keywords.
   - E.g. *"A woman is looking at her smartphone while sitting in a coffee shop"* -> `parallax_composite` with `environment_plate` (`cozy coffee shop cafe interior`) + `subject_cutout` (`woman looking at smartphone cafe`, `needs_cutout: true`).
   - For named people/places/products/brands, set `specific_entity` (prioritizes Wikipedia/Wikimedia Commons).
2. **Resolve & prepare assets:**
   ```bash
   uv run --project scripts/media python -m media.cli resolve \
     --brief scripts/<topic>_visual_brief.json \
     --topic <topic> \
     --out-manifest src/<topic>/assetManifest.ts
   ```
   - Sources queried automatically: `local_library` (`assets_inbox/` & `public/assets/library/`) -> `wikimedia` -> `unsplash` (`.env` `UNSPLASH_ACCESS_KEY`) -> `pexels` (if configured) -> `openverse`.
   - Cutouts (`needs_cutout: true`) run locally through `rembg` (`isnet-general-use`), tightly cropped to alpha bounds with subtle edge defringing/feathering.
3. **AI-Generated Photorealistic Fallback (`allow_ai_fallback: true`):**
   - If real search finds no match meeting `min_relevance`, `scripts/media` uses `GEMINI_API_KEY`/`OPENAI_API_KEY` if configured, or writes `assets_inbox/_pending_ai_requests.json`.
   - In Antigravity, invoke the `image-generator` subagent to generate those prompts directly to the requested `target_inbox_path` (`assets_inbox/ai_<asset_id>.png`), then re-run `resolve` to cut out and register them into `src/<topic>/assetManifest.ts`.

## 3. Remotion Motion Compositing (`src/kit/`)

Import shared primitives from `src/kit/` instead of copying raw `<Img>` tags or duplicating SafeZone/Typography boilerplate:

- [`UnifiedSceneRenderer`](file:///home/phyroosh/anymyn/src/kit/scene/UnifiedSceneRenderer.tsx): Combines `SafeZoneContainer` (`1080×1920`, Action Box `X: 90–990`, `Y: 280–1280`), `SmartHeroSlot`, `TypographyStack`, and `SceneTransitionOverlay`.
- [`SmartHeroSlot`](file:///home/phyroosh/anymyn/src/kit/media/SmartHeroSlot.tsx): Dispatches `SCENE_ASSETS[scene.id]` across:
  - [`ParallaxComposite`](file:///home/phyroosh/anymyn/src/kit/media/ParallaxComposite.tsx): 3-plane parallax depth stack (blurred environment plate + midground SVG graphics + foreground cutout breaking frame + word-synced callouts).
  - [`CutoutSubject`](file:///home/phyroosh/anymyn/src/kit/media/CutoutSubject.tsx): Zero-Blank-Frame entrance (`opacity >= 0.84` at `frame=0`), grounded floor shadow, animated contour outline, 3D tilt, and beat emphasis pulse.
  - [`MaskedPhotoCard`](file:///home/phyroosh/anymyn/src/kit/media/MaskedPhotoCard.tsx): `iris_circle` / `diagonal_wipe` / `split_curtain` / `editorial_arch` clip-path reveals, Ken Burns zoom, luminance-matched grading, and registration reticles.
  - [`SplitCompareVisual`](file:///home/phyroosh/anymyn/src/kit/media/SplitCompareVisual.tsx): Side-by-side comparison pairing real photos/cutouts or photo + SVG graphic.
  - [`CalloutOverlay`](file:///home/phyroosh/anymyn/src/kit/media/CalloutOverlay.tsx): Animated SVG elbow leader lines and editorial pills synced to Whisper word frame offsets.
  - Graceful `fallback` prop renders the scene's SVG illustration whenever no real asset is bound.

## 4. Verification Checklist

Before finishing any video using real-world assets:
1. Run `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` (must exit 0, confirming files exist and cutouts have valid RGBA alpha).
2. Run `npm run lint` (`eslint src && tsc` — must exit 0).
3. Run `python3 scripts/audit_<topic>_stills.py` to confirm Safe-Zone (`TopRowStd < 15`, `BotRowStd < 15`) and Zero-Blank-Frame (`HeroStd > 6.5`, `TextStd > 6.5` at `localFrame = 0`).
