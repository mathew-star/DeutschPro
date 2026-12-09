import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import qrcode from "qrcode-generator";
import { SKILL_LABEL, levelBoundNote } from "@/lib/public/test-config";
import type { SessionResultView } from "@/lib/public/test-types";

/** Shown on every PDF so nobody mistakes it for an exam certificate. */
export const RESULT_PDF_DISCLAIMER =
  "This is a practice level estimate from WortSchicht, not an official language certificate. It does not replace an exam such as Goethe, telc or ÖSD.";

export const MAX_PDF_NAME_LENGTH = 60;

const LEVEL_LABEL: Record<string, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper intermediate",
  C1: "Advanced",
  C2: "Mastery",
};

// The standard PDF fonts only cover WinAnsi (Latin-1 plus a few typographic marks).
const WIN_ANSI_EXTRA = new Set("€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ");
const REPLACE: Record<string, string> = { "→": "->", "←": "<-", "≥": ">=", "≤": "<=", "‑": "-", " ": " " };

/** Keeps only characters the built-in PDF fonts can draw. */
export function toPdfText(text: string): string {
  let out = "";
  for (const ch of text.normalize("NFC")) {
    if (REPLACE[ch] !== undefined) {
      out += REPLACE[ch];
      continue;
    }
    const code = ch.codePointAt(0)!;
    if ((code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff) || WIN_ANSI_EXTRA.has(ch)) out += ch;
    else if (ch === "\n" || ch === "\t") out += " ";
  }
  return out;
}

/** A learner-entered name: trimmed, single-spaced, printable and length-capped. Empty means no name. */
export function cleanPdfName(raw: string | null | undefined): string {
  if (!raw) return "";
  return toPdfText(raw).replace(/\s+/g, " ").trim().slice(0, MAX_PDF_NAME_LENGTH).trim();
}

/** File name for the download, ASCII only. */
export function resultPdfFileName(level: string, name: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `WortSchicht-${slug ? `${slug}-` : ""}German-level-${level}.pdf`;
}

/** Greedy word wrap by measured width. */
export function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const para of text.split(/\n+/)) {
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= maxWidth || !line) line = next;
      else {
        lines.push(line);
        line = word;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

/**
 * Cuts a note that doesn't fit: at the last full sentence when that keeps most
 * of the room, otherwise at a word, and points to the full feedback online.
 */
export function shortenToFit(fits: string): string {
  const more = " (Full feedback online.)";
  const room = fits.slice(0, Math.max(0, fits.length - more.length - 2));
  const end = Math.max(room.lastIndexOf(". "), room.lastIndexOf("! "), room.lastIndexOf("? "));
  if (end > room.length * 0.6) return room.slice(0, end + 1) + more;
  return `${room.replace(/\s+\S*$/, "")} …${more}`;
}

function formatDate(iso: string | null): string {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" });
}

const INK = rgb(0x19 / 255, 0x19 / 255, 0x19 / 255);
const MUTED = rgb(0x68 / 255, 0x68 / 255, 0x63 / 255);
const BLUE = rgb(0x25 / 255, 0x46 / 255, 0xe8 / 255);
const ORANGE = rgb(0xff / 255, 0x63 / 255, 0x3d / 255);
const LINE = rgb(0xea / 255, 0xea / 255, 0xe5 / 255);
const TRACK = rgb(0xef / 255, 0xf2 / 255, 0xfe / 255);
const WARN_BG = rgb(0xff / 255, 0xf4 / 255, 0xef / 255);
const WARN_INK = rgb(0x6b / 255, 0x2a / 255, 0x16 / 255);
const WHITE = rgb(1, 1, 1);

/** Rounded rectangle as an SVG path, drawn with its top-left corner at (x, top). */
function roundRect(page: PDFPage, x: number, top: number, w: number, h: number, r: number, color = BLUE) {
  const path = `M ${r} 0 H ${w - r} A ${r} ${r} 0 0 1 ${w} ${r} V ${h - r} A ${r} ${r} 0 0 1 ${w - r} ${h} H ${r} A ${r} ${r} 0 0 1 0 ${h - r} V ${r} A ${r} ${r} 0 0 1 ${r} 0 Z`;
  page.drawSvgPath(path, { x, y: top, color });
}

/** The WortSchicht mark: three stacked shifts, the last one in orange. */
function drawMark(page: PDFPage, x: number, top: number, s: number) {
  const u = s / 32;
  roundRect(page, x + 3 * u, top - 5 * u, 20 * u, 6 * u, 3 * u);
  roundRect(page, x + 9 * u, top - 13 * u, 20 * u, 6 * u, 3 * u);
  roundRect(page, x + 3 * u, top - 21 * u, 14 * u, 6 * u, 3 * u, ORANGE);
}

function drawQr(page: PDFPage, url: string, x: number, y: number, size: number) {
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount();
  const cell = size / n;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) {
        // Slight overlap avoids hairline gaps between modules in some viewers.
        page.drawRectangle({ x: x + c * cell, y: y + size - (r + 1) * cell, width: cell + 0.2, height: cell + 0.2, color: INK });
      }
    }
  }
}

