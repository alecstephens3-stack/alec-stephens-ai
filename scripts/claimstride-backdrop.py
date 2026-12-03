"""Backdrops for /claimstride (3 Dec 2026): ocean contour lines (Alec's pick of three, 3 Dec 2026).
Adapted from topo() in the vault's artifacts/linkedin-banner/build.py.
Rules kept: lines from two hills never cross.
Run: python3 scripts/claimstride-backdrop.py   (writes public/claimstride/*.svg)"""
import math, pathlib
OUT = pathlib.Path(__file__).resolve().parents[1] / "public" / "claimstride"
OCEAN = "#0E7FA8"

def hill(cx, cy, rings, step, ph, squash=1.45):
    p = []
    for i in range(1, rings + 1):
        r0 = i * step
        pts = []
        for a in range(0, 360, 3):
            th = math.radians(a)
            rr = r0 * (1 + .12 * math.sin(3 * th + ph + i * .12) + .06 * math.sin(5 * th - ph) + .04 * math.sin(2 * th + i * .25))
            pts.append((cx + rr * math.cos(th) * squash, cy + rr * math.sin(th)))
        d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z"
        op = max(.07, .30 - i * .014); sw = 1.5 if i % 5 == 0 else 1.0
        p.append(f'<path d="{d}" stroke="{OCEAN}" stroke-opacity="{op:.2f}" stroke-width="{sw}"/>')
    return "".join(p)

def contours(name, W, H, hills):
    body = "".join(hill(*h) for h in hills)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" fill="none" '
           f'stroke-linejoin="round">{body}</svg>')
    (OUT / name).write_text(svg); print(name, len(svg) // 1024, "KB")

# Hero: one hill off the top right, its rings sweeping in behind the headline. Lower: one hill off the bottom left.
contours("contour-top.svg", 1600, 1200, [(1500, 120, 20, 44, 0.4)])
contours("contour-low.svg", 1600, 1100, [(60, 980, 18, 46, 1.9)])
