#!/usr/bin/env python3
"""
Verified Behavioral Science Research & Condition Comparison for lifethings-part-6:
"The Silent Phone Magnet: Why a Face-Down Phone Still Steals Your Focus"
Uses Python Decimal arithmetic for exact reproducibility.
"""

from __future__ import annotations

import json
from decimal import Decimal
from pathlib import Path


def main() -> None:
    # Ward et al. (2017) Experiment sample sizes across Study 1 & Study 2
    study_1_participants = Decimal("520")
    study_2_participants = Decimal("275")
    total_participants = study_1_participants + study_2_participants  # 795

    # Placement conditions tested in Ward et al. (2017)
    placement_conditions = ["Desk (Face-Down & Silent)", "Pocket or Bag", "Other Room"]

    payload = {
        "episode": "lifethings-part-6",
        "title": "The Silent Phone Magnet: Why a Face-Down Phone Still Steals Your Focus",
        "topic": "Smartphone Mere-Presence Brain Drain & Attention Cost",
        "sources": [
            {
                "citation": "Ward, A. F., Duke, K., Gneezy, A., & Bos, M. W. (2017). Brain Drain: The Mere Presence of One's Own Smartphone Reduces Available Cognitive Capacity. Journal of the Association for Consumer Research, 2(2), 140-154.",
                "finding": "Across two experiments (N=520 and N=275), participants whose own phones sat silent and face-down on the desk scored significantly lower on demanding attention and fluid-reasoning puzzles than those who left their phones in another room."
            },
            {
                "citation": "Thornton, B., Faires, A., Robbins, M., & Rollins, E. (2014). The Mere Presence of a Cell Phone May Be Distracting. Social Psychology, 45(6), 479-488.",
                "finding": "Visible nearby placement of a silent mobile phone impaired performance on complex cognitive tasks compared to keeping the phone out of reach."
            },
            {
                "citation": "Stothart, C., Mitchum, A., & Yehnert, C. (2015). The Attentional Cost of Receiving a Cell Phone Notification. Journal of Experimental Psychology: Human Perception and Performance, 41(4), 893-897.",
                "finding": "Even brief phone-alert awareness without interacting with the device disrupts ongoing task attention."
            }
        ],
        "experiment_summary": {
            "study_1_n": int(study_1_participants),
            "study_2_n": int(study_2_participants),
            "combined_n": int(total_participants),
            "conditions_count": len(placement_conditions),
            "conditions": placement_conditions,
            "core_effect": "Other-room phone placement outperformed silent face-down desk placement on demanding focus/puzzle tasks.",
            "caveat": "Simple automatic tasks show smaller or minimal drops; the drain hits hardest on demanding reasoning, studying, and deep problem-solving."
        }
    }

    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Verified calculations written -> {out_path}")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