export async function buildResultPdf(
  view: SessionResultView,
  opts: { name: string; resultUrl: string }
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle("WortSchicht German level result");
  doc.setAuthor("WortSchicht");
  doc.setCreator("WortSchicht (wortschicht.com)");

  const page = doc.addPage([595.28, 841.89]); // A4
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const W = page.getWidth();
  const M = 56;
  const inner = W - 2 * M;
  let y = page.getHeight() - 56;

  const text = (s: string, x: number, yy: number, size: number, font = regular, color = INK) =>
    page.drawText(toPdfText(s), { x, y: yy, size, font, color });

  // Header: mark, brand, date.
  drawMark(page, M, y + 4, 26);
  text("Wort", M + 32, y - 14, 18, bold);
  text("Schicht", M + 32 + bold.widthOfTextAtSize("Wort", 18), y - 14, 18, bold, BLUE);
  const date = formatDate(view.completedAt);
  text(date, W - M - regular.widthOfTextAtSize(date, 10), y - 12, 10, regular, MUTED);
  y -= 34;
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1, color: LINE });

  // Title block.
  y -= 40;
  text("German level result", M, y, 26, bold);
  y -= 22;
  const test =
    view.testType === "profession" && view.professionName
      ? `Profession test: ${view.professionName}`
      : "General German test";
  text(`${test}  ·  Result no. ${view.token.slice(0, 8).toUpperCase()}`, M, y, 11, regular, MUTED);

  if (opts.name) {
    y -= 30;
    text("NAME", M, y, 8.5, bold, MUTED);
    y -= 17;
    text(opts.name, M, y, 15, bold);
  }

  // Level card.
  y -= 26;
  const cardH = 100;
  roundRect(page, M, y, inner, cardH, 14);
  const level = view.result.cefrEstimate;
  const suffix = levelBoundNote(level, view.result.levelBound)?.suffix;
  text("ESTIMATED LEVEL", M + 24, y - 24, 9, bold, rgb(0.84, 0.87, 0.99));
  text(level, M + 24, y - 76, 50, bold, WHITE);
  const lx = M + 24 + bold.widthOfTextAtSize(level, 50) + 18;
  text(LEVEL_LABEL[level] ?? "", lx, y - 55, 16, bold, WHITE);
  if (suffix) text(suffix, lx, y - 74, 12, regular, rgb(0.84, 0.87, 0.99));
  const score = `${view.result.scorePercent}%`;
  const sx = W - M - 24 - bold.widthOfTextAtSize(score, 30);
  text(score, sx, y - 60, 30, bold, WHITE);
  const sub = `${view.result.correctCount} of ${view.result.totalCount} correct`;
  text(sub, W - M - 24 - regular.widthOfTextAtSize(sub, 10.5), y - 78, 10.5, regular, rgb(0.84, 0.87, 0.99));
  y -= cardH;

  // Skills.
  y -= 30;
  text("Skill breakdown", M, y, 13, bold);
  y -= 8;
  const labelW = 110;
  const pctW = 90;
  const barX = M + labelW;
  const barW = inner - labelW - pctW;
  for (const s of view.result.skillBreakdown) {
    y -= 21;
    text(SKILL_LABEL[s.skill] ?? s.skill, M, y, 11, regular);
    roundRect(page, barX, y + 9, barW, 8, 4, TRACK);
    if (s.percent > 0) roundRect(page, barX, y + 9, Math.max(8, (barW * s.percent) / 100), 8, 4);
    const pct = `${s.percent}%  (${s.correct}/${s.total})`;
    text(pct, W - M - regular.widthOfTextAtSize(pct, 10.5), y, 10.5, regular, MUTED);
  }

  // The QR block and disclaimer sit at fixed positions at the bottom of the page.
  const qrSize = 68;
  const bottomY = 150;

  // Coach note: as many lines as fit above the QR block.
  const coach = toPdfText(view.aiSummary).trim();
  if (coach) {
    y -= 30;
    text("Feedback from the AI coach", M, y, 13, bold);
    y -= 6;
    const maxLines = Math.max(1, Math.floor((y - (bottomY + qrSize + 26)) / 15));
    let lines = wrapText(coach, regular, 10.5, inner);
    if (lines.length > maxLines) lines = wrapText(shortenToFit(lines.slice(0, maxLines).join(" ")), regular, 10.5, inner);
    for (const line of lines) {
      y -= 15;
      text(line, M, y, 10.5, regular, rgb(0.29, 0.29, 0.27));
    }
  }

  // Bottom: QR + online check, then the disclaimer and footer (anchored to the page bottom).
  drawQr(page, opts.resultUrl, M, bottomY, qrSize);
  const tx = M + qrSize + 16;
  text("Check this result online", tx, bottomY + qrSize - 14, 11.5, bold);
  text("Scan the code or open:", tx, bottomY + qrSize - 31, 10, regular, MUTED);
  const urlLines = wrapText(opts.resultUrl, regular, 9.5, inner - qrSize - 16);
  urlLines.forEach((l, i) => text(l, tx, bottomY + qrSize - 47 - i * 12, 9.5, regular, BLUE));

  const warnLines = wrapText(toPdfText(RESULT_PDF_DISCLAIMER), regular, 9.5, inner - 36);
  const warnH = 40 + warnLines.length * 13;
  const warnTop = bottomY - 18;
  roundRect(page, M, warnTop, inner, warnH, 10, WARN_BG);
  page.drawRectangle({ x: M + 8, y: warnTop - warnH + 12, width: 3, height: warnH - 24, color: ORANGE });
  text("Please note", M + 20, warnTop - 20, 10, bold, WARN_INK);
  warnLines.forEach((l, i) => text(l, M + 20, warnTop - 36 - i * 13, 9.5, regular, WARN_INK));

  const foot = "wortschicht.com  ·  Free German practice for skilled workers in Germany";
  text(foot, (W - regular.widthOfTextAtSize(foot, 9)) / 2, 36, 9, regular, MUTED);

  return doc.save();
}
