import type { Metadata } from "next";
import { profile } from "./portfolio";

export const openGraph = {
  type: "website",
  siteName: profile.brand,
  title: `${profile.name} — ${profile.role}`,
  description: profile.description,
  images: [
    {
      url: "/social-card.png",
      width: 1200,
      height: 630,
      alt: `${profile.name}, ${profile.role}`,
    },
  ],
} satisfies Metadata["openGraph"];

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraph, url: path, title, description },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social-card.png"],
    },
  };
}
