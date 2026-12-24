/**
 * 畀客人睇嘅 SEO／GEO 檢測報告 PDF（A4、中文字內嵌、只帶用到嘅字，所以檔案細）。
 * 純邏輯：字形檔由 handler 讀入（public/fonts/report-tc.bin，格式見 scripts/fonts/build-report-font.py）。
 */
import type { AuditActionItem, SeoGeoAuditReport } from "./seo-geo-audit.ts";

// ── 字形檔 ─────────────────────────────────────────────────────

export interface ReportFont {
  count: number;
  upem: number;
  ascent: number;
  descent: number;
  bytes: Uint8Array;
  view: DataView;
  cpAt: number;
  widthAt: number;
  offsetAt: number;
  glyfAt: number;
}

export function loadReportFont(buf: ArrayBuffer): ReportFont {
  const view = new DataView(buf);
  if (buf.byteLength < 200 || view.getUint32(0) !== 0x41524631) throw new Error("report font: bad file");
  const count = view.getUint16(4);
  const cpAt = 12 + 54 + 36 + 32;
  const widthAt = cpAt + count * 4;
  const offsetAt = widthAt + count * 2;
  return {
    count,
    upem: view.getUint16(6),
    ascent: view.getInt16(8),
    descent: view.getInt16(10),
    bytes: new Uint8Array(buf),
    view,
    cpAt,
    widthAt,
    offsetAt,
    glyfAt: offsetAt + (count + 1) * 4,
  };
}

function findGlyph(f: ReportFont, cp: number): number {
  let lo = 1;
  let hi = f.count - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const v = f.view.getUint32(f.cpAt + mid * 4);
    if (v === cp) return mid;
    if (v < cp) lo = mid + 1;
    else hi = mid - 1;
  }
  return 0;
}

/** 記錄用到嘅字，並重新編號成細字體。 */
class FontSubset {
  readonly font: ReportFont;
  private ids = new Map<number, number>();
  /** 字 → [字形編號, 字寬]，慳返重複搜尋 */
  private seen = new Map<string, [number, number]>();
  readonly source: number[] = [0];
  readonly codepoints: number[] = [0];

  constructor(font: ReportFont) {
    this.font = font;
  }

  private look(ch: string): [number, number] {
    let v = this.seen.get(ch);
    if (!v) {
      const g = findGlyph(this.font, ch.codePointAt(0)!);
      v = [g, this.font.view.getUint16(this.font.widthAt + g * 2)];
      this.seen.set(ch, v);
    }
    return v;
  }

  /** 字體冇嘅字（例如 emoji）直接略過，唔會出方格。 */
  clean(s: string): string {
    let out = "";
    for (const ch of s.normalize("NFC").replace(/\s+/g, " ")) {
      if (this.look(ch)[0]) out += ch;
    }
    return out.replace(/ {2,}/g, " ").trim();
  }

  width(s: string, size: number): number {
    let w = 0;
    for (const ch of s) w += this.look(ch)[1];
    return (w * size) / this.font.upem;
  }

  hex(s: string): string {
    let out = "";
    for (const ch of s) {
      const cp = ch.codePointAt(0)!;
      let id = this.ids.get(cp);
      if (id === undefined) {
        id = this.source.length;
        this.ids.set(cp, id);
        this.source.push(this.look(ch)[0]);
        this.codepoints.push(cp);
      }
      out += id.toString(16).padStart(4, "0");
    }
    return out;
  }

  widths(): number[] {
    return this.source.map((g) => Math.round((this.font.view.getUint16(this.font.widthAt + g * 2) * 1000) / this.font.upem));
  }

