/** A rendered email: subject plus plain-text and HTML bodies. */
export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

const BRAND = "WortSchicht";
const INK = "#191919";
const MUTED = "#686863";
const ACTION = "#2546E8";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Only http(s) links go into a button; anything else would be a broken or hostile href. */
function safeLink(url: string): string {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Email links must be http(s)");
  }
  return parsed.toString();
}

function greeting(name: string): string {
  const trimmed = name.trim();
  return trimmed ? `Hi ${trimmed},` : "Hi,";
}

/** One action, one link, a plain-text twin: renders well in every mail client. */
function actionEmail(opts: {
  subject: string;
  name: string;
  intro: string;
  action: string;
  url: string;
  outro: string;
}): EmailContent {
  const url = safeLink(opts.url);
  const text = [greeting(opts.name), "", opts.intro, "", `${opts.action}: ${url}`, "", opts.outro, "", `— ${BRAND}`].join("\n");
  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px 16px;background:#FCFCFA;font-family:Arial,Helvetica,sans-serif;color:${INK};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:0 auto;background:#FFFFFF;border:1px solid #EAEAE5;border-radius:12px;">
    <tr><td style="padding:28px 24px;">
      <p style="margin:0 0 20px;font-size:18px;font-weight:700;">Wort<span style="color:${ACTION};">Schicht</span></p>
      <p style="margin:0 0 12px;font-size:16px;line-height:1.5;">${escapeHtml(greeting(opts.name))}</p>
      <p style="margin:0 0 24px;font-size:16px;line-height:1.5;">${escapeHtml(opts.intro)}</p>
      <a href="${escapeHtml(url)}" style="display:inline-block;padding:14px 22px;background:${ACTION};color:#FFFFFF;font-size:16px;font-weight:700;text-decoration:none;border-radius:10px;">${escapeHtml(opts.action)}</a>
      <p style="margin:24px 0 8px;font-size:14px;line-height:1.5;color:${MUTED};">${escapeHtml(opts.outro)}</p>
      <p style="margin:0;font-size:13px;line-height:1.5;color:${MUTED};word-break:break-all;">Button not working? Paste this link into your browser:<br>${escapeHtml(url)}</p>
    </td></tr>
  </table>
</body>
</html>`;
  return { subject: opts.subject, text, html };
}

export function passwordResetEmail({ name, url }: { name: string; url: string }): EmailContent {
  return actionEmail({
    subject: `Reset your ${BRAND} password`,
    name,
    intro: "Someone asked to reset the password for your WortSchicht account. If it was you, choose a new password below.",
    action: "Choose a new password",
    url,
    outro: "The link works for one hour. If you didn't ask for this, ignore this email: your password stays the same.",
  });
}

export function verifyEmailEmail({ name, url }: { name: string; url: string }): EmailContent {
  return actionEmail({
    subject: `Confirm your email for ${BRAND}`,
    name,
    intro: "Confirm this is your email address, so you can always get back into your account.",
    action: "Confirm my email",
    url,
    outro: "The link works for 24 hours. If you didn't create a WortSchicht account, ignore this email.",
  });
}

/** Sends verified users to their account page; Better Auth defaults to "/" when sign-up passes none. */
export function withVerifiedCallback(url: string): string {
  const link = new URL(url);
  const callback = link.searchParams.get("callbackURL");
  if (!callback || callback === "/") link.searchParams.set("callbackURL", "/account?verified=1");
  return link.toString();
}
