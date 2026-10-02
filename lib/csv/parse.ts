/**
 * Minimal RFC 4180 CSV parser: quoted fields, escaped quotes (""), commas and
 * newlines inside quotes, CRLF/LF line endings, and a leading UTF-8 BOM (Excel).
 * Fully blank lines are skipped. Small enough that a dependency isn't worth it.
 */
export type CsvParseResult =
  | { ok: true; rows: string[][] }
  | { ok: false; error: string };

export function parseCsv(input: string): CsvParseResult {
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  let line = 1;

  const endRow = () => {
    row.push(field);
    if (!(row.length === 1 && row[0].trim() === "")) rows.push(row);
    row = [];
    field = "";
  };

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        if (ch === "\n") line++;
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      if (field.trim() !== "") {
        return { ok: false, error: `Line ${line}: unexpected quote inside an unquoted field.` };
      }
      field = "";
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      endRow();
      line++;
    } else {
      field += ch;
    }
  }

  if (inQuotes) return { ok: false, error: "File ends inside a quoted field (missing closing quote)." };
  if (field !== "" || row.length > 0) endRow();
  return { ok: true, rows };
}

/** Quotes a value for CSV output when needed. */
export function csvCell(value: string | number | boolean | null | undefined): string {
  const s = value == null ? "" : String(value);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(rows: (string | number | boolean | null | undefined)[][]): string {
  return rows.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
}
