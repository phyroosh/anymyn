#!/usr/bin/env python3
"""
Builds the EffectCraft 0.26.0 master project and 1080x1920 60 FPS render for:
"Learn Money Like a Baby — Part 4: How Insurance Actually Works (The Shared-Umbrella Jar Trick)"

Architecture:
  - 9 modular scene compositions (`S01_Hook` .. `S09_PocketRule`), each 1080x1920 @ 60 FPS
    in `advanced3D`, strictly obeying:
      * Luminance Pendulum (dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark)
      * YouTube Shorts Safe-Zone (Top 0-260px & Bottom 1350-1920px pure clean background;
        all Hero props Y: 280-790px and Kinetic Typography Y: 820-1265px)
      * Zero-Blank-Frame (Hero + Primary Text visible at opacity >= 90% at local t=0.0s)
      * Single Accent Color per scene + 4-Typeface hierarchy (Inter Display / TeX Gyre Pagella / Comfortaa / Nimbus Sans Narrow / JetBrains Mono)
  - 1 Master Composition (`LearnMoney_Part4`, 65.40s @ 60 FPS) sequencing all 9 scene comps
    across Whisper breath-pause windows with smooth wipe/iris transitions and the -13.5 LUFS
    smart-mixed audio stem (`public/audio/learn-money-part-4/master_audio.wav`).
"""

from __future__ import annotations

import argparse
import json
import subprocess
from pathlib import Path

ROOT = Path("/home/phyroosh/anymyn")
VIDEO_DIR = ROOT / "videos" / "learn-money-part-4"
PROJECT_DIR = VIDEO_DIR / "project"
ECPROJ_PATH = PROJECT_DIR / "learn_money_part_4.ecproj"
COMMANDS_PATH = PROJECT_DIR / "effectcraft_commands.json"
OUT_MP4 = ROOT / "out" / "learn-money-part-4-master.mp4"

ASSETS_DIR = ROOT / "public" / "assets" / "learn-money-part-4"
AUDIO_WAV = ROOT / "public" / "audio" / "learn-money-part-4" / "master_audio.wav"

MASTER_COMP = "LearnMoney_Part4"
WIDTH = 1080
HEIGHT = 1920
FPS = 60
TOTAL_DURATION = 65.40

# Exact Whisper breath-pause scene boundaries (comp seconds)
SCENES = [
    ("S01_Hook",        0.00,  5.84, "none"),
    ("S02_Umbrella",    5.84,  9.94, "linear_right"),
    ("S03_BikesFear",   9.94, 19.62, "linear_diag"),
    ("S04_GlassJar",   19.62, 31.27, "iris_open"),
    ("S05_StormCrash", 31.27, 41.91, "linear_left"),
    ("S06_JarRescue",  41.91, 47.28, "glass_flash"),
    ("S07_FloatCoins", 47.28, 55.08, "linear_right"),
    ("S08_PiggyContrast", 55.08, 58.96, "radial_wipe"),
    ("S09_PocketRule", 58.96, 65.40, "iris_open"),
]
TRANSITION_OVERLAP = 0.22


def cmd(command: str, **params) -> dict:
    return {"command": command, "params": params}


def add_eased_keys(
    steps: list[dict],
    layer: str,
    path: str,
    keyframes: list[tuple[float, object, float, float]],
) -> None:
    """Add keyframes (time, value, in_inf, out_inf) with smooth zero-speed Bezier ease."""
    for t, val, _, _ in keyframes:
        steps.append(cmd("prop.addKey", layer=layer, path=path, time=round(t, 4), value=val))
    for t, _, in_inf, out_inf in keyframes:
        if in_inf > 0:
            steps.append(
                cmd("keys.setEase", layer=layer, path=path, time=round(t, 4), side="in", speed=0.0, influence=in_inf)
            )
        if out_inf > 0:
            steps.append(
                cmd("keys.setEase", layer=layer, path=path, time=round(t, 4), side="out", speed=0.0, influence=out_inf)
            )


def add_scene_bg(
    steps: list[dict],
    name: str,
    c1: str,
    c2: str,
    c3: str,
    c4: str,
    base_hex: str,
) -> None:
    """Create a drifting 4-color studio backdrop keeping Top/Bottom dead-zones uniform and clean."""
    steps.append(cmd("layer.newSolid", name=name, color=base_hex))
    steps.append(cmd("effect.apply", effect="ec.generate.fourcolor", layers=[name]))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/point1", value=[140.0, 220.0]))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/color1", value=c1))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/point2", value=[940.0, 240.0]))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/color2", value=c2))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/point3", value=[160.0, 1640.0]))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/color3", value=c3))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/point4", value=[920.0, 1680.0]))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/positionsColors/color4", value=c4))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/blend", value=165.0))
    steps.append(
        cmd(
            "prop.setExpression",
            layer=name,
            path="effects/#1/positionsColors/point2",
            expression="[940 + Math.sin(time * 0.7) * 90, 240 + Math.cos(time * 0.6) * 70]",
        )
    )
    steps.append(
        cmd(
            "prop.setExpression",
            layer=name,
            path="effects/#1/positionsColors/point3",
            expression="[160 + Math.cos(time * 0.55) * 90, 1640 + Math.sin(time * 0.65) * 70]",
        )
    )


def add_hero_glow_scrim(
    steps: list[dict],
    name: str,
    color: str,
    pos: list[float],
    size: list[float],
    opacity: float = 34.0,
) -> None:
    """Add soft Gaussian radial aura behind hero props inside the Golden Action Box."""
    steps.append(
        cmd(
            "layer.newShape",
            kind="ellipse",
            name=name,
            size=size,
            fill=color,
            strokeType="none",
            position=pos,
        )
    )
    steps.append(cmd("effect.apply", effect="ec.blur.gaussian", layers=[name]))
    steps.append(cmd("prop.set", layer=name, path="effects/#1/blurriness", value=190.0))
    steps.append(cmd("prop.set", layer=name, path="transform/opacity", value=opacity))


def add_text_layer(
    steps: list[dict],
    name: str,
    text: str,
    font: str,
    style: str,
    size: int,
    fill: str,
    y_pos: float,
    tracking: int = 0,
    drop_shadow: bool = True,
    opacity_keys: list[tuple[float, object, float, float]] | None = None,
    pos_keys: list[tuple[float, object, float, float]] | None = None,
    scale_keys: list[tuple[float, object, float, float]] | None = None,
    drift_amp: float = 3.0,
) -> None:
    """Create a centered 2D editorial text layer with optional kinetic snap and gentle live drift."""
    steps.append(
        cmd(
            "layer.newText",
            text=text,
            name=name,
            font=font,
            style=style,
            size=size,
            fill=fill,
            tracking=tracking,
            justify="center",
            position=[540.0, y_pos],
        )
    )
    steps.append(cmd("layer.setSwitch", layers=[name], switch="motionBlur", value=True))
    if drop_shadow:
        steps.append(cmd("layer.style.dropShadow", layers=[name]))
    if opacity_keys:
        add_eased_keys(steps, name, "transform/opacity", opacity_keys)
    if scale_keys:
        add_eased_keys(steps, name, "transform/scale", scale_keys)
    if pos_keys:
        add_eased_keys(steps, name, "transform/position", pos_keys)
    elif drift_amp > 0:
        steps.append(
            cmd(
                "prop.setExpression",
                layer=name,
                path="transform/position",
                expression=f"[540, {y_pos} + Math.sin(time * 1.9) * {drift_amp}]",
            )
        )


