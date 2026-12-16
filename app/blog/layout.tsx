import type { Metadata } from "next";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { t } from "@/lib/design/tokens";
import { SITE_NAME } from "@/lib/public/seo";

export const metadata: Metadata = {
  title: {
    default: "Community Stories",
    template: `%s | ${SITE_NAME} Blog`,
  },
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
