import { NextRequest } from "next/server";
import { fetchAiNews } from "@/lib/news";
import { sendDigestEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const articles = await fetchAiNews({ hoursBack: 24 * 7, limit: 20 });
    await sendDigestEmail({ articles, period: "weekly" });
    return Response.json({ sent: articles.length });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to send weekly digest" },
      { status: 500 }
    );
  }
}
