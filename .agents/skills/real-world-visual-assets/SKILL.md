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

## 3. Remotion Motion Compositing (`src/theme.ts` + `src/components/motion-graphics/`)

Composite resolved offline assets following **`.agents/skills/remotion-motion-graphics/SKILL.md`**:

- Place still images inside `KenBurns` (slow zoom `1→1.08` + pan, alternating zoom-in/zoom-out between consecutive shots) and rounded cards with theme-matched borders/shadows.
- Place video footage inside `<OffthreadVideo>` (never `<Video>`).
- Stack all scenes inside the 5-layer stack: `BgMesh` → assets → graphics/type (`Entrance`, `WordReveal`, `Counter`, `Spark`) → `Grade` → `Grain` + `Vignette`, wrapped in `SceneExit` for faster exits.
- Unify mismatched photos/stills with `Grade` (and per-asset `filter: "saturate(1.1) contrast(1.08)"` when needed).
- (`src/kit/` is kept strictly as read-only legacy for archived episodes; do not use it in new compositions.)

## 4. Verification Checklist

Before finishing any video using real-world assets:
1. Run `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` (must exit 0, confirming files exist and cutouts have valid RGBA alpha).
2. Run `npm run lint` (`eslint src && tsc` — must exit 0).
3. Extract and visually inspect key rendered frames (`npx remotion still` or `ffmpeg`) per `.agents/skills/remotion-motion-graphics/SKILL.md` to confirm safe-zone placement, clamping, contrast, and layer ordering.
