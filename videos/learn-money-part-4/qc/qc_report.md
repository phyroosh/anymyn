# ANYMYN Quality Control & Technical Audit Report
**Project:** `learn-money-part-4`
**Master Render File:** `videos/learn-money-part-4/renders/learn_money_part_4_master.mp4`
**Source Master File:** `/home/phyroosh/anymyn/out/learn-money-part-4-master.mp4`
**Audit Timestamp:** `2026-12-09 07:10:43 UTC`
**Overall Verdict:** **PASS (Approved / Broadcast-Ready)**

---

### 1. Technical Stream Specifications

| Parameter | Specification / Measured Value | Status |
| :--- | :--- | :---: |
| **Video Dimensions** | `1080 × 1920` (9:16 Vertical) | **PASS** |
| **Frame Rate** | `60.0 FPS` (`3924` frames) | **PASS** |
| **Video Codec** | `h264` (`yuv420p`) | **PASS** |
| **Audio Codec** | `aac` (2ch, 48000 Hz) | **PASS** |
| **Duration / Size** | `65.408s` (`124.24 MB`) | **PASS** |

---

### 2. EBU R128 Audio Loudness & Speech Alignment

| Metric | Target Standard | Measured Value | Status |
| :--- | :--- | :--- | :---: |
| **Integrated Loudness** | `-13.5 LUFS` (±0.5 LUFS Shorts target) | `-13.6 LUFS` | **PASS** |
| **Loudness Range (LRA)** | `< 7.0 LU` | `2.6 LU` | **PASS** |
| **True Peak** | `<= -0.5 dBFS` | `-0.50 dBFS` | **PASS** |
| **Whisper Word Alignment** | Real timestamps extracted | `178` words (`speech_end_sec: 63.40s`) | **PASS** |

---

### 3. Visual Inspection (`qc/contact_sheet.png`)

- **Contact Sheet:** `videos/learn-money-part-4/qc/contact_sheet.png` (12 milestone frames, 4×3 grid)
- **Studio Thumbnail:** `studio/control-center/data/thumb_learn-money-part-4.png`
- **Visual Inspection Status:** **CERTIFIED PASS**

---

### 4. ELI10 Script Clarity (`scripts/audit_script.py`)

| Metric | Target | Measured | Status |
| :--- | :--- | :--- | :---: |
| **ELI10 Score** | `>= 75 / 100` | `100 / 100` | **PASS** |
| **Reading Grade** | `<= 5.5` (ideal `<= 4.5`) | `Grade 3.61` | **PASS** |
| **Avg Sentence Length** | `<= 14.0 words` | `8.09 words` | **PASS** |
| **Distinct Numbers** | `<= 6` | `5` | **PASS** |
