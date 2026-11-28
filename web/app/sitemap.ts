import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { routes } from "@/lib/meta";
import { L } from "@/lib/i18n";
import { stories } from "@/lib/stories";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...Object.values(routes).map((r) => r.path), ...stories.map((s) => `/blog/${s.slug}/`)];
  return paths.flatMap((path) =>
    (["en", "bn"] as const).map((lang) => ({
      url: site.url + L(lang, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/pricing/" || path === "/features/" ? 0.9 : path.startsWith("/blog/") ? 0.6 : 0.7,
      alternates: { languages: { en: site.url + path, bn: site.url + L("bn", path) } },
    })),
  );
}
