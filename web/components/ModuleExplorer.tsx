"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { businessModules } from "@/lib/modules";
import type { Lang } from "@/lib/i18n";
import { cx } from "./ui";

export default function ModuleExplorer({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(businessModules[0].id);
  const mod = businessModules.find((m) => m.id === active)!;
  const Icon = mod.Icon;
  const count = mod.groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-8">
      <div
        role="tablist"
        aria-label={lang === "bn" ? "বিজনেস মডিউল" : "Business modules"}
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
      >
        {businessModules.map((m) => {
          const I = m.Icon;
          const on = m.id === active;
          return (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="module-panel"
              onClick={() => setActive(m.id)}
              className={cx(
                "flex h-11 shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-4 text-left text-[14px] font-medium transition-colors duration-300 lg:h-12 lg:rounded-xl",
                on ? "bg-fg text-ink" : "border border-line text-fg-2 hover:text-fg lg:border-transparent lg:hover:bg-surface",
              )}
            >
              <I size={18} />
              {m.short[lang]}
            </button>
          );
        })}
      </div>

      <div id="module-panel" role="tabpanel" key={mod.id} className="type-in rounded-3xl border border-line bg-surface p-6 md:p-8">
        <div className="flex flex-col gap-6 border-b border-line-soft pb-8 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-elevated text-fg">
              <Icon size={24} />
            </span>
            <div>
              <h3 className="heading-3 text-fg">{mod.name[lang]}</h3>
              <p className="body-2 mt-2 max-w-[560px] text-fg-2">{mod.tagline[lang]}</p>
            </div>
          </div>
          <span className="shrink-0 font-mono text-[12px] text-fg-3 md:pt-2">
            {count} {lang === "bn" ? "টি সুবিধা" : "capabilities"}
          </span>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {mod.groups.map((g) => (
            <div key={g.title.en}>
              <h4 className="label text-fg-3">{g.title[lang]}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {g.items.map((it) => (
                  <li key={it.en} className="flex gap-3 text-[14px] text-fg-2">
                    <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" />
                    {it[lang]}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
