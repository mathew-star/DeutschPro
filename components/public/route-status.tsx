import Link from "next/link";
import { t } from "@/lib/design/tokens";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { TxAny } from "@/components/site/tx";

/** Full-page status screen (404 / error) in the public design language. */
export function RouteStatus({
  code,
  title,
  message,
  links,
  action,
}: {
  code: string;
  title: string;
  message: string;
  links: { href: string; label: string }[];
  action?: React.ReactNode;
}) {
  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex flex-1 items-center px-5 py-20 sm:px-8">
        <div className="mx-auto w-full max-w-xl text-center">
          <p className="font-mono-tag mb-3 text-[11px] uppercase" style={{ color: t.signal }}>
            {code}
          </p>
          <h1
            className="mb-3 text-3xl font-bold"
            style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
          >
            <TxAny en={title} />
          </h1>
          <p className="mb-8 text-[15px] leading-relaxed" style={{ color: t.graphite }}>
            <TxAny en={message} />
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {action}
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center px-5 py-2.5 text-[13px] font-semibold"
                style={
                  i === 0 && !action
                    ? { background: t.signal, color: t.prose }
                    : { color: t.ink, border: `1px solid ${t.line}` }
                }
              >
                <TxAny en={link.label} />
              </Link>
            ))}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
