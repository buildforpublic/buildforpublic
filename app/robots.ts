import type { MetadataRoute } from "next";

const PRIVATE = ["/admin", "/api/", "/profile", "/post-signin", "/join/complete", "/sign-in", "/sign-up"];

export default function robots(): MetadataRoute.Robots {
  const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: aiBots, allow: "/", disallow: PRIVATE },
    ],
    sitemap: "https://www.buildforpublic.com/sitemap.xml",
    host: "https://www.buildforpublic.com",
  };
}
