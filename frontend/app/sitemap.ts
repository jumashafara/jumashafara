import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { getSite } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, courses, posts } = await getSite();
  return [
    "", "/projects", "/courses", "/blog", "/cv", "/contact",
    ...projects.map((item) => `/projects/${item.slug}`),
    ...courses.map((item) => `/courses/${item.slug}`),
    ...posts.map((item) => `/blog/${item.slug}`),
  ].map((path) => ({ url: `${SITE}${path}` }));
}
