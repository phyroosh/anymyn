# ANYMYN — Retention Engineering & ELI10 Storytelling Manual (V2)
## Making Tough Topics Effortlessly Fun, Crystal Clear, and Unforgettable in 60 Seconds

> **The Core Rule:**  
> Never confuse smart with boring, and never confuse attention with chaos.  
> Explain tough ideas—finance, brain science, tech, health—so clearly and playfully that **even a curious 10-year-old instantly gets it and smiles.**  
> **The viewer must continuously receive a reason to stay.**  
> Our goal is not to sound like a serious textbook channel. It is to make every single second feel like an exciting *"Ohhh, THAT'S how it works!"* moment.

---

## 1. The Core Philosophy of Retention & ELI10 Engineering

Modern viewers scroll quickly not because they hate learning, but because they hate feeling confused, lectured at, or bored. When a tough concept is turned into a playful, visual story a 10-year-old can picture instantly, viewers stay hooked from second zero to the final word.

In ANYMYN, retention is built on five non-negotiable pillars (detailed in [`eli10_storytelling_playbook.md`](eli10_storytelling_playbook.md)):
1. **Curiosity before explanation:** Never answer a question before making the viewer genuinely care about the answer.
2. **Toy-First, Label-Last:** Build a tangible kid-world toy, snack, game, or mini-character *before* ever dropping an adult label—or skip the adult label completely.
3. **Zero Professor / Lecture Framing:** Never start sentences with *"Behavioral economists call..."*, *"In 1908, psychologists discovered..."*, or *"Follow-up studies show..."*. Keep citations in `research_notes.md` and YouTube descriptions; tell a story in the audio!
4. **The 3-Number Diet:** Never dump a spreadsheet of stats (`75%`, `20%`, `63%`, `23%`) into a 60s Short. Keep spoken scripts to **<= 5 sticky numbers** (hard cap `<= 7` distinct numeric phrases).
5. **The True 10-Year-Old Kitchen-Table Test:** Read it as a cool older friend explaining a crazy trick at the kitchen table. Flesch-Kincaid Grade **`<= 4.5`** (hard gate `<= 5.5`), average **`7–11` words per sentence**, natural contractions (`don't`, `it's`, `you're`), verified deterministically by `python3 scripts/audit_script.py`.

---

## 2. Phase 1 — Understanding the Viewer (Audience Modeling)

Before writing a single line of script, answer these six questions in the project research:

1. **Who is the intended viewer?**  
   A curious 10-year-old (and any busy adult scrolling Shorts after work) with **zero prior knowledge** of finance, neuroscience, economics, or science.
2. **What do they already understand from everyday life?**  
   Snacks, pizza slices, allowance, piggy banks, video games, school hallways, messy bedrooms, lemonade stands, batteries, racing friends.
3. **What sneaky trap or misconception fools almost everyone?**  
   Pinpoint the fun contradiction (e.g., *"Paying five bucks feels free—until four five-dollar monsters knock on Friday"* or *"Trying harder at a game actually makes your brain drop the controller"*).
4. **What Toy or Mini-Character makes the invisible visible?**  
   Pick ONE physical playground metaphor (an invisible mouse eating piggy-bank coins, a megaphone yelling in your brain, a snowball making baby snowballs).
5. **What single pocket rule will they remember tomorrow?**  
   Define one playful, sticky sentence a 10-year-old could tell their best friend at lunch tomorrow.
6. **What boring/serious traps would make them swipe away?**  
   List and delete immediately: academic terms, year-and-professor openers, multi-percentage math lectures, stiff uncontracted phrasing (`"it is"`, `"do not"`), or cluttered text walls.

---

## 3. Phase 2 — Hook Engineering (The First 3 Seconds)

The first three seconds determine whether 70% of viewers stay or swipe.

### What is STRICTLY FORBIDDEN in the Opening:
- ❌ *"Welcome back to the channel."*
- ❌ *"Today we're going to talk about..."*
- ❌ Channel intros, logo stings, or bumper animations.
- ❌ Academic definitions or professor history (*"Inflation is defined as..."*, *"In nineteen oh eight, psychologists discovered..."*).
- ❌ Dry financial/adult framing assuming prior literacy (*"A 401(k) gets taxed at the end..."*).
- ❌ Slow atmospheric b-roll without an immediate visual puzzle.

### The Three Hook Archetypes (ELI10 Edition)
For every video, develop three distinct opening candidates:

