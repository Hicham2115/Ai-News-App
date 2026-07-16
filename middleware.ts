import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const user = process.env.DASHBOARD_USER;
  const pass = process.env.DASHBOARD_PASS;

  // If no credentials are configured, don't lock anyone out.
  if (!user || !pass) return NextResponse.next();

  const auth = req.headers.get("authorization");
  if (auth) {
    const [scheme, encoded] = auth.split(" ");
    if (scheme === "Basic" && encoded) {
      const [providedUser, providedPass] = Buffer.from(encoded, "base64")
        .toString()
        .split(":");
      if (providedUser === user && providedPass === pass) {
        return NextResponse.next();
      }
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="AI News Digest"' },
  });
}

// Cron routes are excluded so Vercel Cron (which auths via CRON_SECRET, not Basic Auth) can hit them.
export const config = {
  matcher: ["/((?!api/cron).*)"],
};