def add_studio_3d_lights(steps: list[dict], rim_a: str, rim_b: str, center_y: float = 540.0) -> None:
    """Configure clean 3-point + Environment 3D lighting rig centered on the hero zone."""
    steps.append(cmd("layer.newLight", kind="Environment", name="EnvLight", color="#2B3D52", intensity=85.0))
    steps.append(
        cmd(
            "layer.newLight",
            kind="Spot",
            name="KeySpot",
            color="#FFFFFF",
            intensity=195.0,
            coneAngle=96.0,
            coneFeather=60.0,
            castsShadows=True,
            position=[260.0, 220.0, -760.0],
            poi=[540.0, center_y, 0.0],
        )
    )
    steps.append(cmd("layer.newLight", kind="Point", name="FrontFill", color="#DCEEFF", intensity=110.0, position=[540.0, center_y - 120.0, -720.0]))
    steps.append(cmd("layer.newLight", kind="Point", name="RimA", color=rim_a, intensity=210.0, position=[180.0, center_y - 140.0, 240.0]))
    steps.append(cmd("layer.newLight", kind="Point", name="RimB", color=rim_b, intensity=185.0, position=[900.0, center_y + 140.0, 220.0]))


def add_cutout_hero(
    steps: list[dict],
    item_name: str,
    layer_name: str,
    pos: list[float],
    base_scale: float,
    float_amp: float = 7.0,
    tilt_amp: float = 2.0,
    drop_shadow: bool = True,
    opacity_expr: str | None = None,
) -> None:
    """Place a pre-cutout RGBA PNG hero inside the Golden Action Box (visible at t=0)."""
    steps.append(cmd("layer.addItem", item=item_name, time=0.0, position=pos))
    # Rename newly added layer (top layer #1)
    steps.append(cmd("layer.rename", layer="#1", name=layer_name))
    steps.append(cmd("layer.setSwitch", layers=[layer_name], switch="motionBlur", value=True))
    if drop_shadow:
        steps.append(cmd("effect.apply", effect="ec.perspective.dropshadow", layers=[layer_name]))
        steps.append(cmd("prop.set", layer=layer_name, path="effects/#1/opacity", value=48.0))
        steps.append(cmd("prop.set", layer=layer_name, path="effects/#1/distance", value=18.0))
        steps.append(cmd("prop.set", layer=layer_name, path="effects/#1/softness", value=36.0))
    add_eased_keys(
        steps,
        layer_name,
        "transform/scale",
        [
            (0.0, [base_scale * 0.92, base_scale * 0.92, 100.0], 0, 88),
            (0.26, [base_scale, base_scale, 100.0], 88, 0),
        ],
    )
    add_eased_keys(
        steps,
        layer_name,
        "transform/opacity",
        [
            (0.0, 92.0, 0, 85),
            (0.18, 100.0, 85, 0),
        ],
    )
    if opacity_expr:
        steps.append(cmd("prop.setExpression", layer=layer_name, path="transform/opacity", expression=opacity_expr))
    steps.append(
        cmd(
            "prop.setExpression",
            layer=layer_name,
            path="transform/position",
            expression=f"[{pos[0]}, {pos[1]} + Math.sin(time * 2.1) * {float_amp}]",
        )
    )
    if tilt_amp > 0:
        steps.append(
            cmd(
                "prop.setExpression",
                layer=layer_name,
                path="transform/rotation",
                expression=f"Math.sin(time * 1.45) * {tilt_amp}",
            )
        )


