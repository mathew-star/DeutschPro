import type { Metadata, Viewport } from "next";
import { Syne, Inter, IBM_Plex_Sans, IBM_Plex_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/public/site-url";
import { TutorChat } from "@/components/public/tutor-chat";
import { landingFontVariables } from "@/components/landing/fonts";
import { PwaRegistration } from "@/components/public/pwa-registration";

// next/font injects --font-syne and --font-inter as CSS variables on <html>.
// globals.css @theme block maps them into Tailwind utility classes (font-syne, font-inter).
const syne = Syne({
    subsets: ["latin"],
    weight: ["600", "700", "800"],
    variable: "--font-syne",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-inter",
    display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plex-sans",
    display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plex-mono",
    display: "swap",
});

const unbounded = Unbounded({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"],
    variable: "--font-unbounded",
    display: "swap",
});

export const metadata: Metadata = {
    // Resolves relative canonical/OG URLs to absolute ones.
    metadataBase: new URL(SITE_URL),
    title: "WortSchicht — German Language Tests for Skilled Workers",
    description:
        "Free German proficiency tests built for nurses, electricians, mechanics, engineers and 20+ professions. Get your CEFR level + AI feedback in 5 minutes. No sign-up required.",
    keywords: [
        "German level test",
        "CEFR German",
        "German for nurses",
        "German for electricians",
        "profession German vocabulary",
        "free German test",
        "Deutsch Test",
    ],
    openGraph: {
        title: "WortSchicht — Test Your German For The Job You're Moving To",
        description:
            "German proficiency tests for skilled workers. Pick your profession, take the test, get AI feedback. Free, no sign-up.",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "WortSchicht — German Tests for Workers",
        description:
            "Test your German for the job you're moving to. Free, no sign-up, instant results.",
    },
    robots: { index: true, follow: true },
    appleWebApp: { capable: true, title: "WortSchicht", statusBarStyle: "default" },
    icons: { apple: "/icons/192" },
};

export const viewport: Viewport = {
    themeColor: "#FCFCFA",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        // Font CSS variables injected here — available to ALL pages (admin + user)
        // No background forced at body level — each page/layout owns its own bg
        <html lang="en" className={`${syne.variable} ${inter.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} ${unbounded.variable} ${landingFontVariables}`}>
            <body>
                {children}
                <TutorChat />
                <PwaRegistration />
            </body>
        </html>
    );
}
