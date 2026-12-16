# Study Mode Pedagogy Playbook (NIOS Class 12 + "Learn Concepts like a Baby")

## 1. Mandatory NIOS 12th Board Dual-Pedagogy Rule
Every Study lecture (`16:9`) AND every Key Concept Short-Form (`9:16`) MUST serve two goals at once:
1. **Score Full Marks in NIOS Class 12th Board Exams:** Research exact NIOS Class 12 syllabus terminology (`Stuff/<Subject>/` + `search_web`), attach `niosExamNotes` to `episode_meta.json`, and show the verbatim **book definition**, **must-write examiner keywords**, **formula**, and **SI unit** in a `nios_definition` (`NiosDefinitionStage`) scene.
2. **Make a 10-Year-Old Understand Effortlessly:** Never stop at textbook jargon — translate the definition immediately into a physical toy, game, or picture (`Toy-First, Notation-Second`) so the student understands *why* it works before memorizing exam phrasing.

## 2. The 4-Step Concept Loop
For every concept taught (whether inside a 20-min lecture part or a 60–90s Key Concept Short):
1. **Roadmap Anchor (`DependencyMapCard`) or Toy Intuition (`LabeledDiagramStage`):** Build the physical, visual, or everyday mental model first before dropping textbook letters.
2. **Exact Exam Definition + Kid Translation (`NiosDefinitionStage` / `nios_definition`):** Show the official NIOS Class 12 textbook definition with bolded board keywords right next to the 10-year-old plain-English takeaway and Board Exam Tip.
3. **Earned Notation (`EquationBuildStage`):** Map each symbol onto the toy picture (`a` = speed boost per tick, `Δ` = "change in"). Never drop an unexplained letter or unit.
4. **Exam Trap + Active Recall (`SplitComparisonStage` + `PauseAndPredictOverlay`):** Contrast the #1 mistake students make with the right mental check, then pause 3–5s for prediction.

## 3. Subject Mapping Across the 5 Composable Primitives
- **Physics / Engineering:** `NiosDefinitionStage` + `LabeledDiagramStage` (vectors, free-body boxes, axes) + `EquationBuildStage` (unit derivation + variable intuition) + `QuoteBreakdownStage` (word-problem given-value extraction).
- **Mathematics:** `NiosDefinitionStage` + `LabeledDiagramStage` (geometric shapes, graphs, coordinate intuition) + `EquationBuildStage` (line-by-line algebraic transformation) + `SplitComparisonStage` (valid vs. illegal manipulation).
- **Chemistry:** `NiosDefinitionStage` + `LabeledDiagramStage` (reaction pathways, energy hills, molecule nodes) + `EquationBuildStage` (stoichiometry ratios, balanced equations) + `SplitComparisonStage` (endothermic vs. exothermic / limiting vs. excess).
- **Computer Science:** `NiosDefinitionStage` + `LabeledDiagramStage` (trees, graphs, pointers, state machines) + `QuoteBreakdownStage` (`monospace: true` line-by-line code/pseudocode trace) + `SplitComparisonStage` (brute force vs. optimal time/space).
- **English / Literature / Rhetoric:** `QuoteBreakdownStage` (highlighted clauses, literary devices, tone markers) + `SplitComparisonStage` (weak claim vs. evidence-backed analysis).

## 4. Writing `voiceover.txt` for Clean Gemini TTS
- Spell out mathematical expressions naturally for speech (`"delta v divided by delta t"`, `"meters per second squared"`) while displaying exact notation (`Δv / Δt`, `m/s²`) on screen.
- Never include `\\frac`, markdown `**`, `#`, or `[timestamps]` in `voiceover.txt`.
