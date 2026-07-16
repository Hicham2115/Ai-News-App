import { NextRequest } from "next/server";
import { z } from "zod";
import { fetchAiNews } from "@/lib/news";
import { sendDigestEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

const bodySchema = z.object({ period: z.enum(["daily", "weekly"]) });

export async function POST(req: NextRequest) {
  try {
    const body = bodySchema.parse(await req.json());
    const hoursBack = body.period === "daily" ? 24 : 24 * 7;

    const articles = await fetchAiNews({ hoursBack, limit: 15 });
    await sendDigestEmail({ articles, period: body.period });

    return Response.json({ sent: articles.length });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to send digest" },
      { status: 400 }
    );
  }
}
