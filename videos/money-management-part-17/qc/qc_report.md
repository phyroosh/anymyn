# ANYMYN Quality Control & Technical Audit Report
**Project:** `money-management-part-17`
**Master Render File:** `videos/money-management-part-17/renders/money_management_part_17_master.mp4`
**Source Master File:** `/home/phyroosh/anymyn/out/money-management-part-17-master.mp4`
**Audit Timestamp:** `2026-12-10 06:50:36 UTC`
**Overall Verdict:** **PASS (Approved / Broadcast-Ready)**

---

### 1. Technical Stream Specifications

| Parameter | Specification / Measured Value | Status |
| :--- | :--- | :---: |
| **Video Dimensions** | `1080 × 1920` (9:16 Vertical) | **PASS** |
| **Frame Rate** | `60.0 FPS` (`3312` frames) | **PASS** |
| **Video Codec** | `h264` (`yuv420p`) | **PASS** |
| **Audio Codec** | `aac` (2ch, 48000 Hz) | **PASS** |
| **Duration / Size** | `55.211s` (`10.95 MB`) | **PASS** |

---

### 2. EBU R128 Audio Loudness & Speech Alignment

| Metric | Target Standard | Measured Value | Status |
| :--- | :--- | :--- | :---: |
| **Integrated Loudness** | `-13.5 LUFS` (±0.5 LUFS Shorts target) | `-14.0 LUFS` | **PASS** |
| **Loudness Range (LRA)** | `< 7.0 LU` | `2.1 LU` | **PASS** |
| **True Peak** | `<= -0.5 dBFS` | `-0.50 dBFS` | **PASS** |
| **Whisper Word Alignment** | Real timestamps extracted | `172` words (`speech_end_sec: 53.30s`) | **PASS** |

---

### 3. Visual Inspection (`qc/contact_sheet.png`)

- **Contact Sheet:** `videos/money-management-part-17/qc/contact_sheet.png` (12 milestone frames, 4×3 grid)
- **Studio Thumbnail:** `studio/control-center/data/thumb_money-management-part-17.png`
- **Visual Inspection Status:** **CERTIFIED PASS**

---

### 4. ELI10 Script Clarity (`scripts/audit_script.py`)

| Metric | Target | Measured | Status |
| :--- | :--- | :--- | :---: |
| **ELI10 Score** | `>= 75 / 100` | `100 / 100` | **PASS** |
| **Reading Grade** | `<= 5.5` (ideal `<= 4.5`) | `Grade 3.64` | **PASS** |
| **Avg Sentence Length** | `<= 14.0 words` | `9.61 words` | **PASS** |
| **Distinct Numbers** | `<= 6` | `6` | **PASS** |
