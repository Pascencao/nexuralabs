"""Genera el logo de Nexura Labs (dirección "Marco") en public/brand y los íconos del sitio en public/.

Uso (requiere fonttools, brotli y Pillow; macOS por `sips`):
    python scripts/gen-brand-logos.py path/a/Manrope-variable.woff2

La fuente es la Manrope variable que descarga next/font (buscala en .next/**/static/media).
Los SVG resultantes no dependen de ninguna fuente: el wordmark queda convertido a curvas.
"""
import io
import math
import os
import subprocess
import sys
import tempfile

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(REPO, "public")
BRAND = os.path.join(PUBLIC, "brand")

NAVY = "#0F1B2D"
CYAN = "#1FB2D6"  # sobre oscuro
CYAN_ON_LIGHT = "#0B87A8"  # sobre claro (>= 3:1, objeto gráfico)
LIME = "#A3D63A"
LIME_ON_LIGHT = "#5E9A12"
WHITE = "#FFFFFF"
SUB_ON_DARK = "#9FB0C3"
SUB_ON_LIGHT = "#5B6472"


def f(n):
    return f"{n:.2f}".rstrip("0").rstrip(".")


def symbol(main, accent, stroke=5.0):
    """Hexágono en línea, una arista de acento y la N monolínea adentro (viewBox 0 0 64 64)."""
    r = 30 - stroke / 2
    pts = [(32 + r * math.cos(math.radians(a)), 32 + r * math.sin(math.radians(a))) for a in (-90, -30, 30, 90, 150, 210)]
    hexd = "M" + "L".join(f"{f(x)} {f(y)}" for x, y in pts) + "Z"
    w = f(stroke)
    return (
        f'<path d="{hexd}" fill="none" stroke="{main}" stroke-width="{w}" stroke-linejoin="round"/>'
        f'<path d="M{f(pts[0][0])} {f(pts[0][1])}L{f(pts[1][0])} {f(pts[1][1])}" stroke="{accent}" stroke-width="{w}" stroke-linecap="round"/>'
        f'<path d="M23 42V22L41 42V22" fill="none" stroke="{main}" stroke-width="{w}" stroke-linecap="square"/>'
    )


def load_font(path, weight):
    inst = instantiateVariableFont(TTFont(path), {"wght": weight})
    inst.flavor = None
    buf = io.BytesIO()
    inst.save(buf)
    buf.seek(0)
    return TTFont(buf)


def text_path(font, text, x0, baseline, cap_px, tracking_em):
    upm = font["head"].unitsPerEm
    s = cap_px / font["OS/2"].sCapHeight
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    x, parts = x0, []
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs, ntos=f)
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
        parts.append(pen.getCommands())
        x += hmtx[g][0] * s + (tracking_em * upm * s if i < len(text) - 1 else 0)
    return "".join(parts), x - x0


def svg(w, h, inner, title="Nexura Labs"):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{inner}</svg>\n"
    )


def lockup(bold, light, main, accent, c1, c2):
    cap = 22
    baseline = 32 + cap / 2
    x = 82
    d1, w1 = text_path(bold, "NEXURA", x, baseline, cap, 0.06)
    gap = cap * 0.55
    d2, w2 = text_path(light, "LABS", x + w1 + gap, baseline, cap, 0.06)
    inner = symbol(main, accent) + f'<path d="{d1}" fill="{c1}"/><path d="{d2}" fill="{c2}"/>'
    return svg(x + w1 + gap + w2 + 2, 64, inner)


def tile(scale, rx, stroke):
    off = 32 - 32 * scale
    rect = f'<rect width="64" height="64" rx="{rx}" fill="{NAVY}"/>' if rx else f'<rect width="64" height="64" fill="{NAVY}"/>'
    return svg(64, 64, rect + f'<g transform="translate({f(off)} {f(off)}) scale({scale})">{symbol(CYAN, LIME, stroke)}</g>')


def write(path, content):
    with open(path, "w") as fh:
        fh.write(content)


def rasterize(svg_path, png_path, size):
    subprocess.run(["sips", "-s", "format", "png", "-z", str(size), str(size), svg_path, "--out", png_path], check=True, capture_output=True)


def main(font_path):
    os.makedirs(BRAND, exist_ok=True)
    bold, light = load_font(font_path, 800), load_font(font_path, 500)

    files = {
        "nexura-symbol.svg": svg(64, 64, symbol(CYAN, LIME)),
        "nexura-symbol-on-light.svg": svg(64, 64, symbol(CYAN_ON_LIGHT, LIME_ON_LIGHT)),
        "nexura-symbol-mono-white.svg": svg(64, 64, symbol(WHITE, WHITE)),
        "nexura-symbol-mono-navy.svg": svg(64, 64, symbol(NAVY, NAVY)),
        "nexura-lockup-on-dark.svg": lockup(bold, light, CYAN, LIME, WHITE, SUB_ON_DARK),
        "nexura-lockup-on-light.svg": lockup(bold, light, CYAN_ON_LIGHT, LIME_ON_LIGHT, NAVY, SUB_ON_LIGHT),
        "nexura-lockup-mono-white.svg": lockup(bold, light, WHITE, WHITE, WHITE, WHITE),
        "nexura-lockup-mono-navy.svg": lockup(bold, light, NAVY, NAVY, NAVY, NAVY),
    }
    for name, content in files.items():
        write(os.path.join(BRAND, name), content)

    # Favicon: azulejo navy redondeado con trazos más gruesos para que se lea a 16 px.
    favicon = tile(0.8, 14, 6.5)
    write(os.path.join(PUBLIC, "favicon.svg"), favicon)
    # Ícono a sangre (apple-touch-icon y manifest): iOS/Android recortan las esquinas; el símbolo queda en la zona segura.
    full = tile(0.6, 0, 5.5)

    with tempfile.TemporaryDirectory() as tmp:
        fav_svg, full_svg = os.path.join(tmp, "fav.svg"), os.path.join(tmp, "full.svg")
        write(fav_svg, favicon)
        write(full_svg, full)
        rasterize(full_svg, os.path.join(PUBLIC, "apple-touch-icon.png"), 180)
        rasterize(full_svg, os.path.join(PUBLIC, "icon-192.png"), 192)
        rasterize(full_svg, os.path.join(PUBLIC, "icon-512.png"), 512)

        from PIL import Image

        sizes = [16, 32, 48]
        frames = []
        for size in sizes:
            p = os.path.join(tmp, f"fav-{size}.png")
            rasterize(fav_svg, p, size)
            frames.append(Image.open(p).convert("RGBA"))
        frames[-1].save(os.path.join(PUBLIC, "favicon.ico"), sizes=[(s, s) for s in sizes], append_images=frames[:-1])

    print("ok")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
