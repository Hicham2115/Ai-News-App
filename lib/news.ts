import Parser from "rss-parser";

const parser = new Parser();

const FEEDS = [
  { name: "OpenAI", url: "https://openai.com/news/rss.xml" },
  { name: "Anthropic", url: "https://www.anthropic.com/rss.xml" },
  { name: "Google AI", url: "https://blog.google/technology/ai/rss/" },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/" },
  { name: "VentureBeat AI", url: "https://venturebeat.com/category/ai/feed/" },
  { name: "The Verge AI", url: "https://www.theverge.com/ai-artificial-intelligence/rss/index.xml" },
];

export type NewsArticle = {
  title: string;
  link: string;
  source: string;
  publishedAt: string;
  summary: string;
};

export async function fetchAiNews({
  hoursBack,
  limit,
}: {
  hoursBack: number;
  limit: number;
}): Promise<NewsArticle[]> {
  const cutoff = Date.now() - hoursBack * 60 * 60 * 1000;

  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const parsed = await parser.parseURL(feed.url);
      return (parsed.items ?? []).map((item) => ({
        title: item.title ?? "Untitled",
        link: item.link ?? "",
        source: feed.name,
        publishedAt: item.isoDate ?? item.pubDate ?? "",
        summary: (item.contentSnippet ?? "").slice(0, 220),
      }));
    })
  );

  const articles = results
    .filter((r): r is PromiseFulfilledResult<NewsArticle[]> => r.status === "fulfilled")
    .flatMap((r) => r.value)
    .filter((article) => article.publishedAt && new Date(article.publishedAt).getTime() >= cutoff)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return articles.slice(0, limit);
}
