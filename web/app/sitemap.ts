import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { routes } from "@/lib/meta";
import { L } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).flatMap((r) =>
    (["en", "bn"] as const).map((lang) => ({
      url: site.url + L(lang, r.path),
      changeFrequency: "monthly" as const,
      priority: r.path === "/" ? 1 : r.path === "/pricing/" || r.path === "/features/" ? 0.9 : 0.7,
      alternates: { languages: { en: site.url + r.path, bn: site.url + L("bn", r.path) } },
    })),
  );
}