| Hook Archetype | Psychological Mechanism | Example |
| :--- | :--- | :--- |
| **A. The "Wait, What?!" Contradiction** | Pairs two everyday images that seem impossible together. | *"Imagine buying a twenty-dollar pizza... and feeling like you spent ZERO dollars."* |
| **B. The Relatable Brain/Life Puzzle** | Calls out a weird everyday moment everyone has felt. | *"Ever try SO hard to fall asleep that your brain throws a midnight party instead?"* |
| **C. The Toy / Mini-Monster Stakes Hook** | Turns a hidden money or brain trap into an instant physical visual. | *"There's an invisible mouse inside your piggy bank taking one tiny bite out of your money every night."* |

### Hook Evaluation Matrix (7 Criteria)
Evaluate the 3 candidates on a 1–5 scale across:
1. **Immediate Comprehension:** Can a viewer grasp the sentence while scrolling casually?
2. **Curiosity Pull:** Does it trigger an involuntary *"Wait, how?"*
3. **Target Audience Relevance:** Does it affect an ordinary person's life?
4. **Visual Potential:** Does it pair with a striking 3D prop or physical action?
5. **Specificity:** Uses concrete numbers/objects rather than vague generalities.
6. **Credibility:** 100% true; zero deceptive sensationalism.
7. **Eventual Payoff:** The video can completely deliver on the opening promise.

Select the winning hook and keep the alternatives recorded in `storyboard.md`.

---

## 4. Phase 3 — Curiosity Architecture & Open Loops

Storytelling is tension and release. ANYMYN structures scripts around the universal rhythm:

$$\text{QUESTION} \longrightarrow \text{DEMONSTRATION} \longrightarrow \text{EXPLANATION} \longrightarrow \text{CONSEQUENCE} \longrightarrow \text{NEW QUESTION} \longrightarrow \text{PAYOFF}$$

### Open Loop Management:
- **What is an Open Loop?** An intriguing question or tension introduced before its answer is revealed.
- **Rule of 1–2:** Maintain a maximum of **1 or 2 open loops** simultaneously. Too many loops create confusion; zero loops eliminate suspense.
- **Mandatory Closure:** Every single open loop introduced **must receive a complete, satisfying answer** before the video ends.
- **No Stall Tactics:** Never postpone answers merely to drag out watch time. Give early micro-answers, then deepen the stakes.

---

## 5. Phase 4 — Narrative Progression & Micro-Payoffs

Divide the video into distinct **narrative beats** (typically 6–10 beats per 60-second video).

Every beat must deliver at least one of the **Seven Value Deliverables**:
1. A new, useful piece of information.
2. A physical visual demonstration.
3. A surprising, counter-intuitive comparison.
4. A concrete, relatable example.
5. A widespread misconception corrected.
6. An important financial consequence revealed.
7. A satisfying answer to an earlier question.

### Pacing Rules:
- **Lean Duration:** Choose the shortest duration that communicates the idea properly. Never stretch a 45-second explanation into a 70-second video with repetitive phrasing.
- **Purposeful Visual Beats:** A visual beat is not a random flashy cut every 1.5 seconds. A visual beat is a meaningful change:
  - An object transformation (e.g. basket items ghosting out).
  - A camera drift or scale shift.
  - A dramatic numerical reveal ($100 ➔ $180.61).
  - A physical balance tilt.
  - An intentional moment of pause and stillness.

---

## 6. Phase 5 — Retention-First ELI10 Scriptwriting

Write for the human ear at a kitchen table—never for a printed essay or serious documentary. Follow [`eli10_storytelling_playbook.md`](eli10_storytelling_playbook.md) strictly:

### Scriptwriting Standards:
- **Toy-First, Label-Last:** Build a physical toy, game, snack, or mini-character (`pizza slices`, `five hundred lemonade stands`, `two hands on a controller`, `an invisible mouse in your piggy bank`) *before* naming any adult concept—or skip the adult word entirely.
- **Zero Textbook / Study Attribution:** Never open or defend a beat with `"behavioral economists call..."`, `"in nineteen oh eight, psychologists discovered..."`, or `"follow-up studies show..."`. Put citations in `research_notes.md` and `youtube_metadata.json`.
- **The 3-Number Diet:** Keep the entire 60s script to **<= 5 sticky numbers** (hard gate `<= 7` distinct numeric phrases, `<= 2` percentage claims). Turn raw decimals (`75%`, `23%`, `63%`) into vivid human ratios (`almost all`, `four out of five`, `more than half`) unless one hero number is the climax.
- **Kitchen-Table Voice:** Target **Flesch-Kincaid Grade <= 4.5** (`<= 5.5` hard cap), **`7–11` words per sentence**, natural contractions (`don't`, `it's`, `you're`, `that's`), and conversational reaction bridges (`"Wait—why?"`, `"Sounds awesome, right? Nope."`, `"Here's the sneaky part."`).
- **Spoken Numerical Formatting:** All numbers must be written as spoken words for clean TTS narration:
  - *Say:* `twenty bucks` or `twenty dollars`, not `$20`.
  - *Say:* `four out of five`, not `4/5`.