  buildTtf(): Uint8Array {
    const { font: f, source } = this;
    const n = source.length;
    const range = (g: number) => [f.view.getUint32(f.offsetAt + g * 4), f.view.getUint32(f.offsetAt + g * 4 + 4)] as const;
    const glyfLen = source.reduce((sum, g) => sum + range(g)[1] - range(g)[0], 0);
    const glyf = new Uint8Array(glyfLen);
    const loca = new Uint8Array((n + 1) * 4);
    const hmtx = new Uint8Array(n * 4);
    const locaV = new DataView(loca.buffer);
    const hmtxV = new DataView(hmtx.buffer);
    let at = 0;
    source.forEach((g, i) => {
      const [a, b] = range(g);
      glyf.set(f.bytes.subarray(f.glyfAt + a, f.glyfAt + b), at);
      hmtxV.setUint16(i * 4, f.view.getUint16(f.widthAt + g * 2));
      hmtxV.setInt16(i * 4 + 2, b > a ? f.view.getInt16(f.glyfAt + a + 2) : 0);
      at += b - a;
      locaV.setUint32((i + 1) * 4, at);
    });
    const head = f.bytes.slice(12, 66);
    const hhea = f.bytes.slice(66, 102);
    const maxp = f.bytes.slice(102, 134);
    new DataView(head.buffer).setUint32(8, 0);
    new DataView(hhea.buffer).setUint16(34, n);
    new DataView(maxp.buffer).setUint16(4, n);

    const tables: [string, Uint8Array][] = [["glyf", glyf], ["head", head], ["hhea", hhea], ["hmtx", hmtx], ["loca", loca], ["maxp", maxp]];
    const pad = (x: number) => (x + 3) & ~3;
    const total = tables.reduce((s, [, t]) => s + pad(t.length), 12 + tables.length * 16);
    const out = new Uint8Array(total);
    const v = new DataView(out.buffer);
    v.setUint32(0, 0x00010000);
    v.setUint16(4, tables.length);
    v.setUint16(6, 64);
    v.setUint16(8, 2);
    v.setUint16(10, tables.length * 16 - 64);
    const sum = (from: number, len: number) => {
      let s = 0;
      for (let i = 0; i < pad(len); i += 4) s = (s + v.getUint32(from + i)) >>> 0;
      return s;
    };
    let pos = 12 + tables.length * 16;
    let headPos = 0;
    tables.forEach(([tag, t], i) => {
      out.set(t, pos);
      const rec = 12 + i * 16;
      for (let k = 0; k < 4; k++) out[rec + k] = tag.charCodeAt(k);
      v.setUint32(rec + 4, sum(pos, t.length));
      v.setUint32(rec + 8, pos);
      v.setUint32(rec + 12, t.length);
      if (tag === "head") headPos = pos;
      pos += pad(t.length);
    });
    v.setUint32(headPos + 8, (0xb1b0afba - sum(0, total)) >>> 0);
    return out;
  }

  toUnicode(): string {
    const rows = this.codepoints.slice(1).map((cp, i) => {
      const s = String.fromCodePoint(cp);
      let u = "";
      for (let k = 0; k < s.length; k++) u += s.charCodeAt(k).toString(16).padStart(4, "0");
      return `<${(i + 1).toString(16).padStart(4, "0")}> <${u}>`;
    });
    let body = "";
    for (let i = 0; i < rows.length; i += 100) {
      const part = rows.slice(i, i + 100);
      body += `${part.length} beginbfchar\n${part.join("\n")}\nendbfchar\n`;
    }
    return `/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${body}endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`;
  }
}

// ── 排版 ───────────────────────────────────────────────────────

const W = 595;
const H = 842;
const M = 48;
const NAVY = "0.059 0.298 0.506";
const GOLD = "0.961 0.651 0.137";
const INK = "0.15 0.2 0.27";
const GREY = "0.4 0.45 0.52";
const PALE = "0.957 0.973 0.988";
const RED = "0.75 0.15 0.15";
const GREEN = "0.08 0.45 0.22";
const WHITE = "1 1 1";

const NO_LINE_START = new Set("、。，．：；？！）」』】》〉％)]}!?,.:;%…”’");
const NO_LINE_END = new Set("（「『【《〈([{“‘");

const num = (n: number) => String(Math.round(n * 100) / 100);

class Doc {
  readonly pages: string[][] = [];
  y = 0;
  readonly fs: FontSubset;

  constructor(fs: FontSubset) {
    this.fs = fs;
    this.addPage();
  }

  addPage(): void {
    this.pages.push([]);
    this.y = H - M;
  }

  private op(s: string): void {
    this.pages[this.pages.length - 1].push(s);
  }

