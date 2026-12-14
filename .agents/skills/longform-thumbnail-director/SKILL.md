---
name: longform-thumbnail-director
description: >-
  VidIQ-backed YouTube 16:9 Thumbnail Director for ANYMYN Long-Form videos
  (1280x720 PNG/JPG < 2 MB). Applies VidIQ breakout CTR research (human face or
  focal anchor, 3-element rule, 3-5 bold complementary words, high tonal contrast,
  160px mobile squint legibility, bottom-right timestamp safe zone) paired with
  image-generator cutouts + Remotion ThumbnailStage rendering and audit_thumbnail.py.
metadata:
  version: "1.0"
  project: "ANYMYN"
  format: "youtube-thumbnail-1280x720"
  tags: thumbnail, vidiq, ctr, longform, 16x9, youtube, remotion, rembg, image-generator
---

# ANYMYN Long-Form Thumbnail Director (`1280×720` High-CTR System)

Use this skill for **every** 16:9 Long-Form video in `anymyn` before QC certification and YouTube upload. Auto-extracted video frames look flat and lose clicks on the YouTube home feed; every long-form episode requires a dedicated, custom, mobile-first thumbnail saved at `videos/<slug>/qc/thumbnail.png` (or `.jpg`).

---

## 1. VidIQ Research & High-CTR Benchmarks (Grounded Standards)

Design every thumbnail around data-backed click psychology rather than guesswork:

1. **CTR Reality & Mobile-First Rule:**
   - Baseline YouTube CTR averages **3–4%**; healthy breakout long-form targets **5–7%+**.
   - Over **70% of YouTube viewing happens on mobile**, where thumbnails shrink to ~**160 px wide**. If the focal subject and hook text fail a 1-second **Squint Test** at 160 px, simplify and scale up.
2. **Human Face Anchor (70–80% Breakout Pattern):**
   - **70–80%** of top-performing breakout thumbnails feature a clear, well-lit, expressive **human face** looking toward the viewer or the visual proof.
   - **Subtlety Beats Cartoon Screams:** Only **~5% (1 in 20)** breakout thumbnails use exaggerated wide-eyed screaming faces. Authentic curiosity, quiet shock, worried realization, or sharp intrigue builds higher trust and CTR.
   - When a topic uses a pure hero metaphor (e.g., melting cash vault), pair a relatable human expression with the unmistakable object prop rather than tiny icons.
3. **The Three-Elements Rule & One Clear Idea:**
   - A thumbnail communicates **one single tension/curiosity gap** in under half a second — never three competing sub-stories.
   - Strictly cap the canvas at **3 visual anchors** arranged along the **Rule of Thirds**:
     1. **Focal Subject (~1/3 frame):** Expressive studio-lit portrait or sculpted focal object with crisp edge separation (warm key light + subtle rim glow).
     2. **Contrast Prop / Visual Proof (opposite third):** Tangible visual tension (e.g., shrinking `$100` glass box vs glowing `$227K` curve, credit-card trap, stacked jars).
     3. **Hook Text (3–5 Words Max):** Median breakout text length on VidIQ is **3–5 bold words**. Zero small paragraphs, zero thin scripts, zero clutter.
4. **Never Repeat the Title (Curiosity Complement Loop):**
   - Repeating the video title word-for-word on the thumbnail wastes prime billboard space.
   - **Title + Thumbnail Split Job:** The **thumbnail** creates instant emotional tension in **3–4 bold words max** (`WHY CASH MELTS` or `$227K SNOWBALL`), while the **hook-first `< 60`-char US/UK title** (`Why Safe Bank Cash Quietly Shrinks Every Year`) delivers the curiosity gap without repeating thumbnail words. Use the paired `titleAngles[].thumbnailHook` generated in `videos/<slug>/youtube_metadata.json`.
