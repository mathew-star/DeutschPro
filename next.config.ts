import type { NextConfig } from "next";
import { legacyListeningRedirects } from "./lib/public/reading/legacy-redirects";

const isDev = process.env.NODE_ENV !== "production";

// 'unsafe-inline' scripts are needed for Next's inline bootstrap and JSON-LD
// without a nonce setup; 'unsafe-eval' is dev-only (React Refresh).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  // Firebase Installations + FCM registration, used only when a learner turns on reminders.
  `connect-src 'self' https://firebaseinstallations.googleapis.com https://fcmregistrations.googleapis.com${isDev ? " ws: wss:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  // The say-it challenge records the learner through the browser, so this site (and only it) may use the microphone.
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=()" },
  ...(isDev
    ? []
    : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Sign-in moved from the blog to app-wide routes.
    return [
      { source: "/blog/login", destination: "/login", permanent: true },
      { source: "/blog/signup", destination: "/signup", permanent: true },
      // Common names for the legal pages.
      { source: "/imprint", destination: "/impressum", permanent: true },
      { source: "/datenschutz", destination: "/privacy", permanent: true },
      ...legacyListeningRedirects(),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
