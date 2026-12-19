"use client";

import { useState } from "react";
import { Download, FileDown } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText } from "@/lib/public/test-text";

const MAX_NAME = 60;

/** Opens a small form to add an optional name, then downloads the result PDF. */
export function DownloadResultPdf({ token }: { token: string }) {
  const lang = useSiteLang();
  const textLang = lang === "en" ? undefined : lang;
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
        style={{ background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }}
      >
        <FileDown size={15} aria-hidden />
        <span lang={textLang}>{testText("pdf.button", lang)}</span>
      </button>
    );
  }

  return (
    <form
      method="get"
      action={`/test/result/${token}/pdf`}
      lang={textLang}
      className="w-full p-5 flex flex-col gap-3"
      style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
    >
      <label htmlFor="pdf-name" className="text-[13px] font-semibold" style={{ color: t.ink }}>
        {testText("pdf.name", lang)} <span className="font-normal opacity-70">{testText("res.optional", lang)}</span>
      </label>
      <input
        id="pdf-name"
        name="name"
        type="text"
        maxLength={MAX_NAME}
        autoComplete="name"
        placeholder="e.g. Anna Joseph"
        className="w-full px-3.5 py-2.5 text-[15px] outline-none focus-visible:ring-2"
        style={{ background: t.paper, color: t.ink, border: `1px solid ${t.line}` }}
      />
      <p className="text-[12px] leading-relaxed" style={{ color: t.ink, opacity: 0.7 }}>
        {testText("pdf.note", lang)}
        {lang !== "en" ? ` ${testText("pdf.english", lang)}` : null}
      </p>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
          style={{ background: t.ink, color: t.prose }}
        >
          <Download size={15} aria-hidden />
          {testText("pdf.button", lang)}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-4 py-3 text-[13px] font-semibold"
          style={{ color: t.ink }}
        >
          {testText("pdf.cancel", lang)}
        </button>
      </div>
    </form>
  );
}
