import { indexableStaticPaths, siteUrl } from "@/lib/seo/constants";

/** Public IndexNow key. Bing reads it from `/{key}.txt`. */
export const indexNowKey = "7f3c9a2e4b8d16f0a5c1e9d2478b3a6c";

export const indexNowKeyPath = `/${indexNowKey}.txt`;

function shouldPing(): boolean {
  if (process.env.VERCEL_ENV !== "production") return false;
  if (process.env.SITE_ALLOW_INDEXING === "false") return false;
  return true;
}

export async function pingIndexNow(urls: string[] = indexableStaticPaths.map((path) => `${siteUrl}${path === "/" ? "/" : `${path}/`}`)): Promise<void> {
  if (!shouldPing() || urls.length === 0) return;

  try {
    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "www.transmuter.net",
        key: indexNowKey,
        keyLocation: `${siteUrl}${indexNowKeyPath}`,
        urlList: urls,
      }),
    });
  } catch {
    // IndexNow is best-effort. A failed ping must not break the sitemap.
  }
}
