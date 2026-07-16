import { Resend } from "resend";
import type { NewsArticle } from "./news";

function buildHtml(articles: NewsArticle[], period: "daily" | "weekly") {
  const heading = period === "daily" ? "Your Daily AI News" : "Your Weekly AI News";

  if (articles.length === 0) {
    return `<div style="font-family: sans-serif; padding: 24px;">
      <h1>${heading}</h1>
      <p>No new articles found for this period.</p>
    </div>`;
  }

  const items = articles
    .map(
      (article) => `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
          <a href="${article.link}" style="font-size: 16px; font-weight: 600; color: #111; text-decoration: none;">${article.title}</a>
          <div style="font-size: 12px; color: #888; margin-top: 4px;">${article.source} &middot; ${new Date(article.publishedAt).toLocaleDateString()}</div>
          <p style="font-size: 14px; color: #444; margin-top: 6px;">${article.summary}</p>
        </td>
      </tr>`
    )
    .join("");

  return `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
    <h1 style="font-size: 20px;">${heading}</h1>
    <table width="100%" cellpadding="0" cellspacing="0">${items}</table>
  </div>`;
}

export async function sendDigestEmail({
  articles,
  period,
}: {
  articles: NewsArticle[];
  period: "daily" | "weekly";
}) {
  const recipient = process.env.RECIPIENT_EMAIL;
  const from = process.env.FROM_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;

  if (!recipient || !from || !apiKey) {
    throw new Error("RESEND_API_KEY, RECIPIENT_EMAIL, or FROM_EMAIL is not configured");
  }

  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to: recipient,
    subject: period === "daily" ? "Your Daily AI News Digest" : "Your Weekly AI News Digest",
    html: buildHtml(articles, period),
  });
}