- **The Pruning Rule:** Read every sentence aloud to an imaginary 10-year-old. If a sentence feels stiff, boring, or textbook-like, **rewrite it with a physical toy or delete it**.

---

## 7. Phase 6 — Visual Retention Engineering

The visual design is not background decoration; it is the physical proof of the argument.

### Permanent Visual Invariants:
- **Ivory Grid Studio:** Permanent warm ivory wall (`#F3EFE5`), soft radial key spotlight (`#FAF7F0`), and warm cream floor (`#E9DFC9`) with perspective grid lines compressing toward the horizon.
- **Cardless Physical Metaphors:** Tangible dimensional objects (banknotes, wicker baskets, brass scales, sculptural medallions) rather than generic UI cards or floating data boxes.
- **Monumental Typography & Generous Negative Space:** High-contrast serif headlines (60px–80px), crisp hierarchy, and generous breathing room. Zero mobile clutter.
- **ONE SHOT. ONE VISUAL IDEA. ONE CLEAR FOCUS (Permanent Principle):** Every shot communicates its core message through visual composition and physical motion. Never assume every object needs a label, every animation needs text on screen, or empty space must be filled.
- **Strict On-Screen Text Budget (Default Per Shot):**
  - **Maximum 1 primary headline OR one important phrase.**
  - **Zero or 1 important numerical reveal** (only when genuinely useful).
  - **Zero additional text is often better than one unnecessary label.**
- **Mandatory Elimination of Redundant Elements:**
  - *No repeated editorial labels:* Prohibit chapter identifiers, scene titles, or technical uppercase badges (e.g. `THE TWO UNBUFFERED TRAPS`).
  - *No object annotations:* Stop placing micro-labels on physical props (coins, weights, pans, cylinders, pedestals). The prop's design, movement, and narration convey its identity.
  - *No repeating explanations:* Never echo the headline in a subtitle. Never display paragraphs that duplicate the voiceover.
  - *No decorative footers:* Eliminate bottom subtitles, technical notes, and filler captions.
- **The Visual Redundancy Test (5 Mandatory Questions):**
  Before adding any text to a scene, ask:
  1. *Does this text communicate information that the visual cannot?*
  2. *Is it necessary for the viewer to understand the shot?*
  3. *Is the same information already spoken in the narration?*
  4. *Is it repeating the main headline?*
  5. *Would removing it make the composition clearer?*
  If it fails, remove the text immediately.
- **Visual Communication Over Labels:**
  - Animate physical position, downward drops, or compression rather than writing explanations.
  - Show absence visually rather than attaching warning labels.
  - Differentiate competing financial paths with distinct physical objects, materials, and colors.
  - Reveal one important number at the right moment; let audio provide context.
- **Audio Division of Responsibilities:**
  - *Voiceover:* Explains the concept, context, details, and financial reasoning.
  - *Visuals:* Demonstrate the concept and create emotional/intellectual connection.
  - *Typography:* Emphasizes only the single most important idea or number. Never make the viewer read the voiceover while listening to it.

### For Every Visual Beat, Answer:
1. *What should the viewer look at?* (Single unambiguous focal point).
2. *What should change visually?* (Motion, transform, or reveal).
3. *What should the viewer understand?* (The concept linked to the visual).
4. *What curiosity does this visual create?* (The pull into the next beat).
5. *What is the visual payoff?* (The satisfying resolution).
6. *Why should they continue watching?* (The unanswered tension).

### Progressive Disclosure:
Never dump an entire chart or formula on screen at once. Reveal in stages:
1. Show the starting baseline.
2. Show the change taking place.
3. Reveal the unexpected consequence.

---

## 8. Phase 7 — The Retention Map (`retention_map.md`)

For every new production, author a dedicated `retention_map.md` in `videos/<video-slug>/retention_map.md` using `retention_map_template.md`.

It tracks:
- Beat # & Timestamp.
- Exact Spoken Narration.
- Viewer Question.
- Information Delivered.
- Visual Action & Prop Dynamics.
- Attention Mechanism.
- Micro-Payoff.
- Next Curiosity.
- Sound Design & Audio FX.
- Open Loop Status (Opened vs Closed).

---

## 9. Phase 8 — Voiceover Synthesis Gate (Automated Gemini TTS + Whisper Master)

