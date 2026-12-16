import { NextResponse } from "next/server";

// Enamel and Pre-Visit are both static-export sites with no API route of
// their own, so their contact forms call this route cross-origin instead of
// each duplicating a whole second Brevo-backed backend. Scoped to the
// specific known origins rather than "*" so this doesn't become an open
// mail relay for anyone's site.
const ALLOWED_ORIGINS = [
  "https://enamel-lemon.vercel.app",
  "https://previsit-pi.vercel.app",
  "http://localhost:3411", // enamel local dev
  "http://localhost:3000", // pre-visit local dev
];

function corsHeaders(origin: string | null): Record<string, string> {
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
  }
  return {};
}

// 10 messages per address per hour, enough for a person and not for a script
const rateMap = new Map<string, { count: number; resetAt: number }>();
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 3600_000 });
    return false;
  }
  if (entry.count >= 10) return true;
  entry.count++;
  return false;
}

// nothing a visitor types reaches the email as live HTML
const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function OPTIONS(request: Request) {
  const origin = request.headers.get("origin");
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const cors = corsHeaders(origin);

  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429, headers: cors });
    }

    const { name, email, message, source } = await request.json();

    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string" || !name.trim() || !message.trim()) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400, headers: cors });
    }
    if (!EMAIL_RE.test(email) || email.length > 200 || name.length > 200 || message.length > 5000) {
      return NextResponse.json({ error: "Please check the email address and the length of the message" }, { status: 400, headers: cors });
    }
    // a line break in a name could smuggle in extra mail headers
    const safeName = name.replace(/[\r\n]+/g, " ").trim();

    // source lets Enamel's and Pre-Visit's cross-origin submissions be told
    // apart from the portfolio's own form in the inbox, without needing a
    // separate endpoint per site.
    const SOURCE_LABELS: Record<string, string> = {
      enamel: "Enamel",
      "pre-visit": "Pre-Visit",
    };
    const siteName = SOURCE_LABELS[source] ?? "your portfolio";
    const label = SOURCE_LABELS[source] ? `${SOURCE_LABELS[source]} Contact` : "Portfolio Contact";

    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": process.env.BREVO_API_KEY!,
      },
      body: JSON.stringify({
        sender: {
          name: label,
          email: process.env.BREVO_SENDER_EMAIL!,
        },
        to: [{ email: process.env.BREVO_SENDER_EMAIL! }],
        replyTo: { name: safeName, email },
        subject: `${label}: ${safeName}`,
        htmlContent: `
          <h2>New message from ${siteName}</h2>
          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <hr />
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        `,
      }),
    });

    if (!res.ok) {
      const error = await res.json();
      console.error("Brevo error:", error);
      return NextResponse.json(
        { error: "Failed to send message" },
        { status: 500, headers: cors }
      );
    }

    return NextResponse.json({ success: true }, { headers: cors });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500, headers: cors }
    );
  }
}
