"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { t } from "@/lib/design/tokens";

export function MarkdownContent({ markdown }: { markdown: string }) {
  return (
    <div className="blog-prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2
              className="mt-10 mb-4 text-2xl font-bold first:mt-0"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3
              className="mt-8 mb-3 text-xl font-bold"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="mt-6 mb-2 text-lg font-semibold" style={{ color: t.ink }}>
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="mb-5 text-[16px] leading-[1.75]" style={{ color: t.graphite }}>
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 list-disc space-y-2 pl-6 text-[15px]" style={{ color: t.graphite }}>
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 list-decimal space-y-2 pl-6 text-[15px]" style={{ color: t.graphite }}>
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote
              className="my-6 border-l-[3px] pl-5 italic text-[15px]"
              style={{ borderColor: t.signal, color: t.graphite }}
            >
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="font-semibold underline underline-offset-2"
              style={{ color: t.signal }}
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          code: ({ children }) => (
            <code
              className="rounded px-1.5 py-0.5 text-[13px]"
              style={{ background: t.paperRaised, color: t.ink }}
            >
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre
              className="my-6 overflow-x-auto rounded-lg p-4 text-[13px] leading-relaxed"
              style={{ background: t.ink, color: t.prose }}
            >
              {children}
            </pre>
          ),
          hr: () => <hr className="my-10" style={{ borderColor: t.line }} />,
          strong: ({ children }) => (
            <strong className="font-semibold" style={{ color: t.ink }}>
              {children}
            </strong>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