  /** 剩餘空間唔夠就開新頁 */
  need(h: number): void {
    if (this.y - h < 44) this.addPage();
  }

  rect(x: number, y: number, w: number, h: number, color: string): void {
    this.op(`${color} rg ${num(x)} ${num(y)} ${num(w)} ${num(h)} re f`);
  }

  /** bold 用描邊加粗，唔使多帶一套字體 */
  text(s: string, x: number, y: number, size: number, color = INK, bold = false): void {
    if (!s) return;
    const weight = bold ? `2 Tr ${num(size * 0.026)} w ${color} RG ` : "0 Tr ";
    this.op(`BT ${color} rg ${weight}/F1 ${num(size)} Tf ${num(x)} ${num(y)} Td <${this.fs.hex(s)}> Tj ET`);
  }

  wrap(raw: string, size: number, width: number): string[] {
    const units = this.fs.clean(raw).match(/[\u0021-\u024f]+|[\s\S]/gu) ?? [];
    const lines: string[] = [];
    let line = "";
    let lineW = 0;
    const push = (u: string) => {
      const w = this.fs.width(u, size);
      if (lineW + w > width && line) {
        // 標點唔放行首，開括號唔放行尾
        let carry = "";
        const chars = Array.from(line);
        if (NO_LINE_START.has(Array.from(u)[0]) && chars.length > 1) carry = chars.pop()!;
        while (chars.length > 1 && NO_LINE_END.has(chars[chars.length - 1])) carry = chars.pop()! + carry;
        lines.push(chars.join("").trimEnd());
        line = carry;
        lineW = this.fs.width(carry, size);
        if (u === " " && !line) return;
      }
      line += u;
      lineW += w;
    };
    for (const u of units) {
      // 長網址一行放唔落就逐字斷
      if (u.length > 1 && this.fs.width(u, size) > width) for (const c of u) push(c);
      else push(u);
    }
    if (line.trim()) lines.push(line.trimEnd());
    return lines;
  }

  para(raw: string, size: number, color = INK, x = M, width = W - 2 * M, bold = false): void {
    const lh = size * 1.5;
    for (const l of this.wrap(raw, size, width)) {
      this.need(lh);
      this.y -= lh;
      this.text(l, x, this.y + size * 0.35, size, color, bold);
    }
  }

  heading(s: string): void {
    this.need(90);
    this.y -= 34;
    this.rect(M, this.y - 1, 4, 16, GOLD);
    this.text(s, M + 12, this.y + 1, 14, NAVY, true);
    this.y -= 6;
  }

  item(title: string, detail: string, tag?: { label: string; color: string }): void {
    const x = M + 12;
    const width = W - M - x;
    const titleLines = this.wrap(title, 11, width - (tag ? 64 : 0));
    const detailLines = this.wrap(detail, 9.5, width);
    this.need(Math.min(200, 10 + titleLines.length * 16.5 + detailLines.length * 14.3));
    this.y -= 7;
    this.rect(M + 1, this.y - 12, 5, 5, tag?.color ?? GREEN);
    if (tag) this.text(tag.label, W - M - this.fs.width(tag.label, 9), this.y - 13, 9, tag.color, true);
    this.para(title, 11, INK, x, width - (tag ? 64 : 0), true);
    this.para(detail, 9.5, GREY, x, width);
  }
}

