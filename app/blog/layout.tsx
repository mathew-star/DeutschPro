import type { Metadata } from "next";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { t } from "@/lib/design/tokens";

export const metadata: Metadata = {
  title: "Community Stories | WortSchicht Blog",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      {children}
      <PublicFooter />
    </div>
  );
}
