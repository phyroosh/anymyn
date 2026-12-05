# ANYMYN Retention Map Template (ELI10 Edition)

**Video Title:** [Title of the Video]  
**Video Slug:** [e.g. `the-snowball-trick`]  
**Target Duration:** [e.g. 50.0s – 65.0s] (Provisional ➔ Locked to Gemini TTS + Whisper audio)  
**Intended Viewer:** [Curious 10-year-old (zero prior finance/brain/tech background)]  
**Kid-World Toy / Mini-Character:** [e.g. A tiny snowball rolling downhill making baby snowballs that make giant snowballs]  
**Core Sneaky Truth:** [What everyday surprise makes viewers say "Ohhh, THAT'S how it works!"?]  
**Primary Hook Archetype:** ["Wait, What?!" Contradiction / Relatable Brain Puzzle / Toy Stakes]  

---

## 1. The 9-Column Retention Beat Ledger

*Rule: Every beat plays out the toy/story visually. Zero textbook attributions, zero spreadsheet dumps (`<= 5–7` sticky numbers total), natural contractions, and kitchen-table spoken English.*

| Beat # | Timestamp (Prov / Actual) | Spoken Narration Segment | Viewer Question (Curiosity) | Toy / Story Meaning | Visual Action / Prop Transformation | Attention Mechanism (Why stay?) | Micro-Payoff (What satisfies?) | Next Curiosity (Open loop into next beat) | Sound Design / Audio FX |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | `0.0s – 4.0s`<br/>*(0–240f)* | *"How can one tiny snowball knock down an entire house?"* | *"Wait—how could a tiny snowball get THAT big?"* | Instant impossible visual puzzle (the compounding engine). | One tiny white snowball sits alone at the top of a dark snowy slope, glowing crisp white. | Instant impossible scale contrast. | Viewer immediately pictures the tiny snowball vs giant house. | *"Wait, it starts small—so why does everyone quit?"* | Soft snowy wind chime + tiny snowball plop. |
| **02** | `4.0s – 14.0s`<br/>*(240–840f)* | *"When you push it down a hill, almost nothing happens at first. It barely picks up snow. Most kids get bored and kick it over."* | *"If nothing happens at first, why keep rolling it?"* | Validates why saving or practicing early feels super slow. | Snowball rolls slowly across clean studio floor, picking up just a tiny crust of snow. | Relatable impatience; everyone hates waiting when nothing looks big yet. | Honest validation: yeah, the start really IS boringly slow! | *"So when does the magic happen?"* | Quiet rolling crunch + gentle tick. |
| **03** | `14.0s – 28.0s`<br/>*(840–1680f)* | *"Here's the sneaky trick. Every bit of snow it picks up... starts grabbing MORE snow on its own. Your dollar makes baby dollars. Then those baby dollars make their own baby dollars."* | *"Wait—my dollars make baby dollars?!"* | Turns "interest on interest" into living baby-dollar helpers. | Snowball splits/sprouts glowing USD coin-snowballs rolling forward in a playful chain reaction. | Visualizes invisible math as playful helpers multiplying. | Instant "Ohhh!" moment—you don't do all the pushing! | *"How big does that actually get if you wait?"* | Playful ascending pops as baby snowballs multiply. |
| **04** | `28.0s – 43.0s`<br/>*(1680–2580f)* | *"Wait long enough, and in the last stretch alone, the snowball picks up more snow than the whole trip before it. One hundred bucks turns into nearly two thousand—just by sitting there."* | *"Whoa, how did one hundred turn into two thousand?!"* | Delivers the ONE big hero payoff number without drowning in percentages. | Monumental snowball swells effortlessly to giant scale as `$100` rolls into `$1,745` (`114px` type). | Climax scale shock + clean 1-to-1 number jump. | Resolves the opening puzzle with crystal-clear proof. | *"Wait—how do I not mess this up?"* | Resonant warm brass swell + clean chime. |
| **05** | `43.0s – 52.0s`<br/>*(2580–3120f)* | *"Grown-ups call this compound growth. Here's the pocket rule: start your snowball early... and don't kick it while it's tiny."* | *"What's the easy rule I remember?"* | Label-last reveal + memorable Playground Pocket Rule. | Giant snowball settles cleanly beside a warm medallion seal; compliant `24px` educational disclaimer below. | Sticky playground rule anyone can repeat at lunch tomorrow. | Complete, warm, memorable resolution. | End of story | Crisp lock + warm resolving decay. |

---

## 2. Open Loop Tracker

*Rule: Maximum 1 or 2 open loops active simultaneously. Every loop opened MUST receive a satisfying answer before the video ends.*

| Loop ID | Introduced Beat | Tension / Unanswered Question | Closed Beat | Payoff / Resolution Delivered |
| :---: | :---: | :--- | :---: | :--- |
| **L-1** | Beat 01 | *How can one tiny snowball get big enough to knock down a house?* | Beat 04 | The snowball grows baby snowballs that grab more snow, turning `$100` into nearly `$2,000` near the end. |
| **L-2** | Beat 02 | *Why doesn't it work at first?* | Beat 03 | Early snow is tiny—the explosion only starts once baby dollars start making their own baby dollars. |

---

## 3. ELI10 & Retention Quality Gate Scorecard

*Mandatory rule: `python3 scripts/audit_script.py videos/<slug>/script/script.md` MUST exit 0 AND every rubric category below must score $\ge 4 / 5$ before voiceover generation.*

| Evaluation Category | Score (1–5) | Justification & Verification Notes |
| :--- | :---: | :--- |
| **1. Opening Strength** | [ / 5] | Instant *"Wait, what?!"* toy puzzle in `<3s`; zero greetings or textbook definitions. |
| **2. True 10-Yr-Old Clarity (ELI10)** | [ / 5] | Toy-first, label-last; zero professor attributions; `audit_script.py` passes Grade `<= 5.5` (target `<= 4.5`). |
| **3. Curiosity Architecture** | [ / 5] | Every beat triggers the next *"Wait—what happens then?"* naturally. |
| **4. Beat Progression** | [ / 5] | Every beat moves the story/toy forward. Zero lecture padding. |
| **5. Visual Novelty** | [ / 5] | Toy/prop state, scale, or camera angle shifts meaningfully every beat. |
| **6. Number & Word Simplicity** | [ / 5] | Passes the 3-Number Diet (`<= 5–7` sticky numbers), natural contractions, short punchy sentences. |
| **7. Payoff Satisfaction** | [ / 5] | Resolves every open loop and lands a sticky Playground Pocket Rule. |
| **8. Credibility & Accuracy** | [ / 5] | High-precision Python `Decimal` math verified in `research/`; zero clickbait lies. |
| **9. Visual Noise & Redundancy Elimination** | [ / 5] | Strict text budget ($\le 1$ headline, $\le 1$ number), zero object tags, zero repeating subtitles. |
| **AUTOMATED AUDIT (`audit_script.py`)** | **[PASS / REVISE]** | Grade Level: `[ ]` · Avg Words/Sent: `[ ]` · Distinct Numbers: `[ ]` · Jargon Flags: `[0]` |
