import type { Metadata } from "next";

export const SITE_URL = "https://www.buildforpublic.com";
const OG_IMAGE = `${SITE_URL}/og/buildforpublic.png`;

// Per-page metadata with its own canonical, og:url and a title that the root
// template ("%s — Build for Public") completes.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Build for Public",
      title: `${title} — Build for Public`,
      description,
      url,
      images: [{ url: OG_IMAGE, width: 1600, height: 827, alt: "Build for Public" }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@build4public",
      creator: "@build4public",
      title: `${title} — Build for Public`,
      description,
      images: [OG_IMAGE],
    },
  };
}