5. **High Tonal Contrast Over Neon Noise (89% Rule):**
   - Roughly **89%** of breakout thumbnails combine a clear subject with strong foreground-vs-background contrast.
   - Always use [`ThumbnailStage`](file:///home/phyroosh/anymyn/src/kit/longform/ThumbnailStage.tsx) (`surface="dark"`, `#080808`–`#0B0D12` studio void + `#00E5FF` / `#FF3B30` / `#22A06B` accent glow): expressive studio portrait cutout on one third, bold 3–5 word `monument` curiosity hook, and two high-contrast real-cutout proof cards (`$1,000 → $780`, `4 BUCKETS`, etc.) cleanly clear of the bottom-right duration clock (`X: 1020–1280, Y: 600–720`). (Avoid dry academic text-only thumbnails; `EssayThumbnailStage` is reserved only for pure math topics.)
6. **YouTube Technical Contract & Bottom-Right Timestamp Safe Zone:**
   - **Dimensions:** Exactly **`1280 × 720`** (`16:9` widescreen), **strictly `< 2 MB`** (`<= 2,000,000` bytes safety margin below YouTube's 2,097,152-byte cap).
   - **Timestamp Exclusion Zone:** YouTube covers the **bottom-right corner** (`X: 1020–1280`, `Y: 600–720` on `1280×720`) with the black duration badge (`5:36`). Never put faces, eyes, crucial numbers, or bottom text lines there. Keep key eyes/focal text in the upper two-thirds.

---

## 2. Production Workflow (`image-generator` + `ThumbnailStage` + `audit_thumbnail.py`)

### Step 1 — Brainstorm 3 One-Idea Hooks & Pick the Winner
Before generating art, draft 3 distinct concepts in `videos/<slug>/storyboard/thumbnail_brief.md` (or in your working notes) confirming:
- Zero overlap with the YouTube **title** (no `"Part 1"`, `"Long-Form"`, or verbatim title repetition).
- **Hook text <= 4 words** (large condensed display type).
- Optional **Test & Compare A/B variants** (save alt variants to `videos/<slug>/qc/thumbnail_v2.png` when iterating).

### Step 2 — Generate & Cut Out Hero Visuals Offline
1. Use the `image-generator` subagent (or verified `scripts/media` cutout) to produce a crisp, studio-lit portrait or focal hero prop against a flat neutral/charcoal backdrop (`no text, no watermarks`).
   - Save raw asset under `public/assets/<topic>/thumb_host_raw.png` (or `thumb_prop_raw.png`).
2. Remove the background cleanly offline with `rembg` (`scripts/media` virtualenv):
   ```bash
   uv run --project scripts/media python -c "
   from PIL import Image
   from rembg import remove, new_session
   import io
   data = open('public/assets/<topic>/thumb_host_raw.png', 'rb').read()
   out = remove(data, session=new_session('isnet-general-use'))
   im = Image.open(io.BytesIO(out)).convert('RGBA')
   bbox = im.getbbox()
   if bbox: im = im.crop(bbox)
   im.save('public/assets/<topic>/thumb_host_cutout.png')
   "
   ```

### Step 3 — Compose `1280×720` in Remotion (`ThumbnailStage` + `<Still>`)
Do **NOT** rely on AI image generators to spell text cleanly or respect YouTube's bottom-right timestamp box. Compose text, contrast glow, cutout outline, arrows/props, and layout deterministically in Remotion:
1. Create `src/<topic>/Thumbnail.tsx` wrapping [`ThumbnailStage`](file:///home/phyroosh/anymyn/src/kit/longform/ThumbnailStage.tsx).
2. Register `<Still id="<CompositionId>Thumb" component={...} width={1280} height={720} />` in `src/Root.tsx`.
3. Render crisp still PNG:
   ```bash
   npx remotion still <CompositionId>Thumb videos/<slug>/qc/thumbnail.png --gl=angle
   ```

### Step 4 — Deterministic Audit, Mobile Preview & Studio Registration
Run [`scripts/audit_thumbnail.py`](file:///home/phyroosh/anymyn/scripts/audit_thumbnail.py):
```bash
python3 scripts/audit_thumbnail.py videos/<slug>/qc/thumbnail.png --slug <slug> --register
```
What this verifies and performs automatically:
- Asserts `1280 × 720` (`16:9` widescreen) and file size **`< 2,000,000` bytes** (optimizing palette/JPEG fallback only if needed while preserving resolution).
- Measures focal contrast and checks the bottom-right timestamp safe zone (`X >= 1020, Y >= 600`) for clutter.
- Generates `videos/<slug>/qc/thumbnail_mobile_preview.png` (`1280×720` + true **`160×90`** mobile feed squint strip).
- With `--register --slug <slug>`, syncs `studio/control-center/data/thumb_<slug>.png` and saves `custom_thumbnail_path` in SQLite (`project_meta`) so both the Localhost Studio UI and `POST /api/youtube/upload/:slug` upload the custom thumbnail automatically.

### Step 5 — Multimodal Squint Inspection (Mandatory)
Inspect **both** `videos/<slug>/qc/thumbnail.png` and `videos/<slug>/qc/thumbnail_mobile_preview.png` via `read_file`:
- Can you grasp the single curiosity hook in `< 1 second` on the tiny 160 px tile?
- Is the text readable without squinting, distinct from the video title, and completely clear of the bottom-right duration clock?
- If anything looks cramped, low-contrast, or generic, iterate on `src/<topic>/Thumbnail.tsx`, re-render, and re-audit before shipping.
