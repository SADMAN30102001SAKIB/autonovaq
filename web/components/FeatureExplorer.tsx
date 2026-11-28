"use client";

import { useEffect, useMemo, useState } from "react";
import { MagnifyingGlass, Sparkle, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { categories, features, type CategoryId } from "@/lib/features";
import Link from "next/link";
import { L, type Lang } from "@/lib/i18n";
import { featureStory } from "@/lib/stories";
import { cx } from "./ui";

export default function FeatureExplorer({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);

  useEffect(() => {
    const h = window.location.hash.slice(1) as CategoryId;
    if (categories.some((c) => c.id === h)) setCat(h);
  }, []);

  const query = q.trim().toLowerCase();
  const list = useMemo(
    () =>
      features.filter((f) => {
        if (cat !== "all" && f.category !== cat) return false;
        if (!query) return true;
        // search both languages so "stock" and "স্টক" both work
        return [f.title.en, f.title.bn, f.desc.en, f.desc.bn].some((s) => s.toLowerCase().includes(query));
      }),
    [cat, query],
  );

  const grouped = categories.map((c) => ({ ...c, items: list.filter((f) => f.category === c.id) })).filter((g) => g.items.length);

  return (
    <div>
      <div className="sticky top-[76px] z-30 -mx-4 mb-10 border-y border-line-soft bg-ink/85 px-4 py-3 backdrop-blur-xl sm:top-[84px] md:mx-0 md:rounded-2xl md:border">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1 md:max-w-[280px]">
            <span className="sr-only">{t("Search features", "ফিচার খুঁজুন")}</span>
            <MagnifyingGlass size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-3" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("Search features", "ফিচার খুঁজুন")}
              className="h-11 w-full rounded-full border border-line bg-surface pl-10 pr-4 text-[14px] text-fg placeholder:text-fg-3 focus:border-line-strong focus:outline-none"
            />
          </label>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0" role="tablist" aria-label={t("Feature categories", "ফিচার ক্যাটাগরি")}>
            {[{ id: "all" as const, label: { en: "All", bn: "সব" } }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => {
                  setCat(c.id);
                  history.replaceState(null, "", c.id === "all" ? window.location.pathname : `#${c.id}`);
                }}
                className={cx(
                  "h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-medium transition-colors duration-300",
                  cat === c.id ? "bg-fg text-ink" : "border border-line text-fg-2 hover:text-fg",
                )}
              >
                {c.label[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {grouped.length === 0 && (
        <div className="rounded-3xl border border-line bg-surface p-12 text-center">
          <p className="title-2 text-fg">{t(`No feature matches “${q}”`, `“${q}” এর সাথে কোনো ফিচার মেলেনি`)}</p>
          <p className="body-3 mt-2 text-fg-2">
            {t("Try a broader word like “stock”, “AI” or “courier”, or ask us whether we can build it.", "“স্টক”, “AI” বা “কুরিয়ার” এর মতো শব্দ দিয়ে চেষ্টা করুন, অথবা আমাদের জিজ্ঞেস করুন—বানিয়ে দেওয়া যায় কিনা।")}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-16">
        {grouped.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`h-${g.id}`} className="scroll-mt-40">
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-line-soft pb-4">
              <div>
                <h2 id={`h-${g.id}`} className="heading-3 text-fg">{g.label[lang]}</h2>
                <p className="body-3 mt-1 text-fg-2">{g.blurb[lang]}</p>
              </div>
              <span className="font-mono text-[12px] text-fg-3">{String(g.items.length).padStart(2, "0")}</span>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((f) => {
                const I = f.icon;
                return (
                  <li
                    key={f.id}
                    className={cx(
                      "type-in flex flex-col rounded-2xl border p-6 transition-colors duration-300",
                      f.unique ? "border-line-strong bg-raised" : "border-line bg-surface hover:border-line-strong",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-elevated text-fg">
                        <I size={20} />
                      </span>
                      {f.unique && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-signal/10 px-2 py-1 text-[12px] font-medium text-signal">
                          <Sparkle size={12} weight="fill" /> {t("Unique", "ইউনিক")}
                        </span>
                      )}
                    </div>
                    <h3 className="title-2 mt-6 text-fg">{f.title[lang]}</h3>
                    <p className="body-3 mt-2 text-fg-2">{f.desc[lang]}</p>
                    {featureStory[f.id] && (
                      <Link
                        href={L(lang, `/blog/${featureStory[f.id]}/`)}
                        className="mt-auto inline-flex items-center gap-1 self-start pt-5 text-[13px] font-medium text-fg-2 transition-colors duration-300 hover:text-fg"
                      >
                        {t("How it works", "কীভাবে কাজ করে")} <ArrowRight size={12} weight="bold" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
