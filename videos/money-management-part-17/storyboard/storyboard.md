# Creative Director Production Storyboard — `money-management-part-17`
**Title:** The Fake-Sale Trick: Why '50% Off' Still Empties Your Wallet  
**Series:** *Money Management Skills You Need to Know* — Part 17  
**Channel:** `anymyn-finance` | **Format:** `9:16` (`1080×1920` @ `60 FPS`)  
**Audio Master:** `53.56s` Whisper VO (`172` words, `23` pauses) + `1.64s` tail = **`55.20s`** (`3,312` frames)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE (KEY ANCHORS)

| Scene | Window (s) | Frames | Vocal Score & Key Triggers |
|:---|:---|:---|:---|
| **S01** | `0.00–7.63s` | `f0000–f0458` | `[!]See` (0f), `half off` (53f), `50 bucks` (170f), `[▮▮]`, `didn't [!]win` (299f), `[!][S]lost 50` (374f) |
| **S02** | `7.63–12.80s` | `f0458–f0768` | `[P]Picture` (474f/+16f), `[!]$50 [S]jacket` (595f/+137f), `[!]Nobody wants` (679f/+221f) |
| **S03** | `12.80–19.47s` | `f0768–f1168` | `fake [!]$100 sticker` (865f/+97f), `cross it [!]out` (1020f/+252f), `[P]big [!]sale [!]half [!]off` (1090f/+322f) |
| **S04** | `19.47–24.40s` | `f1168–f1464` | `[S]Suddenly [!]your [P]brain cheers` (1184f/+16f), `[!]saved $50` (1303f/+135f), `[P]trick` (1436f/+268f) |
| **S05** | `24.40–31.33s` | `f1464–f1880` | `weren't shopping` (1496f/+32f), `didn't save $50` (1639f/+175f), `[P][!]piggy bank $50 [S]lighter` (1760f/+296f) |
| **S06** | `31.33–40.58s` | `f1880–f2435` | `[P]two fake deals` (1942f/+62f), `10 years` (2056f/+176f), `[P]growing basket` (2189f/+309f), `[S]20,000 bucks` (2347f/+467f) |
| **S07** | `40.58–46.12s` | `f2435–f2767` | `[!]pocket rule` (2524f/+89f), `Cover [!]up` (2640f/+205f), `[!]red sale sticker` (2682f/+247f) |
| **S08** | `46.12–50.55s` | `f2767–f3033` | `Wait a full [!]day` (2782f/+15f), `pay [!]full cash` (2921f/+154f) |
| **S09** | `50.55–55.20s` | `f3033–f3312` | `answer is [!]no` (3071f/+38f), `[P]put it right [P]back` (3130f/+97f) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE
- **THE HOOK (S01, `dark`):** Red `50% OFF` price tag illusion collapses into `-$50 LOST`.
- **THE BRIDGE (S02, `light`):** Concrete `$50` jacket cutout grounded in a normal store.
- **THE TENSION (S03–S05, `accent -> dark -> light`):** Fake `$100` anchor slapped & slashed; brain fooled by `+$50?`; piggy bank actually drains `-$50`.
- **THE CLIMB & REVELATION (S06, `accent`):** Skipping two fake deals/month compounds into `$20,655` over 10 years.
- **THE POCKET RULE & RESOLUTION (S07–S09, `dark -> light -> dark`):** Cover the red sticker -> Wait 24 hours -> Put it back on the shelf.

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT STORYBOARD
- **S01 (`0–458f`, `dark`, `whip_pan_right` @ 448f):** `pure_svg` price tag flip (`50% OFF` -> `-$50 LOST` crimson slam @ `372f`). `localFrame=0` shows `50% OFF` tag & `"HALF OFF?"` headline.
- **S02 (`458–768f`, `light`, `diagonal_slice` @ 756f):** `hero_cutout` jacket + `$50` tag SVG overlay. Peak `"$50 JACKET"` @ `135f`.
- **S03 (`768–1168f`, `accent`, `whip_pan_left` @ 1158f):** `pure_svg` `$100` fake sticker slapped on, bold crimson X slash @ `250f`, `"HALF OFF!"` peak slam @ `320f`.
- **S04 (`1168–1464f`, `dark`, `floor_dive` @ 1452f):** `pure_svg` glowing cyan `+$50?` illusion bubble vs magnifying glass revealing `"FAKE WIN"` @ `266f`.
- **S05 (`1464–1880f`, `light`, `black_hole_iris` @ 1870f):** `hero_cutout` ceramic piggy bank + falling `-$50` coins. Peak `"-$50 LIGHTER"` `hinge_3d` @ `294f`.
- **S06 (`1880–2435f`, `accent`, `epiphany_flash` @ 2425f):** `pure_svg` two crossed red tags turning into glowing `$20,655` emerald/cyan curve. Peak `"$20,655"` `slam` @ `465f`.
- **S07 (`2435–2767f`, `dark`, `diagonal_slice` @ 2755f):** `masked_card` retail rack / sale sticker photo + animated shield sliding across red sticker.
- **S08 (`2767–3033f`, `light`, `z_tumble` @ 3021f):** `hero_cutout` silver stopwatch + `24 HOURS` SVG ring. Peak `"FULL CASH?"` @ `152f`.
- **S09 (`3033–3312f`, `dark`, `resolving_fade` @ 3267f):** `pure_svg` clean rack + `$50` safely glowing inside your pocket + educational disclaimer.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
`S01(dark) --whip_pan_right--> S02(light) --diagonal_slice--> S03(accent) --whip_pan_left--> S04(dark) --floor_dive--> S05(light) --black_hole_iris--> S06(accent) --epiphany_flash--> S07(dark) --diagonal_slice--> S08(light) --z_tumble--> S09(dark) --resolving_fade--> END`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Cutouts/Cards (`scripts/money_management_part_17_visual_brief.json` -> `src/money-management-part-17/assetManifest.ts`):**
  - S02: Jacket cutout (`hero_cutout`)
  - S05: Piggy bank cutout (`hero_cutout`, reusing clean local asset or fetched cutout)
  - S07: Retail sale tag / clothing rack photo (`masked_card`)
  - S08: Silver stopwatch cutout (`hero_cutout`)
- **Curated SFX (`public/audio/sfx/`):** `thock`, `pop`, `error_buzz`, `stamp`, `split_flap`, `rotary`, `spark`, `odometer`, `warm_chime`, `chord_swell`, and transition foleys.
