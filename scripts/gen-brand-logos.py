"""Genera las tres direcciones de logo de Nexura Labs como SVG (texto convertido a curvas)."""
import io
import os
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

REPO = "/Users/pabloascencao/Documents/Codigo/nexuralabs"
MEDIA = os.path.join(REPO, ".next/dev/static/media")
OUT = os.path.join(REPO, "public/brand-exploration")

NAVY = "#0F1B2D"
CYAN = "#1FB2D6"  # sobre oscuro
CYAN_ON_LIGHT = "#0B87A8"  # sobre claro (contraste >= 3:1 con blanco)
LIME = "#A3D63A"
LIME_ON_LIGHT = "#5E9A12"
WHITE = "#FFFFFF"
SUB_ON_DARK = "#9FB0C3"
SUB_ON_LIGHT = "#5B6472"

FONTS = {
    "manrope": "a343f882a40d2cc9-s.p.07.o8jnvxu78u.woff2",
    "sora": "c41ca59f1c34ba31-s.p.0xxb547n1hn74.woff2",
    "space": "0c89a48fa5027cee-s.p.0rd3rjvnnhw7n.woff2",
}


def f(n):
    return f"{n:.2f}".rstrip("0").rstrip(".")


# --- Símbolos (viewBox 0 0 64 64) -------------------------------------------------


def sym_a(main, accent):
    """Marco: hexágono en línea + N monolínea adentro + punto de acento."""
    import math

    r, cx, cy = 27.5, 32, 32
    pts = [(cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))) for a in (-90, -30, 30, 90, 150, 210)]
    hexd = "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts) + "Z"
    return (
        f'<path d="{hexd}" fill="none" stroke="{main}" stroke-width="5" stroke-linejoin="round"/>'
        f'<path d="M{f(pts[0][0])} {f(pts[0][1])}L{f(pts[1][0])} {f(pts[1][1])}" stroke="{accent}" stroke-width="5" stroke-linecap="round"/>'
        f'<path d="M23 42V22L41 42V22" fill="none" stroke="{main}" stroke-width="5" stroke-linecap="square" stroke-linejoin="miter"/>'
    )


def sym_b(main, accent):
    """Escudo: hexágono sólido alargado hacia abajo, N calada, punta inferior lima."""
    body = "M32 3L57 15.5V40L40.33 54H23.67L7 40V15.5Z"
    n = "M20 44V20H26.5L38 37V20H44V44H37.5L26 27V44Z"
    tip = "M26.64 56.5H37.36L32 61Z"
    return (
        f'<path d="{body}{n}" fill="{main}" fill-rule="evenodd"/>'
        f'<path d="{tip}" fill="{accent}"/>'
    )


def sym_c(main, accent):
    """Guardia: la N son dos lados del hexágono + su diagonal; dos chevrones la resguardan."""
    return (
        f'<path d="M12 43.55V20.45L52 43.55V20.45" fill="none" stroke="{main}" stroke-width="6" stroke-linejoin="miter" stroke-linecap="butt"/>'
        f'<path d="M12 15.45L32 3.9L52 15.45" fill="none" stroke="{main}" stroke-width="6" stroke-linejoin="miter"/>'
        f'<path d="M12 48.55L32 60.1L52 48.55" fill="none" stroke="{accent}" stroke-width="6" stroke-linejoin="miter"/>'
    )


DIRECTIONS = {
    "a-marco": {"sym": sym_a, "font": "manrope", "w1": 800, "w2": 500},
    "b-escudo": {"sym": sym_b, "font": "sora", "w1": 600, "w2": 300},
    "c-guardia": {"sym": sym_c, "font": "space", "w1": 700, "w2": 400},
}

# --- Wordmark a curvas -------------------------------------------------------------

_cache = {}


def font_at(key, weight):
    k = (key, weight)
    if k not in _cache:
        t = TTFont(os.path.join(MEDIA, FONTS[key]))
        inst = instantiateVariableFont(t, {"wght": weight})
        buf = io.BytesIO()
        inst.flavor = None
        inst.save(buf)
        buf.seek(0)
        _cache[k] = TTFont(buf)
    return _cache[k]


def text_paths(key, weight, text, x0, baseline, cap_px, tracking_em):
    """Devuelve (d, ancho) del texto en coordenadas del SVG."""
    t = font_at(key, weight)
    upm = t["head"].unitsPerEm
    cap = getattr(t["OS/2"], "sCapHeight", 0) or int(upm * 0.7)
    s = cap_px / cap
    gs = t.getGlyphSet()
    cmap = t.getBestCmap()
    hmtx = t["hmtx"]
    x = x0
    parts = []
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs, ntos=lambda v: f(v))
        tp = TransformPen(pen, (s, 0, 0, -s, x, baseline))
        gs[g].draw(tp)
        parts.append(pen.getCommands())
        adv = hmtx[g][0] * s
        x += adv + (tracking_em * upm * s if i < len(text) - 1 else 0)
    return "".join(parts), x - x0


def svg(w, h, inner):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}">{inner}</svg>\n'


def lockup(d, on_dark):
    main = CYAN if on_dark else CYAN_ON_LIGHT
    accent = LIME if on_dark else LIME_ON_LIGHT
    c1 = WHITE if on_dark else NAVY
    c2 = SUB_ON_DARK if on_dark else SUB_ON_LIGHT
    cap = 22
    baseline = 32 + cap / 2
    x = 64 + 18
    d1, w1 = text_paths(d["font"], d["w1"], "NEXURA", x, baseline, cap, 0.06)
    gap = cap * 0.55
    d2, w2 = text_paths(d["font"], d["w2"], "LABS", x + w1 + gap, baseline, cap, 0.06)
    total = x + w1 + gap + w2 + 2
    inner = d["sym"](main, accent) + f'<path d="{d1}" fill="{c1}"/><path d="{d2}" fill="{c2}"/>'
    return svg(total, 64, inner)


def favicon(d):
    s = 0.74
    off = 32 - 32 * s
    return svg(
        64,
        64,
        f'<rect width="64" height="64" rx="14" fill="{NAVY}"/>'
        f'<g transform="translate({f(off)} {f(off)}) scale({s})">{d["sym"](CYAN, LIME)}</g>',
    )


def main():
    for name, d in DIRECTIONS.items():
        out = os.path.join(OUT, name)
        os.makedirs(out, exist_ok=True)
        files = {
            "symbol": svg(64, 64, d["sym"](CYAN, LIME)),
            "symbol-on-light": svg(64, 64, d["sym"](CYAN_ON_LIGHT, LIME_ON_LIGHT)),
            "symbol-mono-white": svg(64, 64, d["sym"](WHITE, WHITE)),
            "symbol-mono-navy": svg(64, 64, d["sym"](NAVY, NAVY)),
            "lockup-on-dark": lockup(d, True),
            "lockup-on-light": lockup(d, False),
            "favicon": favicon(d),
        }
        for fname, content in files.items():
            with open(os.path.join(out, f"{fname}.svg"), "w") as fh:
                fh.write(content)
        print(name, "ok")


if __name__ == "__main__":
    sys.exit(main())
