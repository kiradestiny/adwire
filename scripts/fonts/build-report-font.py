#!/usr/bin/env python3
"""整 PDF 報告用嘅中文字形檔 public/fonts/report-tc.bin（只需要喺更換字體時行一次）。

用法：pip install fonttools
      python3 scripts/fonts/build-report-font.py NotoSansHK[wght].ttf public/fonts/report-tc.bin
字體：Noto Sans HK（SIL OFL 1.1），https://github.com/google/fonts/tree/main/ofl/notosanshk

點解唔直接放 TTF：Cloudflare Function 嘅 CPU 時間有限。呢個格式每個字形獨立而且已排序，
整 PDF 時只需要抽用到嘅字，唔使喺線上解析或者重組成個字體。

格式（big-endian）：
  "ARF1" | u16 字形數 | u16 upem | i16 ascent | i16 descent | head 54B | hhea 36B | maxp 32B
  u32 codepoint × n | u16 字寬 × n | u32 位移 × (n+1) | glyf 資料
  第 0 個係 .notdef（codepoint 0），其餘按 codepoint 排序。
"""
import struct
import sys
from io import BytesIO

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


def charset():
    cps = set(range(0x20, 0x7F)) | set(range(0xA0, 0x100))
    for hi in range(0x81, 0xFF):
        for lo in list(range(0x40, 0x7F)) + list(range(0xA1, 0xFF)):
            try:
                s = bytes([hi, lo]).decode("big5hkscs")
            except UnicodeDecodeError:
                continue
            if len(s) == 1:
                cps.add(ord(s))
    cps |= {ord(c) for c in "–—‘’“”•…™€→←↑↓✓✕≤≥≠×÷「」『』、。，．：；？！（）【】《》〈〉／～％＋－＝｜·"}
    return cps


def main(src, dst):
    font = instantiateVariableFont(TTFont(src), {"wght": 400})
    cmap, gs, glyf, hmtx = font.getBestCmap(), font.getGlyphSet(), font["glyf"], font["hmtx"]
    entries = [(0, ".notdef")] + sorted((c, cmap[c]) for c in charset() if c in cmap)

    widths, offsets, blob = [], [0], BytesIO()
    points = contours = 0
    for _, name in entries:
        if glyf[name].isComposite():
            rec = DecomposingRecordingPen(gs)
            gs[name].draw(rec)
            pen = TTGlyphPen(None)
            rec.replay(pen)
            g = pen.glyph()
        else:
            g = glyf[name]
        g.removeHinting()
        g.recalcBounds(glyf)
        data = g.compile(glyf) if g.numberOfContours else b""
        if g.numberOfContours:
            points = max(points, len(g.coordinates))
            contours = max(contours, g.numberOfContours)
        blob.write(data + b"\0" * (-len(data) % 4))
        offsets.append(blob.tell())
        widths.append(hmtx[name][0])

    head = bytearray(font.getTableData("head")) if font.reader else bytearray(font["head"].compile(font))
    struct.pack_into(">h", head, 50, 1)  # indexToLocFormat = long
    hhea = font["hhea"].compile(font)
    maxp = struct.pack(">I14H", 0x00010000, 0, points, contours, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)
    n = len(entries)
    assert (len(head), len(hhea), len(maxp)) == (54, 36, 32) and n < 65536
    with open(dst, "wb") as f:
        f.write(b"ARF1" + struct.pack(">HHhh", n, font["head"].unitsPerEm, font["hhea"].ascent, font["hhea"].descent))
        f.write(bytes(head) + hhea + maxp)
        f.write(struct.pack(f">{n}I", *(c for c, _ in entries)))
        f.write(struct.pack(f">{n}H", *widths))
        f.write(struct.pack(f">{n + 1}I", *offsets))
        f.write(blob.getvalue())
    print(n, "glyphs", blob.tell(), "bytes glyf")


if __name__ == "__main__":
    main(*sys.argv[1:3])
