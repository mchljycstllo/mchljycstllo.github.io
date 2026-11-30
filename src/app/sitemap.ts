import type { MetadataRoute } from "next";
import { profile, publicProjects, publicResume } from "@/content/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about/",
    "/projects/",
    "/contact/",
    ...(publicResume ? [publicResume.href] : []),
    ...publicProjects.map(({ slug }) => `/projects/${slug}/`),
  ];

  return routes.map((route) => ({ url: new URL(route, profile.site).href }));
}
