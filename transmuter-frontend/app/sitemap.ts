import type { MetadataRoute } from "next";
import { absoluteUrl, contentLastModified, indexableStaticPaths } from "@/lib/seo/constants";
import { pingIndexNow } from "@/lib/seo/indexnow";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = indexableStaticPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: contentLastModified,
  }));

  void pingIndexNow(entries.map((entry) => entry.url));

  return entries;
}
