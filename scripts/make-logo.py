"""Kurdish Tech logo (direction C): a 21-ray sun held by two red arcs of one ring.

python scripts/make-logo.py   -> public/brand/*.svg and public/favicon.svg
"""
import math, os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
INK, GOLD, RED = "#14171F", "#F2B33D", "#D7372F"
GOLD_LIGHT = "#D18E14"  # on light backgrounds bright gold washes out
N, STEP = 21, 360 / 21


def pt(r, deg):
    a = math.radians(deg - 90)
    return f"{200 + r * math.cos(a):.2f},{200 + r * math.sin(a):.2f}"


def rays(r_base, r_tip, frac):
    h = STEP * frac
    return "".join(
        f'<polygon points="{pt(r_tip, i * STEP)} {pt(r_base, i * STEP - h)} {pt(r_base, i * STEP + h)}"/>'
        for i in range(N)
    )


def arcs(color):
    r = 152
    x = 200 + r * math.cos(math.radians(130))
    y1 = 200 - r * math.sin(math.radians(130))
    s = f'fill="none" stroke="{color}" stroke-width="16" stroke-linecap="round"'
    return (
        f'<path {s} d="M {x:.1f},{y1:.1f} A {r} {r} 0 0 0 {x:.1f},{400 - y1:.1f}"/>'
        f'<path {s} d="M {400 - x:.1f},{y1:.1f} A {r} {r} 0 0 1 {400 - x:.1f},{400 - y1:.1f}"/>'
    )


def logo(tile=None, gold=GOLD, red=RED):
    """tile: None (transparent), 'rounded' (app icon) or 'square' (full bleed, for avatars)."""
    bg = {"rounded": f'<rect width="400" height="400" rx="88" fill="{INK}"/>',
          "square": f'<rect width="400" height="400" fill="{INK}"/>'}.get(tile, "")
    sun = f'<g fill="{gold}">{rays(64, 112, 0.30)}</g><circle cx="200" cy="200" r="52" fill="{gold}"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">{bg}{arcs(red)}{sun}</svg>\n'


def favicon():
    # Too few pixels for the arcs: a big disc and short, fat rays.
    sun = f'<g fill="{GOLD}">{rays(70, 140, 0.36)}</g><circle cx="200" cy="200" r="80" fill="{GOLD}"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" rx="88" fill="{INK}"/>{sun}</svg>\n'


files = {
    "brand/kurdish-tech-logo.svg": logo("rounded"),
    "brand/kurdish-tech-logo-square.svg": logo("square"),
    "brand/kurdish-tech-mark.svg": logo(),
    "brand/kurdish-tech-mark-light.svg": logo(gold=GOLD_LIGHT),
    "brand/kurdish-tech-mark-mono.svg": logo(gold="#FFFFFF", red="#FFFFFF"),
    "favicon.svg": favicon(),
}
for name, svg in files.items():
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
        f.write(svg)
print("wrote", len(files), "files")