Retention & ELI10 engineering operates **before** voiceover generation:

```text
Research & Decimal Math ➔ Phase 2B ELI10 Toy Translation Table
➔ 3 Hook Candidates ➔ ELI10 Story Script ➔ Retention Map
➔ Automated ELI10 Gate (scripts/audit_script.py PASS) + USA Localization Audit
➔ Clean Spoken Script (voiceover/elevenlabs_script.txt, Contractions + Numbers Spelled Out)
➔ Automated Gemini 3.8 Flash TTS (scripts/generate_gemini_tts.py)
➔ Whisper Alignment + Creative Director Visual Blueprint
```

Once voiceover audio is generated (or manually uploaded):
- The actual spoken rhythm becomes the **timing source of truth**.
- Beat timestamps in `retention_map.md` and Remotion 60 FPS frame durations lock onto Whisper timestamps (`extract_whisper_alignment.py`).

---

## 10. Phase 9 — The ELI10 & Retention Quality Gate (Automated + Rubric $\ge 4$)

Before generating voiceover audio, you MUST pass BOTH:
1. **Deterministic ELI10 Script Audit (Mandatory Exit Code 0):**
   ```bash
   python3 scripts/audit_script.py videos/<slug>/script/script.md
   ```
   Verifies Flesch-Kincaid Grade `<= 5.5` (ideal `<= 4.5`), short punchy sentences, zero serious-YT/textbook attributions, zero unexplained jargon, low number density (`<= 7` numeric phrases), natural contractions, and concrete toy/analogy grounding.
2. **9-Category Editorial Rubric (Every category $\ge 4 / 5$):**

| Category | Passing Standard ($\ge 4$) |
| :--- | :--- |
| **1. Opening Strength** | Hook creates an instant *"Wait, what?!"* visual puzzle within 3 seconds; zero fluff or textbook definitions. |
| **2. True 10-Yr-Old Clarity (ELI10)** | Explained with a playful toy/story/mini-character first; zero boring lecture tone or unexplained adult jargon. |
| **3. Curiosity Pull** | Every beat naturally pulls the viewer into the next beat via cause-and-effect play. |
| **4. Beat Progression** | Every single beat advances the toy/story or delivers a concrete surprise. Zero padding. |
| **5. Visual Novelty** | Scene transitions, toy transformations, or scale shifts refresh attention organically. |
| **6. Information & Number Discipline** | Passes the 3-Number Diet (`<= 5–7` sticky numbers total, `<= 2` percentages); zero spreadsheet dumping. |
| **7. Payoff Satisfaction** | Completely resolves every open loop and ends with a sticky, shareable Playground Pocket Rule. |
| **8. Credibility & Accuracy** | 100% grounded in primary sources & Python `Decimal` math in `research/` (zero clickbait lies). |
| **9. Visual Noise & Redundancy Elimination** | Strict text budget ($\le 1$ headline, $\le 1$ number), zero object tags, zero repeating subtitles, passes 5-question test. |

**Rule:** If `audit_script.py` fails OR any rubric category scores below 4, rewrite the script using [`eli10_storytelling_playbook.md`](eli10_storytelling_playbook.md) before proceeding to voiceover generation.

---

## 11. Phase 10 — Platform-Specific Optimization

### YouTube Shorts:
- **New August 24, 2026 Measurement:** YouTube counts a view when playback begins. Compare *Engaged Views* and *Stayed-to-Watch Rate* alongside Average View Duration (AVD) and Average Percentage Viewed (APV) to evaluate genuine hook performance.
- Focus on minimizing the first 3-second swipe rate and creating strong rewatch moments.

### Instagram Reels:
- Measure *Shares / Sends per Reach*. Financial content succeeds on Reels when viewers share it as an actionable insight or eye-opening realization with friends.
- Optimize for high save rates and clean mobile typography within safe margins.

### TikTok:
- Optimize for completion rate and rapid narrative velocity. The first 1.5 seconds must present an immediate visual or conceptual pattern interrupt.

---

## 12. Phase 11 — Post-Publication Learning & Controlled Experimentation

To ensure continuous improvement:
1. Use `analytics/retention_review_template.md` to analyze completed videos once published analytics are provided by the user.
2. **Single-Variable Experimentation:** When testing improvements across consecutive videos, vary only **one major variable** at a time:
   - Hook archetype (Contradiction vs Concrete-Stakes).
   - Video duration (45s vs 60s vs 75s).
   - Visual pace (frequent object morphing vs held focus).
   - Ending payoff style.
3. Record findings in `analytics/` and feed validated lessons directly into future scriptwriting.