async function deflate(data: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([data as unknown as BlobPart]).stream().pipeThrough(new CompressionStream("deflate"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

const ACTION_TAG: Record<AuditActionItem["priority"], { label: string; color: string }> = {
  P0: { label: "優先處理", color: RED },
  P1: { label: "建議處理", color: NAVY },
  P2: { label: "可稍後做", color: GREY },
};

const SCORE_NOTE = (n: number) => (n >= 85 ? "表現良好" : n >= 68 ? "仍有改善空間" : n >= 48 ? "需要改善" : "急需改善");

function layout(doc: Doc, report: SeoGeoAuditReport): void {
  const s = report.signals;
  const t = s.tracking;
  const date = new Date(report.scannedAt).toLocaleDateString("zh-HK", { timeZone: "Asia/Hong_Kong", year: "numeric", month: "long", day: "numeric" });

  // 頁首
  doc.rect(0, H - 104, W, 104, NAVY);
  doc.rect(0, H - 108, W, 4, GOLD);
  doc.text("ADWire", M, H - 42, 13, GOLD, true);
  doc.text("網站 SEO 及 GEO（AI 搜尋）檢測報告", M, H - 68, 18, WHITE, true);
  doc.text(doc.wrap(`${report.host}　｜　檢測日期：${date}`, 10, W - 2 * M)[0] ?? "", M, H - 90, 10, WHITE);
  doc.y = H - 126;

  // 分數
  const boxW = (W - 2 * M - 24) / 3;
  const boxes: [string, string, string][] = [
    ["SEO（傳統搜尋）", `${report.seoScore} / 100`, SCORE_NOTE(report.seoScore)],
    ["GEO（AI 搜尋）", `${report.geoScore} / 100`, SCORE_NOTE(report.geoScore)],
    ["綜合等級", report.grade, `下方列出 ${report.criticalGaps.length} 項重點`],
  ];
  boxes.forEach(([label, value, note], i) => {
    const x = M + i * (boxW + 12);
    doc.rect(x, doc.y - 78, boxW, 78, PALE);
    doc.text(label, x + 12, doc.y - 20, 9.5, GREY);
    doc.text(value, x + 12, doc.y - 48, 22, NAVY, true);
    doc.text(note, x + 12, doc.y - 67, 9, GREY);
  });
  doc.y -= 90;
  if (report.notice) doc.para(report.notice, 9.5, RED);
  doc.para(report.executiveSummary, 10.5);

  const IMPACT = { high: { label: "影響較大", color: RED }, medium: { label: "影響中等", color: NAVY }, low: { label: "影響較小", color: GREY } };
  if (report.criticalGaps.length) {
    doc.heading("需要留意的地方");
    for (const g of report.criticalGaps) doc.item(g.title, g.detail, IMPACT[g.impact ?? "medium"]);
  }
  doc.heading("SEO（傳統搜尋）改善建議");
  for (const r of report.seoRecommendations) doc.item(r.title, r.detail, ACTION_TAG[r.priority]);
  doc.heading("GEO（AI 搜尋）改善建議");
  for (const r of report.geoRecommendations) doc.item(r.title, r.detail, ACTION_TAG[r.priority]);
  if (report.doneWell.length) {
    doc.heading("已經做得好的地方");
    for (const d of report.doneWell) {
      doc.need(20);
      doc.y -= 4;
      doc.rect(M + 1, doc.y - 12, 5, 5, GREEN);
      doc.para(d.title, 10, INK, M + 12, W - 2 * M - 12);
    }
  }

  doc.heading("追蹤工具檢查");
  const rows: [string, boolean, string][] = [
    ["Google Analytics 4", t.hasGa4, "未偵測到"],
    ["Google Tag Manager", t.hasGtm, "未偵測到"],
    ["Google Ads 轉換追蹤", t.hasGoogleAdsConversion, t.hasGtm ? "頁面未見，可能設於 GTM 內" : "未偵測到"],
    ["Meta Pixel", t.hasMetaPixel, t.hasGtm ? "頁面未見，可能設於 GTM 內" : "未偵測到"],
    ["Meta CAPI", t.hasMetaCapiSignals, "需於 Meta Events Manager 核實"],
  ];
  for (const [label, ok, no] of rows) {
    doc.need(18);
    doc.y -= 18;
    doc.text(label, M + 12, doc.y + 5, 9.5);
    doc.text(ok ? "已偵測" : no, M + 220, doc.y + 5, 9.5, ok ? GREEN : GREY, ok);
    doc.rect(M, doc.y - 1, W - 2 * M, 0.5, "0.88 0.91 0.94");
  }

  // 跟進
  doc.need(80);
  doc.y -= 80;
  doc.rect(M, doc.y, W - 2 * M, 70, PALE);
  doc.rect(M, doc.y, 4, 70, GOLD);
  doc.text("想了解如何改善？", M + 18, doc.y + 47, 12, NAVY, true);
  doc.text("歡迎聯絡 ADWire，我們可以免費為你解讀這份報告。", M + 18, doc.y + 29, 10);
  doc.text("WhatsApp：9586 1027　｜　電郵：info@adwire.com.hk　｜　adwire.com.hk", M + 18, doc.y + 12, 9.5, GREY);

  // 頁尾
  doc.pages.forEach((ops, i) => {
    const page = `${i + 1} / ${doc.pages.length}`;
    const foot = "本報告根據檢測當時的公開網頁內容自動生成，只供參考。";
    ops.push(`BT ${GREY} rg 0 Tr /F1 8 Tf ${M} 28 Td <${doc.fs.hex(foot)}> Tj ET`);
    ops.push(`BT ${GREY} rg 0 Tr /F1 8 Tf ${num(W - M - doc.fs.width(page, 8))} 28 Td <${doc.fs.hex(page)}> Tj ET`);
  });
}

export async function buildReportPdf(report: SeoGeoAuditReport, font: ReportFont): Promise<Uint8Array> {
  const fs = new FontSubset(font);
  const doc = new Doc(fs);
  layout(doc, report);

  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let size = 0;
  const add = (d: Uint8Array | string) => {
    const b = typeof d === "string" ? enc.encode(d) : d;
    chunks.push(b);
    size += b.length;
  };
  const obj = (id: number, body: string, stream?: Uint8Array) => {
    offsets[id] = size;
    add(`${id} 0 obj\n${body}\n`);
    if (stream) {
      add("stream\n");
      add(stream);
      add("\nendstream\n");
    }
    add("endobj\n");
  };

  add("%PDF-1.5\n");
  add(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  const ttf = fs.buildTtf();
  const [fontZ, uniZ, ...pagesZ] = await Promise.all([
    deflate(ttf),
    deflate(enc.encode(fs.toUnicode())),
    ...doc.pages.map((p) => deflate(enc.encode(p.join("\n")))),
  ]);
  const k = (v: number) => Math.round((v * 1000) / font.upem);
  const pageIds = doc.pages.map((_, i) => 10 + i * 2);
  const titleHex = Array.from(`${report.host} SEO／GEO 檢測報告`)
    .map((c) => c.charCodeAt(0).toString(16).padStart(4, "0"))
    .join("");

  obj(1, "<< /Type /Catalog /Pages 2 0 R /Lang (zh-HK) /ViewerPreferences << /DisplayDocTitle true >> >>");
  obj(2, `<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((i) => `${i} 0 R`).join(" ")}] >>`);
  obj(3, "<< /Type /Font /Subtype /Type0 /BaseFont /ADWIRE+ReportTC /Encoding /Identity-H /DescendantFonts [4 0 R] /ToUnicode 7 0 R >>");
  obj(4, `<< /Type /Font /Subtype /CIDFontType2 /BaseFont /ADWIRE+ReportTC /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor 5 0 R /CIDToGIDMap /Identity /DW 1000 /W [0 [${fs.widths().join(" ")}]] >>`);
  obj(5, `<< /Type /FontDescriptor /FontName /ADWIRE+ReportTC /Flags 4 /FontBBox [-1000 ${k(font.descent)} 2000 ${k(font.ascent)}] /ItalicAngle 0 /Ascent ${k(font.ascent)} /Descent ${k(font.descent)} /CapHeight 733 /StemV 80 /FontFile2 6 0 R >>`);
  obj(6, `<< /Length ${fontZ.length} /Length1 ${ttf.length} /Filter /FlateDecode >>`, fontZ);
  obj(7, `<< /Length ${uniZ.length} /Filter /FlateDecode >>`, uniZ);
  obj(8, `<< /Title <feff${titleHex}> /Author (ADWire Agency) >>`);
  obj(9, "<< /Font << /F1 3 0 R >> >>");
  pagesZ.forEach((z, i) => {
    obj(pageIds[i], `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources 9 0 R /Contents ${pageIds[i] + 1} 0 R >>`);
    obj(pageIds[i] + 1, `<< /Length ${z.length} /Filter /FlateDecode >>`, z);
  });

  const xref = size;
  const count = offsets.length;
  add(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let i = 1; i < count; i++) add(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  add(`trailer\n<< /Size ${count} /Root 1 0 R /Info 8 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const out = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.length;
  }
  return out;
}
