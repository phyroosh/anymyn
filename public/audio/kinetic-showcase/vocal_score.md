# PHASE 0 — REAL WHISPER AUDIO ALIGNMENT & VOCAL SCORE

- **Audio Source:** `/home/phyroosh/anymyn/public/audio/kinetic-showcase/voiceover_gemini_original.mp3`
- **Model:** `openai-whisper-small-word-timestamps`
- **FPS:** `60` | **Audio Duration:** `17.200s` (`1032` frames)
- **Total Spoken Words:** `39` | **Speech End:** `16.600s`
- **Detected Breath Pauses (>=200ms):** `8` | **Emphasis RMS Threshold:** `-20.4 dBFS`

## Annotated Vocal Score (Temporal Skeleton)

```text
[!]When [P][S]tension [S]heats up, [▮] it [S]shatters [S]right [P][S]through [P]the [S]silence.[~] [▮▮]
[P][!]Two [S][!]ideas collide [S][!]and [P][!]the [P][S]punchline [S][!]slams home.[~] [▮▮▮]
Hold [P][!]the rhythm, [▮▮] let [P]the shape shift, [▮▮] and flip [P]the frame.[~] [▮▮]
Every [P]beat [S]strikes, [▮▮] [S]scatters [P][!]the [!]noise, [▮▮] and [S]lands with clarity.[~]
```

## Breath Pause Transition Windows (`>= 200ms`)

| After Word | Before Word | Start–End (s) | Frame Window | Gap (ms) | Marker |
|:---|:---|:---|:---|:---:|:---:|
| up, | it | 1.200s – 1.520s | f0072 – f0091 | 320ms | `[▮]` |
| silence. | Two | 3.740s – 4.140s | f0224 – f0248 | 400ms | `[▮▮]` |
| home. | Hold | 7.520s – 8.320s | f0451 – f0499 | 800ms | `[▮▮▮]` |
| rhythm, | let | 9.000s – 9.480s | f0540 – f0569 | 480ms | `[▮▮]` |
| shift, | and | 10.600s – 11.080s | f0636 – f0665 | 480ms | `[▮▮]` |
| frame. | Every | 12.040s – 12.620s | f0722 – f0757 | 580ms | `[▮▮]` |
| strikes, | scatters | 13.520s – 13.980s | f0811 – f0839 | 460ms | `[▮▮]` |
| noise, | and | 14.880s – 15.340s | f0893 – f0920 | 460ms | `[▮▮]` |

## Word-Level Timestamp & Acoustic Table

| # | Word | Start–End (s) | Frames | RMS (dBFS) | Markers | Pause After |
|---:|:---|:---|:---|---:|:---|---:|
| 1 | When | 0.000s – 0.140s | f0000–f0008 | -17.8 | [!] | - |
| 2 | tension | 0.140s – 0.560s | f0008–f0034 | -24.6 | [P] [S] | - |
| 3 | heats | 0.560s – 0.900s | f0034–f0054 | -22.3 | [S] | - |
| 4 | up, | 0.900s – 1.200s | f0054–f0072 | -28.7 | - | 320ms [▮] |
| 5 | it | 1.520s – 1.600s | f0091–f0096 | -22.4 | - | - |
| 6 | shatters | 1.600s – 2.180s | f0096–f0131 | -21.3 | [S] | - |
| 7 | right | 2.180s – 2.600s | f0131–f0156 | -21.0 | [S] | - |
| 8 | through | 2.600s – 3.020s | f0156–f0181 | -27.8 | [P] [S] | - |
| 9 | the | 3.020s – 3.260s | f0181–f0196 | -20.9 | [P] | - |
| 10 | silence. | 3.260s – 3.740s | f0196–f0224 | -27.2 | [S] [~] | 400ms [▮▮] |
| 11 | Two | 4.140s – 4.320s | f0248–f0259 | -18.0 | [P] [!] | - |
| 12 | ideas | 4.320s – 4.740s | f0259–f0284 | -19.5 | [S] [!] | - |
| 13 | collide | 4.740s – 5.100s | f0284–f0306 | -20.5 | - | - |
| 14 | and | 5.100s – 5.660s | f0306–f0340 | -20.2 | [S] [!] | - |
| 15 | the | 5.660s – 5.760s | f0340–f0346 | -19.6 | [P] [!] | - |
| 16 | punchline | 5.760s – 6.400s | f0346–f0384 | -20.8 | [P] [S] | - |
| 17 | slams | 6.400s – 7.160s | f0384–f0430 | -20.4 | [S] [!] | - |
| 18 | home. | 7.160s – 7.520s | f0430–f0451 | -25.8 | [~] | 800ms [▮▮▮] |
| 19 | Hold | 8.320s – 8.580s | f0499–f0515 | -24.0 | - | - |
| 20 | the | 8.580s – 8.740s | f0515–f0524 | -18.3 | [P] [!] | - |
| 21 | rhythm, | 8.740s – 9.000s | f0524–f0540 | -20.5 | - | 480ms [▮▮] |
| 22 | let | 9.480s – 9.740s | f0569–f0584 | -23.4 | - | - |
| 23 | the | 9.740s – 9.920s | f0584–f0595 | -27.0 | [P] | - |
| 24 | shape | 9.920s – 10.200s | f0595–f0612 | -22.9 | - | - |
| 25 | shift, | 10.200s – 10.600s | f0612–f0636 | -22.6 | - | 480ms [▮▮] |
| 26 | and | 11.080s – 11.140s | f0665–f0668 | -25.2 | - | - |
| 27 | flip | 11.140s – 11.460s | f0668–f0688 | -23.9 | - | - |
| 28 | the | 11.460s – 11.720s | f0688–f0703 | -23.9 | [P] | - |
| 29 | frame. | 11.720s – 12.040s | f0703–f0722 | -22.6 | [~] | 580ms [▮▮] |
| 30 | Every | 12.620s – 12.880s | f0757–f0773 | -21.7 | - | - |
| 31 | beat | 12.880s – 13.100s | f0773–f0786 | -23.8 | [P] | - |
| 32 | strikes, | 13.100s – 13.520s | f0786–f0811 | -22.7 | [S] | 460ms [▮▮] |
| 33 | scatters | 13.980s – 14.540s | f0839–f0872 | -21.2 | [S] | - |
| 34 | the | 14.540s – 14.640s | f0872–f0878 | -19.1 | [P] [!] | - |
| 35 | noise, | 14.640s – 14.880s | f0878–f0893 | -17.9 | [!] | 460ms [▮▮] |
| 36 | and | 15.340s – 15.420s | f0920–f0925 | -25.3 | - | - |
| 37 | lands | 15.420s – 15.840s | f0925–f0950 | -21.5 | [S] | - |
| 38 | with | 15.840s – 16.200s | f0950–f0972 | -25.2 | - | - |
| 39 | clarity. | 16.200s – 16.600s | f0972–f0996 | -23.0 | [~] | - |
