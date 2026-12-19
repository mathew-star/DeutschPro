import { Lightbulb } from "lucide-react";
import { splitBold, type GrammarSection } from "@/lib/public/grammar";
import { SpeakButton } from "@/components/public/speak-button";
import type { SiteLang } from "@/lib/public/site-langs";
import { GRAMMAR_UI } from "@/lib/public/grammar-ui";

/** Renders text with **bold** markers. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {splitBold(text).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-bold text-[#2546E8]">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

const plain = (text: string) => splitBold(text).join("");

/** One explanation block: paragraphs, then an optional table, examples and tip. */
export function GrammarSectionCard({
  section,
  index,
  lang = "en",
}: {
  section: GrammarSection;
  index: number;
  lang?: SiteLang;
}) {
  return (
    <section
      lang={lang === "en" ? undefined : lang}
      className="rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(25,25,25,0.04)]"
    >
      <h2 className="flex items-baseline gap-3 text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] text-[#191919]">
        <span className="text-[14px] font-bold tabular-nums text-[#FF633D]">{String(index + 1).padStart(2, "0")}</span>
        {section.heading}
      </h2>

      <div className="mt-3 flex flex-col gap-3 text-[15px] leading-relaxed text-[#4A4A46]">
        {section.body.map((p, i) => (
          <p key={i}>
            <Rich text={p} />
          </p>
        ))}
      </div>

      {section.table ? (
        <div className="mt-5 overflow-x-auto rounded-xl border border-[#EAEAE5]">
          <table className="w-full border-collapse text-left text-[13.5px] sm:text-[14px]">
            <thead>
              <tr className="bg-[#F5F5F1]">
                {section.table.head.map((h, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="px-2.5 sm:px-4 py-2.5 align-bottom text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.04em] sm:tracking-[0.06em] text-[#686863]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri} className="border-t border-[#EAEAE5]">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={ci === 0 ? "px-2.5 sm:px-4 py-3 align-top font-semibold text-[#191919]" : "px-2.5 sm:px-4 py-3 align-top text-[#191919]"}
                    >
                      {/* Keep endings like "-ung" from breaking after the dash. */}
                      <Rich text={cell.replace(/(^|\s)-/g, "$1\u2011")} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {section.examples ? (
        <ul className="mt-5 flex flex-col gap-2.5">
          {section.examples.map((ex, i) => (
            <li
              key={i}
              className="flex items-start justify-between gap-3 rounded-xl border-l-[3px] border-[#2546E8] bg-[#F7F8FE] px-4 py-3"
            >
              <div className="min-w-0">
                <p lang="de" className="text-[16px] font-medium text-[#191919]">
                  <Rich text={ex.de} />
                </p>
                <p className="mt-0.5 text-[13.5px] text-[#686863]">{ex.en}</p>
              </div>
              <SpeakButton
                text={plain(ex.de).replace(/\(.*?\)/g, "")}
                label={`Listen: ${plain(ex.de)}`}
                color="#2546E8"
                rate={0.9}
                className="shrink-0"
              />
            </li>
          ))}
        </ul>
      ) : null}

      {section.tip ? (
        <p className="mt-5 flex items-start gap-3 rounded-xl bg-[#FFF4EF] px-4 py-3 text-[14px] leading-relaxed text-[#6B2A16]">
          <Lightbulb size={17} className="mt-0.5 shrink-0 text-[#FF633D]" aria-hidden />
          <span>
            <strong className="font-semibold">{GRAMMAR_UI[lang].tip}</strong>
            {section.tip}
          </span>
        </p>
      ) : null}
    </section>
  );
}
