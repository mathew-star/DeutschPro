"use client";

import { useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Download, FileText, Upload } from "lucide-react";
import type { ImportResult } from "@/lib/admin/import/shared";
import { MAX_IMPORT_BYTES } from "@/lib/admin/import/shared";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

type ImportState =
  | { step: "idle" }
  | { step: "checking"; fileName: string }
  | { step: "preview"; fileName: string; csvText: string; result: ImportResult }
  | { step: "importing"; fileName: string; csvText: string; result: ImportResult }
  | { step: "failed"; fileName: string | null; message: string };

const MAX_ERRORS_SHOWN = 100;

interface CsvImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** What one row represents, e.g. "question" / "term". */
  noun: string;
  columnsHelp: React.ReactNode;
  templateCsv: string;
  templateFileName: string;
  /** Calls the server action; `commit: false` only validates. */
  runImport: (csvText: string, commit: boolean) => Promise<ImportResult>;
  onImported: (result: ImportResult) => void;
}

function downloadText(fileName: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function plural(n: number, noun: string) {
  return `${n} ${noun}${n === 1 ? "" : "s"}`;
}

export function CsvImportDialog({
  open,
  onOpenChange,
  title,
  noun,
  columnsHelp,
  templateCsv,
  templateFileName,
  runImport,
  onImported,
}: CsvImportDialogProps) {
  const [state, setState] = useState<ImportState>({ step: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = state.step === "checking" || state.step === "importing";
  const fileName = state.step === "idle" ? null : state.fileName;

  function reset() {
    setState({ step: "idle" });
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleOpenChange(next: boolean) {
    if (busy) return;
    if (!next) reset();
    onOpenChange(next);
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setState({ step: "failed", fileName: file.name, message: "File is too large (max 900 KB). Split it into smaller files." });
      return;
    }
    setState({ step: "checking", fileName: file.name });
    try {
      const csvText = await file.text();
      const result = await runImport(csvText, false);
      setState({ step: "preview", fileName: file.name, csvText, result });
    } catch (error) {
      setState({
        step: "failed",
        fileName: file.name,
        message: error instanceof Error ? error.message : "Could not read the file.",
      });
    }
  }

  async function handleImport() {
    if (state.step !== "preview") return;
    const { fileName, csvText, result } = state;
    setState({ step: "importing", fileName, csvText, result });
    try {
      const imported = await runImport(csvText, true);
      onImported(imported);
      reset();
      onOpenChange(false);
    } catch (error) {
      setState({
        step: "failed",
        fileName,
        message: error instanceof Error ? error.message : "Import failed.",
      });
    }
  }

  const preview = state.step === "preview" || state.step === "importing" ? state.result : null;
  const canImport =
    state.step === "preview" && state.result.errors.length === 0 && state.result.validRows > 0;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription asChild>
            <div className="space-y-2 text-sm text-muted-foreground">{columnsHelp}</div>
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => downloadText(templateFileName, templateCsv)}
          >
            <Download className="size-4" />
            Download template
          </Button>
          <span className="text-xs text-muted-foreground">
            Up to 1,000 rows · 900 KB · UTF-8 CSV (Excel: “CSV UTF-8”)
          </span>
        </div>

        <label
          htmlFor="csv-import-file"
          className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center transition-colors hover:bg-muted/40 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
        >
          {fileName === null ? (
            <Upload className="size-7 text-muted-foreground" />
          ) : (
            <FileText className="size-7 text-muted-foreground" />
          )}
          <span className="text-sm font-medium">
            {fileName ?? "Choose a CSV file"}
          </span>
          <span className="text-xs text-muted-foreground">
            {state.step === "checking"
              ? "Checking rows…"
              : fileName
                ? "Click to choose a different file"
                : "Rows are checked before anything is saved"}
          </span>
          <input
            ref={inputRef}
            id="csv-import-file"
            type="file"
            accept=".csv,text/csv"
            className="sr-only"
            disabled={busy}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </label>

        <div aria-live="polite" className="space-y-3">
          {state.step === "failed" ? (
            <div className="flex gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" />
              <p>{state.message}</p>
            </div>
          ) : null}

          {preview ? (
            <>
              <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  ["Rows", preview.totalRows],
                  ["Ready to import", preview.validRows],
                  ["Duplicates skipped", preview.duplicateRows],
                  ["Errors", preview.errors.length],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border p-3">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="text-lg font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>

              {preview.errors.length > 0 ? (
                <div className="rounded-lg border border-destructive/40">
                  <p className="border-b border-destructive/40 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive">
                    Fix these rows and upload the file again. Nothing has been imported.
                  </p>
                  <ScrollArea className="max-h-56">
                    <ul className="divide-y text-sm">
                      {preview.errors.slice(0, MAX_ERRORS_SHOWN).map((e) => (
                        <li key={e.line} className="flex gap-3 px-3 py-2">
                          <span className="shrink-0 font-mono text-xs text-muted-foreground">
                            Row {e.line}
                          </span>
                          <span>{e.message}</span>
                        </li>
                      ))}
                    </ul>
                  </ScrollArea>
                  {preview.errors.length > MAX_ERRORS_SHOWN ? (
                    <p className="border-t px-3 py-2 text-xs text-muted-foreground">
                      …and {preview.errors.length - MAX_ERRORS_SHOWN} more.
                    </p>
                  ) : null}
                </div>
              ) : preview.validRows === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Every row already exists, so there is nothing new to import.
                </p>
              ) : (
                <p className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  All rows are valid. {plural(preview.validRows, noun)} will be added.
                </p>
              )}
            </>
          ) : null}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" disabled={!canImport} onClick={handleImport}>
            {state.step === "importing"
              ? "Importing…"
              : preview && preview.validRows > 0
                ? `Import ${plural(preview.validRows, noun)}`
                : "Import"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
