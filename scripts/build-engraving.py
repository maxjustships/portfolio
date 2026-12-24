#!/usr/bin/env python3
"""Build the hero portrait glyph field for the WASM engraving.

Reads public/assets/photo-lines.png (alpha = ink), samples it on a glyph grid and
writes public/assets/portrait-field.bin:

    byte 0  columns
    byte 1  rows
    then    cells * 2 bytes? no: 1 byte per cell  ->  glyph id (low nibble) | tier << 4

Glyph ids: 1 '·'  2 ':'  3 '+'  4 '×'  5 '-'  6 '/'  7 '|'  8 '\\'
Tiers:     1 faint  2 medium  3 white   (4 = orange, assigned at runtime by the wasm)

Usage:  /usr/bin/python3 scripts/build-engraving.py [--preview out.png]
"""
from __future__ import annotations

import argparse
import pathlib
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

COLS = 104
ROWS = 74
CORE_ALPHA = 0.45      # source alpha treated as a stroke pixel
BAND_PLUS = 2          # px from a stroke -> '+'
BAND_DOT = 5           # px from a stroke -> '·'

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "assets" / "photo-lines.png"
OUT = ROOT / "public" / "assets" / "portrait-field.bin"

DOT, COLON, PLUS, CROSS, HORIZ, SLASH, VERT, BSLASH = 1, 2, 3, 4, 5, 6, 7, 8
CHAR_OF = {DOT: "·", COLON: ":", PLUS: "+", CROSS: "×", HORIZ: "-", SLASH: "/", VERT: "|", BSLASH: "\\"}


def dilate(mask: np.ndarray) -> np.ndarray:
    out = mask.copy()
    out[1:, :] |= mask[:-1, :]
    out[:-1, :] |= mask[1:, :]
    out[:, 1:] |= mask[:, :-1]
    out[:, :-1] |= mask[:, 1:]
    out[1:, 1:] |= mask[:-1, :-1]
    out[:-1, :-1] |= mask[1:, 1:]
    out[1:, :-1] |= mask[:-1, 1:]
    out[:-1, 1:] |= mask[1:, :-1]
    return out


def distance_bands(mask: np.ndarray, steps: int) -> np.ndarray:
    """0 where mask; k after k dilation steps; large where farther than steps."""
    dist = np.full(mask.shape, 99, np.int16)
    cur = mask.copy()
    dist[cur] = 0
    for k in range(1, steps + 1):
        cur = dilate(cur) & ~mask
        hit = (dist == 99) & cur
        dist[hit] = k
    return dist


def smooth(a: np.ndarray) -> np.ndarray:
    out = a.copy()
    for _ in range(2):
        c = out.copy()
        c[1:, :] += out[:-1, :]
        c[:-1, :] += out[1:, :]
        c[:, 1:] += out[:, :-1]
        c[:, :-1] += out[:, 1:]
        out = c / 5.0
    return out


def glyph_from_angle(theta: np.ndarray) -> np.ndarray:
    """theta = gradient angle; stroke direction is perpendicular, folded to [0, pi)."""
    d = (theta + np.pi / 2) % np.pi
    out = np.full(theta.shape, BSLASH, np.uint8)
    out[d < np.pi / 8] = HORIZ
    out[(d >= np.pi / 8) & (d < 3 * np.pi / 8)] = SLASH
    out[(d >= 3 * np.pi / 8) & (d < 5 * np.pi / 8)] = VERT
    out[d >= 7 * np.pi / 8] = HORIZ
    return out


def build() -> tuple[int, int, np.ndarray]:
    im = Image.open(SRC).convert("RGBA")
    alpha = np.array(im)[..., 3].astype(np.float32) / 255.0
    h0, w0 = alpha.shape

    bands = distance_bands(alpha > CORE_ALPHA, max(BAND_PLUS, BAND_DOT))

    sm = smooth(alpha)
    gy, gx = np.gradient(sm)

    ys = np.linspace(0, h0, ROWS + 1).astype(int)
    xs = np.linspace(0, w0, COLS + 1).astype(int)

    field = np.zeros((ROWS, COLS), np.uint8)
    for j in range(ROWS):
        y0, y1 = ys[j], max(ys[j] + 1, ys[j + 1])
        for i in range(COLS):
            x0, x1 = xs[i], max(xs[i] + 1, xs[i + 1])
            d = int(bands[y0:y1, x0:x1].min())
            if d == 0:
                theta = 0.5 * np.arctan2(gy[y0:y1, x0:x1].sum(), gx[y0:y1, x0:x1].sum())
                g = int(glyph_from_angle(np.array([[theta]]))[0, 0])
                field[j, i] = g | (3 << 4)
            elif d <= BAND_PLUS:
                field[j, i] = PLUS | (2 << 4)
            elif d <= BAND_DOT:
                field[j, i] = DOT | (1 << 4)
    return COLS, ROWS, field


def preview(cols: int, rows: int, field: np.ndarray, path: str, cell=(8, 14), size=13) -> None:
    """Render the field with a monospace font, similar to how the page draws it."""
    font_path = "/usr/share/fonts/TTF/MesloLGSDZNerdFontMono-Regular.ttf"
    img = Image.new("RGB", (cols * cell[0], rows * cell[1]), (0, 0, 0))
    drw = ImageDraw.Draw(img)
    font = ImageFont.truetype(font_path, size)
    for j in range(rows):
        for i in range(cols):
            b = int(field[j, i])
            if not b:
                continue
            g, tier = b & 0x0F, (b >> 4) & 0x0F
            shade = {1: 120, 2: 190, 3: 255, 4: 255}.get(tier, 255)
            drw.text((i * cell[0], j * cell[1]), CHAR_OF[g], font=font, fill=(shade, shade, shade))
    img.save(path)
    print("preview ->", path, img.size)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", help="also write a PNG preview here")
    args = ap.parse_args()

    cols, rows, field = build()
    payload = bytes([cols, rows]) + field.astype(np.uint8).tobytes()
    OUT.write_bytes(payload)
    filled = int((field != 0).sum())
    print(f"wrote {OUT} ({len(payload)} bytes): {cols}x{rows} grid, {filled} marked cells ({filled / (cols * rows):.1%})")
    if args.preview:
        preview(cols, rows, field, args.preview)
    return 0


if __name__ == "__main__":
    sys.exit(main())
