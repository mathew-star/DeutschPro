import { Loader2 } from "lucide-react";
import { t } from "@/lib/design/tokens";

export const inputStyle = { background: t.paper, border: `1px solid ${t.line}`, color: t.ink };
export const inputClass = "w-full rounded-xl px-4 py-2.5 text-[16px] outline-none focus-visible:ring-2";

export function Section({
  id,
  title,
  description,
  children,
  tone = "default",
}: {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="rounded-2xl p-5 sm:p-6"
      style={{
        background: t.prose,
        border: `1px solid ${tone === "danger" ? `${t.error}66` : t.line}`,
      }}
    >
      <h2
        id={`${id}-title`}
        className="text-[17px] font-bold"
        style={{ color: tone === "danger" ? t.error : t.ink, fontFamily: "var(--font-onest), sans-serif" }}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-1 mb-5 text-[16px] leading-relaxed" style={{ color: t.graphite }}>
          {description}
        </p>
      ) : (
        <div className="mb-5" />
      )}
      {children}
    </section>
  );
}

export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[14px] font-medium" style={{ color: t.graphite }}>
      {children}
    </label>
  );
}

export function SubmitButton({
  pending,
  children,
  tone = "primary",
  type = "submit",
  onClick,
  disabled,
}: {
  pending: boolean;
  children: React.ReactNode;
  tone?: "primary" | "secondary" | "danger";
  type?: "submit" | "button";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const style =
    tone === "secondary"
      ? { color: t.ink, border: `1px solid ${t.line}` }
      : { background: tone === "danger" ? t.error : t.signal, color: t.prose };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={pending || disabled}
      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold disabled:opacity-50"
      style={style}
    >
      {pending ? <Loader2 size={14} className="animate-spin" /> : null}
      {children}
    </button>
  );
}

export type Status = { kind: "success" | "error"; message: string } | null;

export function StatusMessage({ status }: { status: Status }) {
  return (
    <div aria-live="polite" className="min-h-[1.25rem]">
      {status ? (
        <p
          role={status.kind === "error" ? "alert" : undefined}
          className="text-[13px]"
          style={{ color: status.kind === "error" ? t.error : t.moss }}
        >
          {status.message}
        </p>
      ) : null}
    </div>
  );
}
