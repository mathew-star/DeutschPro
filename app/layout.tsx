import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/public/site-url";
import { BASE_OPEN_GRAPH, SITE_DESCRIPTION, SITE_NAME } from "@/lib/public/seo";
import { TutorChatMount } from "@/components/public/tutor-chat-mount";
import { landingFontVariables } from "@/components/landing/fonts";
import { PwaRegistration } from "@/components/public/pwa-registration";
import { IosInstallGuide } from "@/components/pwa/install-app";
import { INSTALL_CAPTURE_SCRIPT } from "@/lib/pwa/install-prompt";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// next/font injects each family as a CSS variable on <html>; globals.css maps
// them into Tailwind's font-sans / font-mono / font-heading utilities.
// Not preloaded: public pages render in Onest (public-theme.css), so these are
// mostly admin and small mono labels. They still load on first use (swap), but
// no longer compete with the LCP for bandwidth on every page.
const ibmPlexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plex-sans",
    display: "swap",
    preload: false,
});

const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plex-mono",
    display: "swap",
    preload: false,
});

const unbounded = Unbounded({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"],
    variable: "--font-unbounded",
    display: "swap",
    preload: false,
});

export const metadata: Metadata = {
    // Resolves relative canonical/OG URLs to absolute ones.
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_NAME,
        // Child pages set a bare title; the brand is appended once, here.
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    // No title/description here on purpose: Next fills og:/twitter: title and
    // description from each page's own metadata only when the inherited
    // openGraph has none. Setting them here would stamp the homepage headline
    // onto every shared link.
    openGraph: BASE_OPEN_GRAPH,
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: "default" },
    icons: { apple: "/icons/192" },
};

export const viewport: Viewport = {
    themeColor: "#FCFCFA",
    // Lets fixed bars reach the screen edge; they pad themselves with env(safe-area-inset-*).
    viewportFit: "cover",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        // Font CSS variables injected here — available to ALL pages (admin + user)
        // No background forced at body level — each page/layout owns its own bg
        <html lang="en" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${unbounded.variable} ${landingFontVariables}`}>
            <head>
                {/* Static string, no user content: catches Chrome's install prompt before hydration. */}
                <script dangerouslySetInnerHTML={{ __html: INSTALL_CAPTURE_SCRIPT }} />
            </head>
            <body>
                {children}
                <TutorChatMount />
                <PwaRegistration />
                <IosInstallGuide />
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
