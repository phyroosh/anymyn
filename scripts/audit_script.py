#!/usr/bin/env python3
"""
audit_script.py
===============
Deterministic Explain-Like-I'm-10 (ELI10) Readability, Tone & Jargon Gate
for ANYMYN spoken scripts.

Evaluates spoken narration (extracted cleanly from `videos/<slug>/script/script.md`
or `videos/<slug>/voiceover/elevenlabs_script.txt`) against ANYMYN's ELI10 rules:
  1. Reading Simplicity: Flesch-Kincaid Grade Level (ideal <= 4.5, max <= 5.5)
     and short conversational sentences (ideal 7-11 words, max <= 14.0 avg).
  2. Zero Serious-YT / Professor Framing: Flags study attributions ("behavioral
     economists", "psychologists discovered", "follow-up studies show").
  3. Zero Unexplained Jargon & Stiff Vocabulary: Flags adult finance/brain terms
     unless immediately translated with a concrete toy/kid-world gloss nearby.
  4. The 3-Number Diet: Flags spreadsheet/stat dumps (> 7 distinct numeric
     expressions or > 2 percentage claims in a ~60s Short).
  5. Kitchen-Table Spoken Warmth: Ensures natural contractions ("don't", "it's")
     and concrete toy/imagination grounding cues ("imagine", "picture", "pizza", etc.).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

DEFAULT_ROOT = Path(__file__).resolve().parent.parent

IRREGULAR_SYLLABLES: dict[str, int] = {
    "every": 2,
    "different": 2,
    "actually": 3,
    "business": 2,
    "interest": 2,
    "usually": 4,
    "hour": 1,
    "hours": 1,
    "quiet": 2,
    "quietly": 3,
    "someone": 2,
    "everyone": 3,
    "anyone": 3,
    "zero": 2,
    "area": 3,
    "idea": 3,
    "ideas": 3,
    "video": 3,
    "tiny": 2,
    "okay": 2,
    "movie": 2,
    "pizza": 2,
    "giant": 2,
    "science": 2,
    "creates": 2,
    "people": 2,
}

# Category A: Textbook / Documentary / Study Attribution (Always Fail)
ATTRIBUTION_RULES: list[tuple[str, str]] = [
    (r"\bbehavioral economists?\b", "Cut professor framing — show the brain trick directly with a toy or snack."),
    (r"\bpsychologists?\s+(?:discovered|tested|found|proved|say|show)\b", "Cut textbook citation from narration — keep citations in research_notes.md; say 'Scientists dared people...' only if it's a fun story."),
    (r"\bresearchers?\s+(?:discovered|tested|found|proved|say|show)\b", "Cut study framing from spoken narration — show what happens directly."),
    (r"\bfollow-up studies\b", "Replace 'follow-up studies' with 'Wait, it gets better —' or 'Even better —'."),
    (r"\bstudies show\b", "Drop 'studies show' — tell the story or use 'turns out'."),
    (r"\bexperts (?:say|warn|agree|recommend)\b", "Drop 'experts say' — show why it works in plain kid logic."),
    (r"\beconomists call\b", "Drop 'economists call' — explain the feeling first, not the label."),
    (r"\baccording to (?:the |a )?(?:fed|federal|bls|cfpb|study|report|research)\b", "Move institutional citations to YouTube description / research_notes.md."),
    (r"\bin nineteen (?:oh|hundred|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b", "Cut historical study date opener — hook with an instant everyday puzzle instead."),
    (r"\bin the year two thousand\b", "Cut study-year opener — jump straight to the funny dare or puzzle."),
]

# Category B: Hard Adult Jargon (Always Fail in Spoken Narration)
HARD_JARGON_RULES: list[tuple[str, str]] = [
    (r"\boverdraft fees?\b", "Say 'the bank's grumpy fine when your piggy bank hits zero'."),
    (r"\bamortization\b", "Explain how payments split between shrinking debt and extra bank fees."),
    (r"\bdepreciat(?:e|es|ed|ing|ion)\b", "Say 'shrinks in value' or 'loses half its price tag'."),
    (r"\bgross monthly income\b", "Say 'every dollar you bring home' or 'your whole paycheck'."),
    (r"\bpurchasing power\b", "Say 'what your money can actually buy'."),
    (r"\bopportunity cost\b", "Say 'what that money could've turned into instead'."),
    (r"\bhyperbolic discounting\b", "Say 'wanting a tiny treat today instead of a giant pile later'."),
    (r"\bworking memory\b", "Say 'how many things your brain can juggle at once'."),
    (r"\bcognitive\b", "Say 'brain' or 'thinking'."),
    (r"\barousal curve\b", "Explain effort vs panic using a physical game/megaphone analogy."),
    (r"\bneurotransmitters?\b", "Say 'tiny brain messengers'."),
    (r"\bprefrontal cortex\b", "Say 'the smart planning boss in the front of your brain'."),
    (r"\bamygdala\b", "Say 'your brain's tiny panic alarm'."),
    (r"\bper annum\b", "Say 'every year'."),
    (r"\bimpulse stacking\b", "Say 'piling up tiny impulse buys'."),
    (r"\bnegative equity\b", "Say 'owing more money than the thing is even worth'."),
    (r"\bliquidity\b", "Say 'cash you can grab right now'."),
    (r"\bnominal\b", "Say 'the number printed on the bill'."),
    (r"\bcompounding velocity\b", "Say 'snowballing faster'."),
    (r"\bpain of paying\b", "Say 'that little ouch your brain feels when you hand over cash'."),
    (r"\bspending brake\b", "Say 'your brain's stop-spending alarm bell'."),
    (r"\bborrowers\b", "Say 'people' or 'folks'."),
]

# Category C: Adult Domain Terms Permitted ONLY When Immediately Translated Nearby
GLOSSABLE_TERMS: list[tuple[str, str]] = [
    (r"\bindex funds?\b", "Explain 'index fund' right next to it (e.g., 'one big basket holding tiny pieces of 500 companies')."),
    (r"\broth i-?r-?a\b", "Explain 'Roth IRA' with a simple piggy-bank / tax-free bucket picture."),
    (r"\bfour-oh-one-k\b|\b401\(?k\)?\b", "Explain '401(k)' as a special work piggy bank or money bucket before/after naming it."),
    (r"\bh-?s-?a\b|\bhealth savings account\b", "Explain 'HSA' as a secret doctor-bill piggy bank first before using the acronym."),
    (r"\binflation\b", "Ground 'inflation' in a physical picture (prices creeping up / invisible mouse nibbling cash)."),
    (r"\bdopamine\b", "Ground 'dopamine' as your brain's treasure-hunt cheerleader / reward chemical."),
    (r"\bcortisol\b", "Ground 'cortisol' as your brain's alarm/stress juice."),
    (r"\bbrokerage\b", "Explain 'brokerage' simply as a normal investing account or money jar."),
    (r"\bmortgage\b", "Explain 'mortgage' simply as a giant house loan."),
    (r"\bcompound(?:ing|ed)? (?:interest|growth)\b", "Ground compounding in a snowball / baby-dollars toy before naming it."),
]

GLOSS_CUE_PATTERN = re.compile(
    r"\b(?:called|call this|call that|means|like a|like an|basically|just a|just one|"
    r"think of|imagine|picture|basket|piggy bank|jar|bucket|snowball|lunchbox|invisible|"
    r"tiny|cheerleader|secret|special|magic|trick|box|pieces of|companies|monster)\b",
    re.IGNORECASE,
)

# Category D: Stiff Documentary / Corporate Words (Warn individually; fail if >= 3)
STIFF_WORDS: dict[str, str] = {
    "redirect": "move / drop / put",
    "triggers": "sets off / starts",
    "constantly": "all the time",
    "harshly": "hard",
    "qualifies": "counts / gets in",
    "subsequently": "next / after that",
    "consequently": "so",
    "unnecessarily": "for no reason",
    "perpetual": "forever / non-stop",
    "diminishing": "shrinking",
    "allocate": "split / put",
    "accumulation": "pile-up / growing pile",
    "exponential": "snowballing / faster and faster",
    "counterintuitive": "backward / surprising",
    "mechanism": "trick / hidden rule",
    "phenomenon": "weird trick",
    "significant": "huge / big",
    "opposing": "fighting",
    "installment": "slice / mini-payment",
    "penalty": "fine",
    "penalties": "fines",
    "automatically": "all by itself",
}

UNCONTRACTED_PAIRS: list[tuple[str, str]] = [
    (r"\bdo not\b", "don't"),
    (r"\bit is\b", "it's"),
    (r"\byou are\b", "you're"),
    (r"\bthat is\b", "that's"),
    (r"\bthey are\b", "they're"),
    (r"\bwe are\b", "we're"),
    (r"\bis not\b", "isn't"),
    (r"\bare not\b", "aren't"),
    (r"\bdid not\b", "didn't"),
    (r"\bwould not\b", "wouldn't"),
    (r"\bcannot\b", "can't"),
    (r"\bwill not\b", "won't"),
]

CONTRACTIONS_RE = re.compile(
    r"\b(?:don't|it's|you're|that's|they're|we're|isn't|aren't|didn't|wouldn't|can't|won't|"
    r"what's|here's|there's|you'd|you've|i'm|nobody's|doesn't|would've|could've)\b",
    re.IGNORECASE,
)

ANALOGY_CUES_RE = re.compile(
    r"\b(?:imagine|picture|pretend|think of|think about it like|like a|like an|what if|inside your|"
    r"pizza|game|controller|toy|piggy bank|lemonade|snowball|monster|movie|camera|alarm|bucket|"
    r"jar|backpack|cookies?|candy|lego|rollercoaster|superpower|tiny|boss|guard dog|megaphone|"
    r"allowance|snack|school|lunch|friend|mouse|trick|magic|secret|cheat code|pocket rule)\b",
    re.IGNORECASE,
)

# Contiguous spoken/digit numeric phrase detector (treats "$10,000" or "two hundred fifty thousand dollars" as 1 stat)
NUM_WORD = (
    r"(?:zero|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|"
    r"fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|"
    r"eighty|ninety|hundred|thousand|million|billion|half|double|triple)"
)
NUMERIC_PHRASE_RE = re.compile(
    rf"(?:"
    rf"\$\s*\d[\d,]*(?:\.\d+)?(?:\s*(?:million|billion|thousand|[kmb]))?"
    rf"|\b\d[\d,]*(?:\.\d+)?\s*(?:%|percent)\b"
    rf"|\b\d[\d,]*(?:\.\d+)?\b"
    rf"|\b(?:{NUM_WORD})(?:[\s-]+(?:and\s+)?(?:one|{NUM_WORD}|point))*[\s-]+(?:percent|dollars?|bucks?|cents?|out\s+of\s+(?:one|{NUM_WORD}))\b"
    rf"|\b(?:one)\s+(?:out\s+of\s+(?:one|{NUM_WORD})|percent|dollar|buck|hundred|thousand|million|billion)\b"
    rf"|\b(?:{NUM_WORD})(?:[\s-]+(?:and\s+)?(?:one|{NUM_WORD}))*\b"
    rf")",
    re.IGNORECASE,
)


@dataclass
class AuditFinding:
    severity: str  # "error" | "warning" | "info"
    category: str
    match: str
    suggestion: str
    snippet: str = ""


def count_word_syllables(word: str) -> int:
    """Estimate English syllable count accurately, handling hyphenated compounds."""
    parts = [p for p in re.split(r"[-/]", word.lower()) if re.search(r"[a-z]", p)]
    if not parts:
        return 0
    total = 0
    for part in parts:
        clean = re.sub(r"[^a-z]", "", part)
        if not clean:
            continue
        if clean in IRREGULAR_SYLLABLES:
            total += IRREGULAR_SYLLABLES[clean]
            continue
        if len(clean) <= 3:
            total += 1
            continue
        stripped = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", clean)
        stripped = re.sub(r"^y", "", stripped)
        groups = re.findall(r"[aeiouy]{1,2}", stripped)
        total += max(1, len(groups))
    return max(1, total)


def extract_spoken_text(raw_text: str, is_markdown: bool = True) -> str:
    """Extract clean spoken narration from script.md or raw elevenlabs_script.txt."""
    text = raw_text.strip()
    if not text:
        return ""

    if is_markdown:
        # Prefer explicit "## 1. Full Spoken Script..." section when present
        section_match = re.search(
            r"^##\s*(?:1\.\s*)?Full Spoken Script[^\n]*\n(.*?)(?=\n---|\n##\s|\Z)",
            text,
            flags=re.IGNORECASE | re.MULTILINE | re.DOTALL,
        )
        if section_match:
            text = section_match.group(1).strip()

        clean_lines: list[str] = []
        in_code = False
        for line in text.splitlines():
            s = line.strip()
            if s.startswith("```"):
                in_code = not in_code
                continue
            if in_code:
                continue
            if not s or s.startswith("#") or s.startswith("|") or s.startswith("---"):
                continue
            if re.match(r"^\*\*[A-Za-z0-9 /()-]+:\*\*", s):
                continue
            s = re.sub(r"^>\s*", "", s)
            s = re.sub(r"[*_`]+", "", s)
            clean_lines.append(s)
        text = " ".join(clean_lines)

    # Normalize ellipsis & em-dashes so pacing pauses do not fragment sentence math
    text = text.replace("...", ", ").replace("…", ", ")
    text = re.sub(r"\s*[—–]\s*", ", ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def split_sentences(spoken_text: str) -> list[str]:
    """Split spoken prose into sentences on terminal punctuation."""
    parts = re.split(r"[.!?]+(?:\s+|$)", spoken_text.strip())
    return [p.strip() for p in parts if re.search(r"[a-zA-Z0-9]", p)]


def make_snippet(text: str, start: int, end: int) -> str:
    lo = max(0, start - 28)
    hi = min(len(text), end + 28)
    return "..." + text[lo:hi].strip() + "..."


def check_tts_hygiene(raw_text: str) -> list[AuditFinding]:
    """Verify TTS narration text contains no digits, currency symbols, or markdown."""
    findings: list[AuditFinding] = []
    if re.search(r"[$%₹€£]", raw_text):
        findings.append(
            AuditFinding(
                severity="error",
                category="tts_hygiene",
                match="Currency or % symbol",
                suggestion="Spell out currency and percentages as spoken words ('twenty bucks', 'five percent') for TTS.",
            )
        )
    digit_matches = re.findall(r"\b\d[\d,.:]*\b", raw_text)
    if digit_matches:
        findings.append(
            AuditFinding(
                severity="error",
                category="tts_hygiene",
                match=", ".join(digit_matches[:4]),
                suggestion="Spell out all digits into natural spoken words for reliable TTS pronunciation.",
            )
        )
    if re.search(r"(^#+\s|\*\*|__|```|\[[0-9.:]+\])", raw_text, flags=re.MULTILINE):
        findings.append(
            AuditFinding(
                severity="error",
                category="tts_hygiene",
                match="Markdown or timestamp markup",
                suggestion="voiceover/elevenlabs_script.txt must contain pure spoken words only.",
            )
        )
    return findings


def normalize_numeric_phrase(phrase: str) -> str:
    """Normalize repeated toy anchors ('five bucks' / 'five-dollar') into a canonical number key."""
    s = phrase.lower().strip()
    s = re.sub(r"\b(?:dollars?|bucks?|cents?)\b", "", s)
    s = re.sub(r"[-,\s]+", " ", s).strip()
    return s


def audit_spoken_text(
    spoken_text: str,
    *,
    tts_raw_text: str | None = None,
    max_grade: float = 5.5,
    max_avg_sentence: float = 14.0,
    max_numbers: int | None = None,
    format_kind: str = "short",
) -> dict[str, Any]:
    """Run deterministic ELI10 clarity, tone, jargon, and number-diet checks."""
    sentences = split_sentences(spoken_text)
    words = re.findall(r"[A-Za-z0-9']+(?:-[A-Za-z0-9']+)*", spoken_text)
    word_count = len(words)
    sentence_count = max(1, len(sentences))

    is_longform = format_kind == "longform"
    resolved_max_numbers = (
        max_numbers
        if max_numbers is not None
        else (max(7, round((word_count / 150.0) * 4)) if is_longform else 6)
    )
    resolved_max_percents = max(2, round((word_count / 300.0) * 2)) if is_longform else 2

    total_syllables = sum(count_word_syllables(w) for w in words)
    avg_sentence_words = round(word_count / sentence_count, 2) if word_count else 0.0
    avg_syllables_per_word = (total_syllables / word_count) if word_count else 0.0
    fk_grade = (
        round(0.39 * avg_sentence_words + 11.8 * avg_syllables_per_word - 15.59, 2)
        if word_count
        else 0.0
    )

    sentence_lengths = [
        (len(re.findall(r"[A-Za-z0-9']+(?:-[A-Za-z0-9']+)*", s)), s) for s in sentences
    ]
    max_sentence_words = max((ln for ln, _ in sentence_lengths), default=0)
    long_sentences = [s for ln, s in sentence_lengths if ln > 20]

    # Complex 3+ syllable words (excluding simple hyphenated numbers)
    complex_words = [
        w
        for w in words
        if count_word_syllables(w) >= 3
        and not re.fullmatch(
            r"(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion)(?:-[a-z]+)*",
            w.lower(),
        )
    ]
    complex_word_pct = round((100.0 * len(complex_words) / word_count), 1) if word_count else 0.0

    # Numeric stat phrases & percentages (count unique values so repeating "$5" as a toy anchor is rewarded, not punished)
    numeric_matches = [m.group(0).strip() for m in NUMERIC_PHRASE_RE.finditer(spoken_text)]
    unique_numeric_keys: list[str] = []
    seen_num_keys: set[str] = set()
    for nm in numeric_matches:
        key = normalize_numeric_phrase(nm)
        if key and key not in seen_num_keys:
            seen_num_keys.add(key)
            unique_numeric_keys.append(key)
    percent_matches = [
        m for m in numeric_matches if "%" in m or re.search(r"\bpercent\b", m, re.IGNORECASE)
    ]

    findings: list[AuditFinding] = []
    score = 100

    # 1. Word budget checks
    if word_count < 40:
        findings.append(
            AuditFinding(
                severity="error",
                category="length",
                match=f"{word_count} words",
                suggestion="Spoken script is too short to audit properly (need >= 40 words).",
            )
        )
        score -= 30
    elif not is_longform and word_count > 215:
        findings.append(
            AuditFinding(
                severity="warning",
                category="length",
                match=f"{word_count} words",
                suggestion="Trim slightly so the story lands crisp and punchy (~140-190 words).",
            )
        )
        score -= 5

    # 2. Grade level & sentence length checks
    if fk_grade > max_grade:
        findings.append(
            AuditFinding(
                severity="error",
                category="readability",
                match=f"Grade {fk_grade}",
                suggestion=f"Too dense for a 10-year-old (Grade {fk_grade} > {max_grade}). Break long sentences and swap 3+ syllable words.",
            )
        )
        score -= min(25, int(round((fk_grade - max_grade) * 8)) + 8)
    elif fk_grade > 4.5:
        findings.append(
            AuditFinding(
                severity="info",
                category="readability",
                match=f"Grade {fk_grade}",
                suggestion="Passes gate, though Grade <= 4.5 feels even snappier for a 10-year-old.",
            )
        )

    if avg_sentence_words > max_avg_sentence:
        findings.append(
            AuditFinding(
                severity="error",
                category="sentence_length",
                match=f"{avg_sentence_words} words/sentence",
                suggestion=f"Keep average sentence length <= {max_avg_sentence} words (target 7-11 words).",
            )
        )
        score -= 12

    if max_sentence_words > 25 or len(long_sentences) >= 2:
        findings.append(
            AuditFinding(
                severity="error",
                category="sentence_length",
                match=f"{len(long_sentences)} long sentence(s), max {max_sentence_words}w",
                suggestion="Split sentences > 20 words into punchy spoken beats.",
                snippet=long_sentences[0][:90] if long_sentences else "",
            )
        )
        score -= 10
    elif len(long_sentences) == 1:
        findings.append(
            AuditFinding(
                severity="warning",
                category="sentence_length",
                match=f"1 sentence with {max_sentence_words} words",
                suggestion="Consider splitting this sentence into two shorter spoken beats.",
                snippet=long_sentences[0][:90],
            )
        )
        score -= 4

    # 3. Serious-YT / Professor attribution detection
    for pattern, suggestion in ATTRIBUTION_RULES:
        for m in re.finditer(pattern, spoken_text, flags=re.IGNORECASE):
            findings.append(
                AuditFinding(
                    severity="error",
                    category="serious_yt_framing",
                    match=m.group(0),
                    suggestion=suggestion,
                    snippet=make_snippet(spoken_text, m.start(), m.end()),
                )
            )
            score -= 16

    # 4. Hard adult jargon detection
    for pattern, suggestion in HARD_JARGON_RULES:
        for m in re.finditer(pattern, spoken_text, flags=re.IGNORECASE):
            findings.append(
                AuditFinding(
                    severity="error",
                    category="jargon",
                    match=m.group(0),
                    suggestion=suggestion,
                    snippet=make_snippet(spoken_text, m.start(), m.end()),
                )
            )
            score -= 14

    # 5. Context-aware glossable adult terms
    for pattern, suggestion in GLOSSABLE_TERMS:
        for m in re.finditer(pattern, spoken_text, flags=re.IGNORECASE):
            window_lo = max(0, m.start() - 120)
            window_hi = min(len(spoken_text), m.end() + 140)
            ctx = spoken_text[window_lo:window_hi]
            if not GLOSS_CUE_PATTERN.search(ctx):
                findings.append(
                    AuditFinding(
                        severity="error",
                        category="unexplained_term",
                        match=m.group(0),
                        suggestion=suggestion,
                        snippet=make_snippet(spoken_text, m.start(), m.end()),
                    )
                )
                score -= 12

    # 6. Stiff corporate/documentary vocabulary
    stiff_hits: list[AuditFinding] = []
    for stiff_word, repl in STIFF_WORDS.items():
        for m in re.finditer(rf"\b{re.escape(stiff_word)}\b", spoken_text, flags=re.IGNORECASE):
            stiff_hits.append(
                AuditFinding(
                    severity="warning",
                    category="stiff_tone",
                    match=m.group(0),
                    suggestion=f"Use simpler spoken phrasing: '{repl}'.",
                    snippet=make_snippet(spoken_text, m.start(), m.end()),
                )
            )
    if len(stiff_hits) >= 3:
        for f in stiff_hits:
            f.severity = "error"
        score -= 12
    else:
        score -= 3 * len(stiff_hits)
    findings.extend(stiff_hits)

    # 7. Number / stat-dump diet
    if len(unique_numeric_keys) > resolved_max_numbers:
        findings.append(
            AuditFinding(
                severity="error",
                category="number_overload",
                match=f"{len(unique_numeric_keys)} unique numbers ({len(numeric_matches)} mentions)",
                suggestion=(
                    f"Too many distinct numbers ({len(unique_numeric_keys)} > {resolved_max_numbers}). "
                    "Trim to sticky anchor numbers and turn percentages into visual stories."
                ),
            )
        )
        score -= 15
    elif len(numeric_matches) > (resolved_max_numbers * 2 + 2):
        findings.append(
            AuditFinding(
                severity="warning",
                category="number_overload",
                match=f"{len(numeric_matches)} number mentions",
                suggestion="Numbers appear very frequently; make sure the story carries the flow, not math.",
            )
        )
        score -= 5
    if len(percent_matches) > resolved_max_percents:
        findings.append(
            AuditFinding(
                severity="error",
                category="number_overload",
                match=f"{len(percent_matches)} percentage claims",
                suggestion="Too many percentages ('percent'). Replace with 'half', 'almost all', or 'four out of five'.",
            )
        )
        score -= 12

    # 8. Kitchen-table contractions check
    contractions = CONTRACTIONS_RE.findall(spoken_text)
    uncontracted_hits: list[str] = []
    for pat, short_form in UNCONTRACTED_PAIRS:
        if re.search(pat, spoken_text, flags=re.IGNORECASE):
            uncontracted_hits.append(short_form)

    if len(uncontracted_hits) >= 2 and len(contractions) == 0:
        findings.append(
            AuditFinding(
                severity="error",
                category="conversational_tone",
                match="Zero contractions",
                suggestion=f"Sounds like a formal lecture. Use natural contractions ({', '.join(uncontracted_hits[:4])}).",
            )
        )
        score -= 10
    elif len(uncontracted_hits) >= 3 and len(contractions) < 2:
        findings.append(
            AuditFinding(
                severity="warning",
                category="conversational_tone",
                match=f"{len(uncontracted_hits)} stiff uncontracted phrases",
                suggestion=f"Swap stiff phrasing for contractions ({', '.join(uncontracted_hits[:4])}) so narration sounds relaxed.",
            )
        )
        score -= 4

    # 9. Concrete toy / story grounding check
    analogy_cues = ANALOGY_CUES_RE.findall(spoken_text)
    if len(analogy_cues) == 0:
        findings.append(
            AuditFinding(
                severity="error",
                category="missing_story_toy",
                match="No concrete story/toy cues found",
                suggestion="Ground the explanation in a concrete kid-world toy, snack, game, or imagination cue ('Imagine...', 'pizza', 'piggy bank', 'video game').",
            )
        )
        score -= 15

    # 10. Optional TTS file hygiene check
    if tts_raw_text is not None:
        tts_findings = check_tts_hygiene(tts_raw_text)
        findings.extend(tts_findings)
        score -= 10 * len(tts_findings)

    score = max(0, min(100, score))
    errors = [f for f in findings if f.severity == "error"]
    warnings = [f for f in findings if f.severity == "warning"]
    passed = len(errors) == 0 and score >= 75

    if passed and fk_grade <= 4.5:
        grade_label = f"10-Year-Old Ready (Grade {fk_grade})"
    elif passed:
        grade_label = f"Passable ELI10 (Grade {fk_grade})"
    else:
        grade_label = f"Too Serious / Dense (Grade {fk_grade})"

    return {
        "passed": passed,
        "verdict": "PASS" if passed else "REVISE",
        "eli10Score": score,
        "gradeLabel": grade_label,
        "metrics": {
            "format": format_kind,
            "wordCount": word_count,
            "sentenceCount": len(sentences),
            "avgSentenceWords": avg_sentence_words,
            "maxSentenceWords": max_sentence_words,
            "fleschKincaidGrade": fk_grade,
            "complexWordPct": complex_word_pct,
            "distinctNumbers": len(unique_numeric_keys),
            "maxAllowedNumbers": resolved_max_numbers,
            "numberMentions": len(numeric_matches),
            "percentClaims": len(percent_matches),
            "maxAllowedPercents": resolved_max_percents,
            "contractionsCount": len(contractions),
            "analogyCuesCount": len(analogy_cues),
        },
        "numericPhrases": unique_numeric_keys,
        "analogyCues": analogy_cues[:10],
        "errorCount": len(errors),
        "warningCount": len(warnings),
        "findings": [
            {
                "severity": f.severity,
                "category": f.category,
                "match": f.match,
                "suggestion": f.suggestion,
                "snippet": f.snippet,
            }
            for f in findings
        ],
    }


def resolve_target_files(
    root: Path, target_path: str | None, slug: str | None
) -> tuple[Path | None, Path | None]:
    """Resolve script.md and optional elevenlabs_script.txt paths."""
    if slug:
        p_dir = root / "videos" / slug
        script_md = p_dir / "script" / "script.md"
        vo_txt = p_dir / "voiceover" / "elevenlabs_script.txt"
        return (script_md if script_md.exists() else None), (vo_txt if vo_txt.exists() else None)
    if target_path:
        p = Path(target_path)
        p = p if p.is_absolute() else root / p
        if not p.exists():
            raise FileNotFoundError(f"Script file not found: {p}")
        if p.suffix.lower() == ".md":
            vo_cand = p.parent.parent / "voiceover" / "elevenlabs_script.txt"
            return p, (vo_cand if vo_cand.exists() else None)
        return None, p
    raise ValueError("Provide a file path or --slug <video-slug>.")


def print_human_report(result: dict[str, Any], source_label: str) -> None:
    """Print concise, actionable ELI10 audit scorecard."""
    m = result["metrics"]
    print("\n============================================================")
    print(f"  ANYMYN ELI10 SCRIPT AUDIT: {source_label}")
    print("============================================================")
    print(f"  Verdict:          [{result['verdict']}] {result['gradeLabel']}")
    print(f"  ELI10 Score:      {result['eli10Score']} / 100")
    print(
        f"  Readability:      Grade {m['fleschKincaidGrade']} (target <= 4.5, max <= 5.5) | "
        f"Avg Sentence: {m['avgSentenceWords']}w"
    )
    print(
        f"  Number Diet:      {m['distinctNumbers']} distinct numbers (max <= {m.get('maxAllowedNumbers', 7)}) | "
        f"{m['percentClaims']} % claims (max <= {m.get('maxAllowedPercents', 2)})"
    )
    print(
        f"  Story & Voice:    {m['analogyCuesCount']} toy/story cues | "
        f"{m['contractionsCount']} contractions"
    )
    print(f"  Errors/Warnings:  {result['errorCount']} errors, {result['warningCount']} warnings")
    if result["findings"]:
        print("\n  Findings:")
        for f in result["findings"]:
            tag = f["severity"].upper()
            snip = f" ({f['snippet']})" if f["snippet"] else ""
            print(f"    [{tag}] ({f['category']}) \"{f['match']}\"{snip}")
            print(f"           -> {f['suggestion']}")
    print("============================================================\n")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Deterministic ELI10 ('Explain Like I'm 10') script simplicity & tone gate."
    )
    parser.add_argument("path", nargs="?", help="Path to script.md or elevenlabs_script.txt")
    parser.add_argument("--slug", help="Project slug under videos/<slug>/")
    parser.add_argument("--root", default=str(DEFAULT_ROOT), help="Repository root path")
    parser.add_argument(
        "--format",
        choices=["short", "longform"],
        default="short",
        help="Target video format (longform scales number budgets proportionally to script length).",
    )
    parser.add_argument("--tts-only", action="store_true", help="Validate TTS hygiene on spoken txt only")
    parser.add_argument("--warn-only", action="store_true", help="Exit 0 even when REVISE is flagged")
    parser.add_argument("--json", action="store_true", help="Emit JSON output")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    root = Path(args.root).resolve()
    script_md, vo_txt = resolve_target_files(root, args.path, args.slug)

    if args.tts_only:
        target = vo_txt or script_md
        if not target:
            raise FileNotFoundError("No script file found for --tts-only audit.")
        raw = target.read_text(encoding="utf-8")
        tts_findings = check_tts_hygiene(raw)
        spoken = extract_spoken_text(raw, is_markdown=(target.suffix.lower() == ".md"))
        res = audit_spoken_text(spoken, tts_raw_text=raw, format_kind=args.format)
        source_label = str(target)
        _ = tts_findings
    else:
        if not script_md and not vo_txt:
            raise FileNotFoundError(f"No script found for slug '{args.slug}'.")
        primary = script_md or vo_txt
        assert primary is not None
        raw_primary = primary.read_text(encoding="utf-8")
        spoken = extract_spoken_text(raw_primary, is_markdown=(primary.suffix.lower() == ".md"))
        tts_raw = vo_txt.read_text(encoding="utf-8") if vo_txt else None
        res = audit_spoken_text(spoken, tts_raw_text=tts_raw, format_kind=args.format)
        source_label = args.slug or str(primary)

    res["source"] = source_label
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print_human_report(res, source_label)

    if args.warn_only:
        return 0
    return 0 if res["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