def build_commands() -> list[dict]:
    steps: list[dict] = []

    # 0. Pre-import all studio cutouts + smart audio master at project root
    import_paths = [
        str(AUDIO_WAV),
        str(ASSETS_DIR / "s01_us_ten_dollar_bill_0_cutout.png"),
        str(ASSETS_DIR / "s02_open_yellow_umbrella_0_cutout.png"),
        str(ASSETS_DIR / "s03_shiny_bicycle_0_cutout.png"),
        str(ASSETS_DIR / "s04_glass_jar_dollar_coins_0_cutout.png"),
        str(ASSETS_DIR / "s08_pink_ceramic_piggy_bank_0_cutout.png"),
    ]
    steps.append(cmd("file.import", paths=import_paths))

    # =========================================================================
    # SCENE 1: THE ZERO-RETURN PUZZLE (0.00s - 5.84s, dur = 5.84 + overlap)
    # Luminance: DARK (#080808) | Accent: CRIMSON (#D32F2F)
    # =========================================================================
    s1_dur = 5.84 + TRANSITION_OVERLAP
    steps.append(
        cmd(
            "comp.new",
            name="S01_Hook",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s1_dur,
            background="#080808",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
            motionBlurSamples=8,
            adaptiveSampleLimit=16,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S01_BG", "#0A0A0D", "#180A0D", "#0B0B10", "#080808", "#080808")
    add_hero_glow_scrim(steps, "S01_Glow", "#D32F2F", [540.0, 545.0], [640.0, 640.0], opacity=30.0)
    add_studio_3d_lights(steps, "#D32F2F", "#FFFFFF", center_y=540.0)

    # 3D Obsidian & Crimson Void Ring behind $10 stack
    steps.append(
        cmd(
            "layer.new3dPrimitive",
            kind="torus",
            name="S01_VoidRingOuter",
            radius=225.0,
            tubeRadius=7.0,
            segments=80,
            rings=28,
            position=[540.0, 540.0, 30.0],
            baseColor="#D32F2F",
            metallic=0.88,
            roughness=0.20,
            emissive="#470A0A",
            castsShadows=False,
        )
    )
    steps.append(cmd("prop.setExpression", layer="S01_VoidRingOuter", path="transform/rotationX", expression="68 + time * 18"))
    steps.append(cmd("prop.setExpression", layer="S01_VoidRingOuter", path="transform/rotationY", expression="-18 + time * 24"))

    steps.append(
        cmd(
            "layer.new3dPrimitive",
            kind="torus",
            name="S01_VoidRingInner",
            radius=162.0,
            tubeRadius=5.0,
            segments=72,
            rings=24,
            position=[540.0, 540.0, 15.0],
            baseColor="#E5E7EB",
            metallic=0.92,
            roughness=0.16,
            emissive="#111827",
            castsShadows=False,
        )
    )
    steps.append(cmd("prop.setExpression", layer="S01_VoidRingInner", path="transform/rotationX", expression="-58 - time * 22"))
    steps.append(cmd("prop.setExpression", layer="S01_VoidRingInner", path="transform/rotationY", expression="28 + time * 18"))

    # Hero Cutout: US $10 Stack
    add_cutout_hero(
        steps,
        "s01_us_ten_dollar_bill_0_cutout.png",
        "S01_TenBill",
        pos=[540.0, 535.0],
        base_scale=64.0,
        float_amp=8.0,
        tilt_amp=2.2,
    )

    # Kinetic Typography (Zero-Blank-Frame visible at t=0.0s, inside Y: 820-1240)
    add_text_layer(
        steps,
        "S01_Eyebrow",
        "EVERY MONTH",
        font="JetBrains Mono",
        style="Bold",
        size=34,
        fill="#CBD5E1",
        y_pos=840.0,
        tracking=200,
        opacity_keys=[(0.0, 95.0, 0, 70), (0.2, 100.0, 70, 0)],
    )
    add_text_layer(
        steps,
        "S01_HeroLine1",
        "PAY $10",
        font="Inter Display",
        style="Black",
        size=108,
        fill="#FFFFFF",
        y_pos=960.0,
        tracking=20,
        opacity_keys=[(0.0, 94.0, 0, 80), (0.18, 100.0, 80, 0)],
        scale_keys=[(0.0, [94.0, 94.0, 100.0], 0, 85), (0.22, [100.0, 100.0, 100.0], 85, 0)],
    )
    # "$0 BACK?" hits right at 1.98s ("get $0 back?")
    add_text_layer(
        steps,
        "S01_HeroLine2",
        "GET $0 BACK?",
        font="Inter Display",
        style="Black",
        size=96,
        fill="#D32F2F",
        y_pos=1085.0,
        tracking=20,
        opacity_keys=[(0.0, 0.0, 0, 0), (1.92, 0.0, 0, 85), (2.10, 100.0, 85, 0)],
        scale_keys=[(1.92, [122.0, 122.0, 100.0], 0, 88), (2.22, [100.0, 100.0, 100.0], 88, 0)],
    )
    # "bad deal?" pops at 3.74s ("Sounds like a terrible deal, right?")
    add_text_layer(
        steps,
        "S01_Subline",
        "sounds like a terrible deal?",
        font="TeX Gyre Pagella",
        style="Bold Italic",
        size=46,
        fill="#E5E7EB",
        y_pos=1195.0,
        opacity_keys=[(0.0, 0.0, 0, 0), (3.72, 0.0, 0, 80), (3.95, 100.0, 80, 0)],
    )

    # =========================================================================
    # SCENE 2: THE GIANT SHARED UMBRELLA FLIP (5.84s - 9.94s, dur = 4.10s)
    # Luminance: LIGHT (#EBEBEB) | Accent: EMERALD (#22A06B)
    # =========================================================================
    s2_dur = 4.10 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S02_Umbrella",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s2_dur,
            background="#EBEBEB",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S02_BG", "#F2F2EE", "#E2EAE4", "#EBEBEB", "#E4ECE6", "#EBEBEB")

    # SVG Protective Shield Arc drawing cleanly behind umbrella via Trim Paths
    umbrella_arc_svg = (
        '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">'
        '<circle cx="300" cy="300" r="245" fill="none" stroke="#22A06B" stroke-width="10" stroke-linecap="round"/>'
        '<circle cx="300" cy="300" r="215" fill="none" stroke="#085B3A" stroke-width="3" stroke-dasharray="18 14"/>'
        '</svg>'
    )
    steps.append(cmd("edit.pasteSvg", svg=umbrella_arc_svg, name="S02_ShieldArc"))
    steps.append(cmd("prop.set", layer="S02_ShieldArc", path="transform/position", value=[540.0, 540.0, 0.0]))
    steps.append(cmd("prop.set", layer="S02_ShieldArc", path="transform/opacity", value=75.0))
    steps.append(cmd("layer.addShapeItem", layer="S02_ShieldArc", kind="trim"))
    add_eased_keys(steps, "S02_ShieldArc", "contents/trim/end", [(0.0, 35.0, 0, 80), (0.85, 100.0, 80, 0)])
    steps.append(cmd("prop.setExpression", layer="S02_ShieldArc", path="transform/rotation", expression="time * 8"))

    # Hero Cutout: Open Bright Yellow Umbrella
    add_cutout_hero(
        steps,
        "s02_open_yellow_umbrella_0_cutout.png",
        "S02_UmbrellaHero",
        pos=[540.0, 535.0],
        base_scale=60.0,
        float_amp=9.0,
        tilt_amp=2.6,
    )

    add_text_layer(
        steps,
        "S02_HeroLine1",
        "NOPE.",
        font="Inter Display",
        style="Black",
        size=118,
        fill="#22A06B",
        y_pos=885.0,
        drop_shadow=False,
        opacity_keys=[(0.0, 96.0, 0, 80), (0.16, 100.0, 80, 0)],
        scale_keys=[(0.0, [94.0, 94.0, 100.0], 0, 85), (0.24, [100.0, 100.0, 100.0], 85, 0)],
    )
    # "SHARED UMBRELLA" lands around 1.45s into S02 ("buying a spot under a giant shared umbrella")
    add_text_layer(
        steps,
        "S02_HeroLine2",
        "ONE GIANT\nSHARED UMBRELLA",
        font="Nimbus Sans Narrow",
        style="Bold",
        size=74,
        fill="#191919",
        y_pos=1025.0,
        tracking=120,
        drop_shadow=False,
        opacity_keys=[(0.0, 0.0, 0, 0), (1.30, 0.0, 0, 85), (1.58, 100.0, 85, 0)],
        scale_keys=[(1.30, [92.0, 92.0, 100.0], 0, 85), (1.62, [100.0, 100.0, 100.0], 85, 0)],
    )

    # =========================================================================
    # SCENE 3: 100 KIDS ON BIKES & $1,000 CRASH FEAR (9.94s - 19.62s, dur = 9.68s)
    # Luminance: ACCENT (#085B3A) | Accent: WARM GOLD (#FFF0BD)
    # =========================================================================
    s3_dur = 9.68 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S03_BikesFear",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s3_dur,
            background="#085B3A",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S03_BG", "#085C3B", "#075435", "#0A6642", "#075234", "#085B3A")
    add_hero_glow_scrim(steps, "S03_Glow", "#FFF0BD", [540.0, 550.0], [520.0, 440.0], opacity=20.0)

    # Radial 24-node Repeater ring symbolizing the 100 town riders (strictly inside Y: 290-800)
    steps.append(
        cmd(
            "layer.newShape",
            kind="ellipse",
            name="S03_RiderRing",
            size=[12.0, 12.0],
            fill="#C8E6D9",
            strokeType="none",
            position=[540.0, 550.0],
        )
    )
    steps.append(cmd("prop.set", layer="S03_RiderRing", path="contents/group/contents/ellipse/position", value=[0.0, -245.0]))
    steps.append(cmd("layer.addShapeItem", layer="S03_RiderRing", kind="repeater"))
    steps.append(cmd("prop.set", layer="S03_RiderRing", path="contents/repeater/copies", value=24.0))
    steps.append(cmd("prop.set", layer="S03_RiderRing", path="contents/repeater/transform/position", value=[0.0, 0.0]))
    steps.append(cmd("prop.set", layer="S03_RiderRing", path="contents/repeater/transform/rotation", value=15.0))
    steps.append(cmd("prop.set", layer="S03_RiderRing", path="transform/opacity", value=55.0))
    steps.append(cmd("prop.setExpression", layer="S03_RiderRing", path="transform/rotation", expression="time * 12"))

    # Hero Cutout: Shiny Bicycle
    add_cutout_hero(
        steps,
        "s03_shiny_bicycle_0_cutout.png",
        "S03_BikeHero",
        pos=[540.0, 545.0],
        base_scale=60.0,
        float_amp=7.0,
        tilt_amp=1.5,
    )

    add_text_layer(
        steps,
        "S03_Eyebrow",
        "100 TOWN RIDERS",
        font="JetBrains Mono",
        style="Bold",
        size=34,
        fill="#C8E6D9",
        y_pos=840.0,
        tracking=180,
        opacity_keys=[(0.0, 95.0, 0, 75), (0.2, 100.0, 75, 0)],
    )
    add_text_layer(
        steps,
        "S03_HeroLine1",
        "ONE $1,000 CRASH?",
        font="Inter Display",
        style="Black",
        size=84,
        fill="#FFFFFF",
        y_pos=955.0,
        opacity_keys=[(0.0, 95.0, 0, 80), (0.2, 100.0, 80, 0)],
        scale_keys=[(0.0, [94.0, 94.0, 100.0], 0, 85), (0.25, [100.0, 100.0, 100.0], 85, 0)],
    )
    # "NOT IN YOUR SHOE!" arrives around 7.15s into S03 (17.14s comp time)
    add_text_layer(
        steps,
        "S03_Subline",
        "Nobody hides $1,000 in a shoe!",
        font="TeX Gyre Pagella",
        style="Bold Italic",
        size=52,
        fill="#FFF0BD",
        y_pos=1085.0,
        opacity_keys=[(0.0, 0.0, 0, 0), (7.05, 0.0, 0, 85), (7.30, 100.0, 85, 0)],
        scale_keys=[(7.05, [90.0, 90.0, 100.0], 0, 85), (7.35, [100.0, 100.0, 100.0], 85, 0)],
    )

    # =========================================================================
    # SCENE 4: THE SHARED $1,000 GLASS JAR (19.62s - 31.27s, dur = 11.65s)
    # Luminance: DARK (#080808) | Accent: ELECTRIC CYAN (#00E5FF)
    # =========================================================================
    s4_dur = 11.65 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S04_GlassJar",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s4_dur,
            background="#080808",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
            motionBlurSamples=8,
            adaptiveSampleLimit=16,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S04_BG", "#070C14", "#06212E", "#090B14", "#06080C", "#080808")
    add_hero_glow_scrim(steps, "S04_Glow", "#00E5FF", [540.0, 540.0], [540.0, 540.0], opacity=28.0)
    add_studio_3d_lights(steps, "#00E5FF", "#FFF0BD", center_y=540.0)

    # 3D Pedestal Disk & Rotating Cyan Containment Torus
    steps.append(
        cmd(
            "layer.new3dPrimitive",
            kind="cylinder",
            name="S04_JarPedestal",
            radius=185.0,
            height=20.0,
            segments=64,
            position=[540.0, 785.0, 20.0],
            baseColor="#172433",
            metallic=0.94,
            roughness=0.16,
            emissive="#042430",
            castsShadows=False,
        )
    )
    steps.append(cmd("prop.set", layer="S04_JarPedestal", path="transform/rotationX", value=8.0))
    steps.append(cmd("prop.setExpression", layer="S04_JarPedestal", path="transform/rotationY", expression="time * 24"))

    steps.append(
        cmd(
            "layer.new3dPrimitive",
            kind="torus",
            name="S04_PoolRing",
            radius=250.0,
            tubeRadius=6.5,
            segments=88,
            rings=28,
            position=[540.0, 540.0, 25.0],
            baseColor="#00E5FF",
            metallic=0.92,
            roughness=0.14,
            emissive="#004C59",
            castsShadows=False,
        )
    )
    steps.append(cmd("prop.setExpression", layer="S04_PoolRing", path="transform/rotationX", expression="70 + time * 16"))
    steps.append(cmd("prop.setExpression", layer="S04_PoolRing", path="transform/rotationY", expression="time * 32"))

    # Particle Fountain / Coin Drops into Jar (tightly aimed into jar mouth above Y=780px)
    steps.append(cmd("layer.newSolid", name="S04_Particles", color="#000000"))
    steps.append(cmd("layer.setBlendMode", layers=["S04_Particles"], mode="Screen"))
    steps.append(cmd("layer.addMask", layer="S04_Particles", shape="rect", rect=[140.0, 250.0, 800.0, 520.0]))
    steps.append(cmd("layer.mask.set", layer="S04_Particles", mask=1, field="feather", value=60.0))
    steps.append(cmd("effect.apply", effect="ec.sim.ccparticleworld", layers=["S04_Particles"]))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/producer/producerY", value=-0.34))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/producer/radiusX", value=0.14))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/producer/radiusY", value=0.03))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/physics/animation", value=1))  # Direction Axis
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/physics/directionAxis/axisY", value=1.0))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/physics/velocity", value=0.24))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/physics/gravity", value=0.38))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/particle/particleType", value=1))  # Shaded Sphere
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/particle/birthSize", value=0.055))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/particle/deathSize", value=0.025))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/particle/birthColor", value="#FFF0BD"))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/particle/deathColor", value="#00E5FF"))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/birthRate", value=3.4))
    steps.append(cmd("prop.set", layer="S04_Particles", path="effects/#1/longevity", value=0.62))
    add_eased_keys(steps, "S04_Particles", "transform/opacity", [(0.0, 26.0, 0, 70), (3.1, 84.0, 70, 0)])

    # Hexagonal Shockwave right on "Boom!" (t_local = 7.86s -> 27.48s comp)
    steps.append(cmd("layer.newSolid", name="S04_BoomWave", color="#000000"))
    steps.append(cmd("layer.setBlendMode", layers=["S04_BoomWave"], mode="Screen"))
    steps.append(cmd("effect.apply", effect="ec.generate.radiowaves", layers=["S04_BoomWave"]))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveType", value=0))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/polygon/sides", value=6.0))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/producerPoint", value=[540.0, 540.0]))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveMotion/frequency", value=0.9))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveMotion/expansion", value=260.0))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveMotion/lifespan", value=1.3))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveStroke/color", value="#00E5FF"))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveStroke/startWidth", value=7.0))
    steps.append(cmd("prop.set", layer="S04_BoomWave", path="effects/#1/waveStroke/endWidth", value=1.0))
    add_eased_keys(
        steps,
        "S04_BoomWave",
        "transform/opacity",
        [(0.0, 0.0, 0, 0), (7.80, 0.0, 0, 80), (7.95, 78.0, 80, 50), (9.8, 0.0, 70, 0)],
    )

    # Hero Cutout: Glass Jar with Dollars & Gold Coins + Light Sweep
    add_cutout_hero(
        steps,
        "s04_glass_jar_dollar_coins_0_cutout.png",
        "S04_JarHero",
        pos=[540.0, 540.0],
        base_scale=56.0,
        float_amp=6.0,
        tilt_amp=1.2,
    )
    steps.append(cmd("effect.apply", effect="ec.generate.cclightsweep", layers=["S04_JarHero"]))
    steps.append(cmd("prop.set", layer="S04_JarHero", path="effects/#2/lightColor", value="#B8FBFF"))
    steps.append(cmd("prop.set", layer="S04_JarHero", path="effects/#2/width", value=85.0))
    add_eased_keys(
        steps,
        "S04_JarHero",
        "effects/#2/center",
        [(7.75, [220.0, 540.0], 0, 80), (8.75, [860.0, 540.0], 80, 0)],
    )

    add_text_layer(
        steps,
        "S04_Eyebrow",
        "100 × $10 / MONTH",
        font="JetBrains Mono",
        style="Bold",
        size=34,
        fill="#00E5FF",
        y_pos=840.0,
        tracking=140,
        opacity_keys=[(0.0, 95.0, 0, 75), (0.2, 100.0, 75, 0)],
    )
    add_text_layer(
        steps,
        "S04_HeroLine1",
        "SHARED JAR",
        font="Inter Display",
        style="Black",
        size=94,
        fill="#FFFFFF",
        y_pos=960.0,
        opacity_keys=[(0.0, 95.0, 0, 80), (0.2, 100.0, 80, 0)],
    )
    # "BOOM! $1,000!" explodes right at 7.86s ("Boom! Now that shared jar holds a thousand bucks")
    add_text_layer(
        steps,
        "S04_HeroLine2",
        "BOOM!  $1,000",
        font="Inter Display",
        style="Black",
        size=86,
        fill="#00E5FF",
        y_pos=1085.0,
        opacity_keys=[(0.0, 0.0, 0, 0), (7.80, 0.0, 0, 88), (7.96, 100.0, 88, 0)],
        scale_keys=[(7.80, [132.0, 132.0, 100.0], 0, 90), (8.08, [100.0, 100.0, 100.0], 90, 0)],
    )

    # =========================================================================
    # SCENE 5: 99 SUNNY RIDES VS 1 STORMY CRASH (31.27s - 41.91s, dur = 10.64s)
    # Luminance: LIGHT (#EBEBEB) | Accent: CRIMSON (#D32F2F)
    # =========================================================================
    s5_dur = 10.64 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S05_StormCrash",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s5_dur,
            background="#EBEBEB",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S05_BG", "#F7F3E3", "#EBEBEB", "#E4E6EB", "#DCDFE6", "#EBEBEB")
    # Storm mood shift at 5.27s local ("Until one Stormy Tuesday hits")
    steps.append(cmd("effect.apply", effect="ec.color.brightnesscontrast", layers=["S05_BG"]))
    add_eased_keys(steps, "S05_BG", "effects/#2/brightness", [(0.0, 0.0, 0, 0), (5.20, 0.0, 0, 80), (6.00, -145.0, 80, 0)])

    # Sunny Golden Rays SVG (visible at t=0, fades smoothly as storm hits at 5.27s)
    sun_svg = (
        '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">'
        '<circle cx="300" cy="300" r="145" fill="none" stroke="#F59E0B" stroke-width="10" stroke-dasharray="28 24"/>'
        '<circle cx="300" cy="300" r="210" fill="none" stroke="#FBBF24" stroke-width="5" stroke-dasharray="14 26"/>'
        '</svg>'
    )
    steps.append(cmd("edit.pasteSvg", svg=sun_svg, name="S05_SunRing"))
    steps.append(cmd("prop.set", layer="S05_SunRing", path="transform/position", value=[540.0, 540.0, 0.0]))
    steps.append(cmd("prop.setExpression", layer="S05_SunRing", path="transform/rotation", expression="time * 18"))
    add_eased_keys(steps, "S05_SunRing", "transform/opacity", [(0.0, 85.0, 0, 0), (5.10, 85.0, 0, 75), (5.80, 0.0, 75, 0)])

    # Hero Cutout: Bike (with sharp crash jolt at 8.03s local = 39.30s "Crash!")
    add_cutout_hero(
        steps,
        "s03_shiny_bicycle_0_cutout.png",
        "S05_Bike",
        pos=[540.0, 545.0],
        base_scale=60.0,
        float_amp=5.0,
        tilt_amp=1.0,
    )
    steps.append(
        cmd(
            "prop.setExpression",
            layer="S05_Bike",
            path="transform/position",
            expression=(
                "var tCrash = time - 8.03; "
                "var jolt = (tCrash >= 0 && tCrash < 0.55) ? Math.sin(tCrash * 48) * Math.exp(-tCrash * 7) * 26 : 0; "
                "[540 + jolt, 545 + Math.sin(time * 2.1) * 5 - Math.abs(jolt) * 0.4]"
            ),
        )
    )
    steps.append(
        cmd(
            "prop.setExpression",
            layer="S05_Bike",
            path="transform/rotation",
            expression=(
                "var tCrash = time - 8.03; "
                "(tCrash >= 0) ? Math.min(1.0, tCrash * 3.5) * -14 : Math.sin(time * 1.4) * 1.2"
            ),
        )
    )

    # Heavy Storm Rain (`ec.sim.ccrainfall`) turning on at 5.27s ("Until one Stormy Tuesday"), masked to Action Box
    steps.append(cmd("layer.newSolid", name="S05_StormRain", color="#000000"))
    steps.append(cmd("layer.setBlendMode", layers=["S05_StormRain"], mode="Screen"))
    steps.append(cmd("layer.addMask", layer="S05_StormRain", shape="rect", rect=[60.0, 260.0, 960.0, 1020.0]))
    steps.append(cmd("layer.mask.set", layer="S05_StormRain", mask=1, field="feather", value=85.0))
    steps.append(cmd("effect.apply", effect="ec.sim.ccrainfall", layers=["S05_StormRain"]))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/drops", value=3600.0))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/size", value=2.4))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/speed", value=5200.0))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/wind", value=1200.0))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/color", value="#CBD5E1"))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/opacity", value=48.0))
    steps.append(cmd("prop.set", layer="S05_StormRain", path="effects/#1/compositeWithOriginal", value=False))
    add_eased_keys(steps, "S05_StormRain", "transform/opacity", [(0.0, 0.0, 0, 0), (5.20, 0.0, 0, 80), (5.75, 100.0, 80, 0)])

    add_text_layer(
        steps,
        "S05_HeroLine1",
        "99 SUNNY RIDES",
        font="Inter Display",
        style="Black",
        size=78,
        fill="#191919",
        y_pos=885.0,
        drop_shadow=False,
        opacity_keys=[(0.0, 96.0, 0, 80), (0.18, 100.0, 80, 0), (5.20, 100.0, 0, 75), (5.65, 0.0, 75, 0)],
    )
    add_text_layer(
        steps,
        "S05_SubSunny",
        "feels wasted...",
        font="TeX Gyre Pagella",
        style="Bold Italic",
        size=46,
        fill="#525252",
        y_pos=965.0,
        drop_shadow=False,
        opacity_keys=[(0.0, 0.0, 0, 0), (3.25, 0.0, 0, 80), (3.50, 100.0, 80, 0), (5.20, 100.0, 0, 75), (5.65, 0.0, 75, 0)],
    )
    # "CRASH!" hits at 7.98s local (39.30s comp)
    add_text_layer(
        steps,
        "S05_HeroCrash",
        "CRASH!",
        font="Inter Display",
        style="Black",
        size=126,
        fill="#EF4444",
        y_pos=960.0,
        drop_shadow=True,
        opacity_keys=[(0.0, 0.0, 0, 0), (7.95, 0.0, 0, 90), (8.08, 100.0, 90, 0)],
        scale_keys=[(7.95, [136.0, 136.0, 100.0], 0, 92), (8.22, [100.0, 100.0, 100.0], 92, 0)],
    )
    add_text_layer(
        steps,
        "S05_SubCrash",
        "1 stormy Tuesday wrecks the bike",
        font="JetBrains Mono",
        style="Bold",
        size=32,
        fill="#FFFFFF",
        y_pos=1090.0,
        drop_shadow=True,
        opacity_keys=[(0.0, 0.0, 0, 0), (5.15, 0.0, 0, 85), (5.45, 100.0, 85, 0)],
    )

    # =========================================================================
    # SCENE 6: PAID IN ONE SHOT RESCUE (41.91s - 47.28s, dur = 5.37s)
    # Luminance: ACCENT (#085B3A) | Accent: WARM GOLD (#FFF0BD)
    # =========================================================================
    s6_dur = 5.37 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S06_JarRescue",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s6_dur,
            background="#085B3A",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S06_BG", "#085E3C", "#075536", "#0A6642", "#075234", "#085B3A")
    add_hero_glow_scrim(steps, "S06_Glow", "#FFF0BD", [540.0, 545.0], [520.0, 480.0], opacity=24.0)

    # Warm Gold Shield Circle via Trim Paths (strictly below Y=290)
    shield_svg = (
        '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">'
        '<circle cx="300" cy="300" r="225" fill="none" stroke="#FFF0BD" stroke-width="11" stroke-linecap="round"/>'
        '</svg>'
    )
    steps.append(cmd("edit.pasteSvg", svg=shield_svg, name="S06_ShieldCircle"))
    steps.append(cmd("prop.set", layer="S06_ShieldCircle", path="transform/position", value=[540.0, 545.0, 0.0]))
    steps.append(cmd("layer.addShapeItem", layer="S06_ShieldCircle", kind="trim"))
    add_eased_keys(steps, "S06_ShieldCircle", "contents/trim/end", [(0.0, 40.0, 0, 85), (1.10, 100.0, 85, 0)])

    add_cutout_hero(
        steps,
        "s04_glass_jar_dollar_coins_0_cutout.png",
        "S06_JarHero",
        pos=[540.0, 540.0],
        base_scale=56.0,
        float_amp=7.0,
        tilt_amp=1.0,
    )
    steps.append(cmd("effect.apply", effect="ec.generate.cclightsweep", layers=["S06_JarHero"]))
    steps.append(cmd("prop.set", layer="S06_JarHero", path="effects/#2/lightColor", value="#FFF0BD"))
    steps.append(cmd("prop.set", layer="S06_JarHero", path="effects/#2/width", value=95.0))
    add_eased_keys(steps, "S06_JarHero", "effects/#2/center", [(2.3, [200.0, 540.0], 0, 80), (3.4, [880.0, 540.0], 80, 0)])

    add_text_layer(
        steps,
        "S06_Eyebrow",
        "$1,000 REPAIR BILL",
        font="JetBrains Mono",
        style="Bold",
        size=34,
        fill="#C8E6D9",
        y_pos=840.0,
        tracking=160,
        opacity_keys=[(0.0, 95.0, 0, 75), (0.18, 100.0, 75, 0)],
    )
    add_text_layer(
        steps,
        "S06_HeroLine1",
        "PAID IN FULL.",
        font="Inter Display",
        style="Black",
        size=96,
        fill="#FFF0BD",
        y_pos=965.0,
        opacity_keys=[(0.0, 92.0, 0, 85), (0.20, 100.0, 85, 0)],
        scale_keys=[(0.0, [94.0, 94.0, 100.0], 0, 88), (0.26, [100.0, 100.0, 100.0], 88, 0)],
    )
    add_text_layer(
        steps,
        "S06_Subline",
        "IN ONE SHOT",
        font="Nimbus Sans Narrow",
        style="Bold",
        size=64,
        fill="#FFFFFF",
        y_pos=1085.0,
        tracking=180,
        opacity_keys=[(0.0, 0.0, 0, 0), (3.40, 0.0, 0, 88), (3.65, 100.0, 88, 0)],
    )

    # =========================================================================
    # SCENE 7: HOW THE JAR-KEEPER EARNS MONEY (47.28s - 55.08s, dur = 7.80s)
    # Luminance: DARK (#080808) | Accent: ELECTRIC CYAN (#00E5FF)
    # =========================================================================
    s7_dur = 7.80 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S07_FloatCoins",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s7_dur,
            background="#080808",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
            motionBlurSamples=8,
            adaptiveSampleLimit=16,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S07_BG", "#070B14", "#062333", "#090B14", "#06080D", "#080808")
    add_hero_glow_scrim(steps, "S07_Glow", "#00E5FF", [540.0, 540.0], [520.0, 480.0], opacity=26.0)
    add_studio_3d_lights(steps, "#00E5FF", "#D97706", center_y=540.0)
    steps.append(cmd("prop.set", layer="KeySpot", path="lightOptions/intensity", value=135.0))
    steps.append(cmd("prop.set", layer="FrontFill", path="lightOptions/intensity", value=75.0))

    # 3D Stacked PBR Brushed Gold & Cyan Coins
    coin_specs = [
        ("S07_Coin1", [380.0, 620.0, 0.0], "#B45309", 0.0),
        ("S07_Coin2", [540.0, 555.0, -30.0], "#D97706", 1.2),
        ("S07_Coin3", [700.0, 490.0, -10.0], "#0891B2", 2.4),
    ]
    for cname, cpos, ccol, phase in coin_specs:
        steps.append(
            cmd(
                "layer.new3dPrimitive",
                kind="cylinder",
                name=cname,
                radius=68.0,
                height=18.0,
                segments=64,
                position=cpos,
                baseColor=ccol,
                metallic=0.92,
                roughness=0.22,
                emissive="#120B00",
                castsShadows=True,
            )
        )
        steps.append(cmd("prop.setExpression", layer=cname, path="transform/rotationX", expression=f"72 + Math.sin(time * 1.8 + {phase}) * 10"))
        steps.append(cmd("prop.setExpression", layer=cname, path="transform/rotationY", expression=f"time * 52 + {phase * 40}"))
        steps.append(
            cmd(
                "prop.setExpression",
                layer=cname,
                path="transform/position",
                expression=f"[{cpos[0]}, {cpos[1]} + Math.sin(time * 2.1 + {phase}) * 12, {cpos[2]}]",
            )
        )

    # Rising Float Growth Curve SVG via Trim Paths
    curve_svg = (
        '<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">'
        '<path d="M 60 320 Q 240 280 350 185 T 540 70" fill="none" stroke="#00E5FF" stroke-width="10" stroke-linecap="round"/>'
        '<path d="M 495 68 L 545 66 L 540 116" fill="none" stroke="#00E5FF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
        '</svg>'
    )
    steps.append(cmd("edit.pasteSvg", svg=curve_svg, name="S07_FloatCurve"))
    steps.append(cmd("prop.set", layer="S07_FloatCurve", path="transform/position", value=[540.0, 535.0, 0.0]))
    steps.append(cmd("layer.addShapeItem", layer="S07_FloatCurve", kind="trim"))
    add_eased_keys(steps, "S07_FloatCurve", "contents/trim/end", [(0.0, 28.0, 0, 75), (4.6, 48.0, 60, 75), (6.1, 100.0, 85, 0)])

    add_text_layer(
        steps,
        "S07_Eyebrow",
        "HOW THE JAR-KEEPER EARNS",
        font="JetBrains Mono",
        style="Bold",
        size=32,
        fill="#00E5FF",
        y_pos=840.0,
        tracking=120,
        opacity_keys=[(0.0, 95.0, 0, 75), (0.2, 100.0, 75, 0)],
    )
    add_text_layer(
        steps,
        "S07_HeroLine1",
        "GROW THE\nWAITING PILE",
        font="Inter Display",
        style="Black",
        size=84,
        fill="#FFFFFF",
        y_pos=965.0,
        opacity_keys=[(0.0, 92.0, 0, 80), (0.2, 100.0, 80, 0)],
    )
    add_text_layer(
        steps,
        "S07_Subline",
        "& keep the leftover coins",
        font="Comfortaa",
        style="Bold",
        size=40,
        fill="#FFF0BD",
        y_pos=1135.0,
        opacity_keys=[(0.0, 0.0, 0, 0), (5.80, 0.0, 0, 85), (6.10, 100.0, 85, 0)],
    )

    # =========================================================================
    # SCENE 8: NOT A PIGGY BANK CONTRAST (55.08s - 58.96s, dur = 3.88s)
    # Luminance: LIGHT (#EBEBEB) | Accent: CRIMSON (#D32F2F)
    # =========================================================================
    s8_dur = 3.88 + TRANSITION_OVERLAP * 2
    steps.append(
        cmd(
            "comp.new",
            name="S08_PiggyContrast",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s8_dur,
            background="#EBEBEB",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S08_BG", "#F2ECEC", "#EBEBEB", "#EAE6E6", "#E2DCDC", "#EBEBEB")

    add_cutout_hero(
        steps,
        "s08_pink_ceramic_piggy_bank_0_cutout.png",
        "S08_PiggyHero",
        pos=[540.0, 535.0],
        base_scale=72.0,
        float_amp=5.0,
        tilt_amp=1.5,
    )

    # Bold Crimson X-Strike over Piggy Bank ("Insurance isn't a piggy bank" -> 1.80s local)
    red_x_svg = (
        '<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">'
        '<path d="M 90 90 L 410 410" fill="none" stroke="#D32F2F" stroke-width="26" stroke-linecap="round"/>'
        '<path d="M 410 90 L 90 410" fill="none" stroke="#D32F2F" stroke-width="26" stroke-linecap="round"/>'
        '</svg>'
    )
    steps.append(cmd("edit.pasteSvg", svg=red_x_svg, name="S08_RedX"))
    steps.append(cmd("prop.set", layer="S08_RedX", path="transform/position", value=[540.0, 535.0, 0.0]))
    steps.append(cmd("layer.addShapeItem", layer="S08_RedX", kind="trim"))
    add_eased_keys(steps, "S08_RedX", "contents/trim/end", [(0.0, 0.0, 0, 0), (1.70, 0.0, 0, 88), (2.25, 100.0, 88, 0)])

    add_text_layer(
        steps,
        "S08_Eyebrow",
        "POCKET RULE",
        font="JetBrains Mono",
        style="Bold",
        size=34,
        fill="#525252",
        y_pos=840.0,
        tracking=180,
        drop_shadow=False,
        opacity_keys=[(0.0, 96.0, 0, 75), (0.15, 100.0, 75, 0)],
    )
    add_text_layer(
        steps,
        "S08_HeroLine1",
        "NOT A\nPIGGY BANK",
        font="Inter Display",
        style="Black",
        size=96,
        fill="#D32F2F",
        y_pos=965.0,
        drop_shadow=False,
        opacity_keys=[(0.0, 95.0, 0, 80), (0.18, 100.0, 80, 0)],
    )

    # =========================================================================
    # SCENE 9: ONE GIANT SHARED UMBRELLA RESOLUTION (58.96s - 65.40s, dur = 6.44s)
    # Luminance: DARK (#080808) | Resolution Cyan (#38E1E5) + Warm Glow (#FFF0BD)
    # =========================================================================
    s9_dur = 6.44 + TRANSITION_OVERLAP
    steps.append(
        cmd(
            "comp.new",
            name="S09_PocketRule",
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=s9_dur,
            background="#080808",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
            motionBlurSamples=8,
            adaptiveSampleLimit=16,
        )
    )
    steps.append(cmd("comp.setSwitch", switch="motionBlur", value=True))
    add_scene_bg(steps, "S09_BG", "#070B10", "#08171F", "#090C11", "#06080A", "#080808")
    add_hero_glow_scrim(steps, "S09_WarmGlow", "#FFF0BD", [540.0, 560.0], [480.0, 460.0], opacity=22.0)

    # Atmospheric Gentle Rain in Background (Masked strictly inside Action Box so Top/Bottom dead-zones stay pristine)
    steps.append(cmd("layer.newSolid", name="S09_SoftRain", color="#000000"))
    steps.append(cmd("layer.setBlendMode", layers=["S09_SoftRain"], mode="Screen"))
    steps.append(cmd("layer.addMask", layer="S09_SoftRain", shape="rect", rect=[60.0, 290.0, 960.0, 960.0]))
    steps.append(cmd("layer.mask.set", layer="S09_SoftRain", mask=1, field="feather", value=60.0))
    steps.append(cmd("effect.apply", effect="ec.sim.ccrainfall", layers=["S09_SoftRain"]))
    steps.append(cmd("prop.set", layer="S09_SoftRain", path="effects/#1/drops", value=2000.0))
    steps.append(cmd("prop.set", layer="S09_SoftRain", path="effects/#1/size", value=1.8))
    steps.append(cmd("prop.set", layer="S09_SoftRain", path="effects/#1/speed", value=3600.0))
    steps.append(cmd("prop.set", layer="S09_SoftRain", path="effects/#1/color", value="#38E1E5"))
    steps.append(cmd("prop.set", layer="S09_SoftRain", path="effects/#1/opacity", value=20.0))
    steps.append(cmd("prop.set", layer="S09_SoftRain", path="effects/#1/compositeWithOriginal", value=False))

    # Glowing Cyan Shield Dome SVG + Protected Bike + Umbrella (strictly below Y=300px)
    res_shield_svg = (
        '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">'
        '<circle cx="300" cy="300" r="240" fill="none" stroke="#38E1E5" stroke-width="8"/>'
        '<circle cx="300" cy="300" r="216" fill="none" stroke="#FFF0BD" stroke-width="3" stroke-dasharray="20 16"/>'
        '</svg>'
    )
    steps.append(cmd("edit.pasteSvg", svg=res_shield_svg, name="S09_ShieldRing"))
    steps.append(cmd("prop.set", layer="S09_ShieldRing", path="transform/position", value=[540.0, 560.0, 0.0]))
    steps.append(cmd("effect.apply", effect="ec.stylize.glow", layers=["S09_ShieldRing"]))
    steps.append(cmd("prop.set", layer="S09_ShieldRing", path="effects/#1/threshold", value=45.0))
    steps.append(cmd("prop.set", layer="S09_ShieldRing", path="effects/#1/radius", value=22.0))
    steps.append(cmd("prop.set", layer="S09_ShieldRing", path="effects/#1/intensity", value=1.0))
    steps.append(cmd("prop.setExpression", layer="S09_ShieldRing", path="transform/rotation", expression="time * 6"))

    # Protected Bicycle at bottom of shield + Umbrella sheltering cleanly above it (inside Y: 310-790)
    add_cutout_hero(
        steps,
        "s03_shiny_bicycle_0_cutout.png",
        "S09_BikeSafe",
        pos=[540.0, 675.0],
        base_scale=31.0,
        float_amp=3.0,
        tilt_amp=0.6,
    )
    add_cutout_hero(
        steps,
        "s02_open_yellow_umbrella_0_cutout.png",
        "S09_UmbrellaShield",
        pos=[540.0, 460.0],
        base_scale=38.0,
        float_amp=5.0,
        tilt_amp=1.4,
    )

    add_text_layer(
        steps,
        "S09_HeroEyebrow",
        "ONE SHARED",
        font="Nimbus Sans Narrow",
        style="Bold",
        size=64,
        fill="#38E1E5",
        y_pos=870.0,
        tracking=220,
        opacity_keys=[(0.0, 95.0, 0, 80), (0.20, 100.0, 80, 0)],
    )
    add_text_layer(
        steps,
        "S09_HeroTitle",
        "UMBRELLA",
        font="Inter Display",
        style="Black",
        size=108,
        fill="#FFFFFF",
        y_pos=980.0,
        opacity_keys=[(0.0, 94.0, 0, 85), (0.24, 100.0, 85, 0)],
    )
    add_text_layer(
        steps,
        "S09_PocketRule",
        "ONE BAD STORM CAN'T WIPE YOU OUT",
        font="JetBrains Mono",
        style="Bold",
        size=34,
        fill="#FFF0BD",
        y_pos=1095.0,
        tracking=60,
        opacity_keys=[(0.0, 0.0, 0, 0), (2.30, 0.0, 0, 85), (2.65, 100.0, 85, 0)],
    )
    add_text_layer(
        steps,
        "S09_Disclaimer",
        "Educational content only · Not financial or insurance advice",
        font="Inter",
        style="Regular",
        size=22,
        fill="#CBD5E1",
        y_pos=1245.0,
        drop_shadow=False,
        drift_amp=0.0,
        opacity_keys=[(0.0, 82.0, 0, 0), (5.50, 82.0, 0, 0)],
    )

    # =========================================================================
    # MASTER COMPOSITION (`LearnMoney_Part4`): 9 Precomps + Transitions + Audio
    # =========================================================================
    steps.append(
        cmd(
            "comp.new",
            name=MASTER_COMP,
            width=WIDTH,
            height=HEIGHT,
            frameRate=FPS,
            duration=TOTAL_DURATION,
            background="#080808",
            renderer="advanced3D",
            shutterAngle=180,
            shutterPhase=-90,
            open=True,
        )
    )

    # Add smart-mixed master audio at t=0.0s
    steps.append(cmd("layer.addItem", item="master_audio.wav", time=0.0))
    steps.append(cmd("layer.rename", layer="#1", name="MasterAudio"))

    # Add all 9 scene precomps sequentially (back-to-front so higher scenes wipe on top!)
    for idx, (comp_name, start_s, end_s, trans_type) in enumerate(SCENES):
        layer_start = max(0.0, start_s - (TRANSITION_OVERLAP if idx > 0 else 0.0))
        steps.append(cmd("layer.addItem", item=comp_name, time=round(layer_start, 4)))
        steps.append(cmd("layer.rename", layer="#1", name=f"Clip_{comp_name}"))

        if trans_type == "linear_right":
            steps.append(cmd("effect.apply", effect="ec.transition.linearwipe", layers=[f"Clip_{comp_name}"]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/angle", value=-90.0))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/feather", value=48.0))
            add_eased_keys(steps, f"Clip_{comp_name}", "effects/#1/completion", [(0.0, 100.0, 0, 80), (TRANSITION_OVERLAP, 0.0, 80, 0)])
        elif trans_type == "linear_left":
            steps.append(cmd("effect.apply", effect="ec.transition.linearwipe", layers=[f"Clip_{comp_name}"]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/angle", value=90.0))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/feather", value=48.0))
            add_eased_keys(steps, f"Clip_{comp_name}", "effects/#1/completion", [(0.0, 100.0, 0, 80), (TRANSITION_OVERLAP, 0.0, 80, 0)])
        elif trans_type == "linear_diag":
            steps.append(cmd("effect.apply", effect="ec.transition.linearwipe", layers=[f"Clip_{comp_name}"]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/angle", value=135.0))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/feather", value=36.0))
            add_eased_keys(steps, f"Clip_{comp_name}", "effects/#1/completion", [(0.0, 100.0, 0, 80), (TRANSITION_OVERLAP, 0.0, 80, 0)])
        elif trans_type == "iris_open":
            steps.append(cmd("effect.apply", effect="ec.transition.ccradialscalewipe", layers=[f"Clip_{comp_name}"]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/center", value=[540.0, 960.0]))
            add_eased_keys(steps, f"Clip_{comp_name}", "effects/#1/completion", [(0.0, 100.0, 0, 85), (TRANSITION_OVERLAP, 0.0, 85, 0)])
        elif trans_type == "radial_wipe":
            steps.append(cmd("effect.apply", effect="ec.transition.radialwipe", layers=[f"Clip_{comp_name}"]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/center", value=[540.0, 960.0]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/feather", value=36.0))
            add_eased_keys(steps, f"Clip_{comp_name}", "effects/#1/completion", [(0.0, 100.0, 0, 80), (TRANSITION_OVERLAP, 0.0, 80, 0)])
        elif trans_type == "glass_flash":
            steps.append(cmd("effect.apply", effect="ec.transition.linearwipe", layers=[f"Clip_{comp_name}"]))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/angle", value=0.0))
            steps.append(cmd("prop.set", layer=f"Clip_{comp_name}", path="effects/#1/feather", value=80.0))
            add_eased_keys(steps, f"Clip_{comp_name}", "effects/#1/completion", [(0.0, 100.0, 0, 85), (TRANSITION_OVERLAP, 0.0, 85, 0)])

    return steps


def run_cli(*args: str) -> None:
    cmd_line = [
        "flatpak",
        "run",
        f"--filesystem={ROOT}",
        "ai.storyteller.effectcraft",
        *args,
    ]
    # Note: flatpak --command=effectcraft-cli must sit before app ID
    cmd_line = [
        "flatpak",
        "run",
        f"--filesystem={ROOT}",
        "--command=effectcraft-cli",
        "ai.storyteller.effectcraft",
        *args,
    ]
    print("+", " ".join(cmd_line))
    subprocess.run(cmd_line, check=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Build EffectCraft .ecproj and/or render MP4 for learn-money-part-4.")
    parser.add_argument("--build-only", action="store_true", help="Only build .ecproj without rendering full MP4.")
    parser.add_argument("--render-only", action="store_true", help="Only render MP4 from existing .ecproj.")
    args = parser.parse_args()

    PROJECT_DIR.mkdir(parents=True, exist_ok=True)
    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)

    if not args.render_only:
        steps = build_commands()
        COMMANDS_PATH.write_text(json.dumps(steps, indent=2), encoding="utf-8")
        print(f"Generated {len(steps)} EffectCraft commands -> {COMMANDS_PATH}")
        run_cli(
            "--empty",
            "--gpu",
            "--save-as",
            str(ECPROJ_PATH),
            "run",
            "--commands",
            str(COMMANDS_PATH),
        )
        print(f"Saved EffectCraft project -> {ECPROJ_PATH}")

    if not args.build_only:
        run_cli(
            "--project",
            str(ECPROJ_PATH),
            "--gpu",
            "render",
            "--comp",
            MASTER_COMP,
            "--out",
            str(OUT_MP4),
            "--format",
            "h264",
            "--audio",
            "on",
            "--progress",
        )
        print(f"Rendered master MP4 -> {OUT_MP4}")


if __name__ == "__main__":
    main()
