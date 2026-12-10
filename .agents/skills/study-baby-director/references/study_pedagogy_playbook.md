# Study Mode Pedagogy Playbook ("Learn Concepts like a Baby")

## 1. The 4-Step Concept Loop
For every concept taught inside a 3–6 minute micro-episode:
1. **Roadmap Anchor (`DependencyMapCard`):** Show exactly where this piece sits in the chain (`Mastered -> Today -> Next`).
2. **Baby Mental Model First (`LabeledDiagramStage` / `QuoteBreakdownStage`):** Build the physical, visual, or everyday intuition *before* naming any Greek letter or textbook law.
3. **Earned Notation (`EquationBuildStage`):** Map each symbol onto the toy picture (`a` = speed boost per tick, `Δ` = "change in"). Never drop an unexplained letter or unit.
4. **Exam Trap + Active Recall (`SplitComparisonStage` + `PauseAndPredictOverlay`):** Contrast the #1 mistake students make with the right mental check, then pause 3–5s for prediction.

## 2. Subject Mapping Across the 4 Composable Primitives
- **Physics / Engineering:** `LabeledDiagramStage` (vectors, free-body boxes, axes) + `EquationBuildStage` (unit derivation + variable intuition) + `QuoteBreakdownStage` (word-problem given-value extraction).
- **Mathematics:** `LabeledDiagramStage` (geometric shapes, graphs, coordinate intuition) + `EquationBuildStage` (line-by-line algebraic transformation) + `SplitComparisonStage` (valid vs. illegal manipulation).
- **Chemistry:** `LabeledDiagramStage` (reaction pathways, energy hills, molecule nodes) + `EquationBuildStage` (stoichiometry ratios, balanced equations) + `SplitComparisonStage` (endothermic vs. exothermic / limiting vs. excess).
- **Computer Science:** `LabeledDiagramStage` (trees, graphs, pointers, state machines) + `QuoteBreakdownStage` (`monospace: true` line-by-line code/pseudocode trace) + `SplitComparisonStage` (brute force vs. optimal time/space).
- **English / Literature / Rhetoric:** `QuoteBreakdownStage` (highlighted clauses, literary devices, tone markers) + `SplitComparisonStage` (weak claim vs. evidence-backed analysis).

## 3. Writing `voiceover.txt` for Clean Gemini TTS
- Spell out mathematical expressions naturally for speech (`"delta v divided by delta t"`, `"meters per second squared"`) while displaying exact notation (`Δv / Δt`, `m/s²`) on screen.
- Never include `\\frac`, markdown `**`, `#`, or `[timestamps]` in `voiceover.txt`.
