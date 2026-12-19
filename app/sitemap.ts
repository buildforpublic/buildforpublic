import type { MetadataRoute } from "next";

const BASE = "https://www.buildforpublic.com";

const ROUTES: [string, MetadataRoute.Sitemap[number]["changeFrequency"], number][] = [
  ["", "weekly", 1],
  ["/manifesto", "monthly", 0.9],
  ["/about", "monthly", 0.7],
  ["/community", "weekly", 0.8],
  ["/directory", "weekly", 0.8],
  ["/resources", "monthly", 0.6],
  ["/volunteer", "monthly", 0.8],
  ["/request", "monthly", 0.8],
  ["/submit", "monthly", 0.5],
  ["/join", "monthly", 0.6],
  ["/brand", "monthly", 0.5],
  ["/aiforgood", "monthly", 0.9],
  ["/aiforgood/my", "monthly", 0.9],
  ["/aiforgood/ngo", "monthly", 0.9],
  ["/people/rashad", "yearly", 0.4],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(([path, changeFrequency, priority]) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
