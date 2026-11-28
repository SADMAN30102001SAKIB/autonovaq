import Link from "next/link";
import { Check, Minus, ArrowRight, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { plans, planMatrix, costComparison } from "@/lib/content";
import { L, tr, type Lang } from "@/lib/i18n";
import { Button, cx } from "./ui";

/** Strip under the plan cards: every feature on /features/ ships with Advanced. */
export function FeaturesIncluded({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <Link
      href={L(lang, "/features/")}
      data-reveal
      className="group mt-4 flex flex-col gap-4 rounded-3xl border border-signal/40 bg-signal/10 p-6 transition-colors duration-300 hover:bg-signal/15 md:flex-row md:items-center md:p-8"
    >
      <SealCheck size={32} weight="fill" className="shrink-0 text-signal" />
      <span className="min-w-0 flex-1">
        <span className="title-2 block text-fg">
          {t("Every feature on the features page is included", "ফিচার পেজের প্রতিটি ফিচার অন্তর্ভুক্ত")}
        </span>
        <span className="body-3 mt-1 block text-fg-2">
          {t(
            "Advanced Growth comes with all 100+ features and every module. Starter covers the core, and Custom Development adds anything that is not there yet.",
            "Advanced Growth-এ থাকছে ১০০+ ফিচার আর সব মডিউল। Starter-এ মূল ফিচারগুলো, আর যা এখনো নেই তা যোগ করে কাস্টম ডেভেলপমেন্ট।",
          )}
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-fg">
        {t("See all features", "সব ফিচার দেখুন")} <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function PricingCards({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {plans.map((p, i) => (
        <article
          key={p.id}
          data-reveal
          style={{ ["--d" as string]: i }}
          className={cx("relative flex flex-col rounded-3xl border p-6 md:p-8", p.featured ? "border-line-strong bg-raised" : "border-line bg-surface")}
        >
          <div className="flex min-h-[28px] items-center justify-between gap-3">
            <h3 className="title-1 text-fg">{p.name[lang]}</h3>
            {p.featured && <span className="whitespace-nowrap rounded-full bg-signal px-3 py-1 text-[12px] font-medium text-signal-ink">{t("Most chosen", "সবচেয়ে জনপ্রিয়")}</span>}
          </div>
          <p className="body-3 mt-3 min-h-[44px] text-fg-2">{p.summary[lang]}</p>
          <div className="mt-8 flex items-baseline gap-2">
            <span className="text-[48px] font-semibold leading-none tracking-[-0.04em] text-fg">{p.price[lang]}</span>
          </div>
          <p className="caption mt-2 text-fg-3">{p.cadence[lang]}</p>
          <Button href={L(lang, p.href)} variant={p.featured ? "primary" : "secondary"} className="mt-8 w-full" arrow>
            {p.cta[lang]}
          </Button>
          <ul className="mt-8 flex flex-col gap-3 border-t border-line-soft pt-8">
            {p.includes.map((f) => (
              <li key={f.en} className="flex gap-3 text-[14px] text-fg-2">
                <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" />
                {f[lang]}
              </li>
            ))}
          </ul>
          {p.featured && (
            <Link href={L(lang, "/features/")} className="mt-6 inline-flex items-center gap-1 text-[14px] font-medium text-signal">
              {t("Includes every feature on the features page", "ফিচার পেজের সব ফিচার অন্তর্ভুক্ত")} <ArrowRight size={14} weight="bold" />
            </Link>
          )}
          <p className="caption mt-auto pt-8 text-fg-3">{p.note[lang]}</p>
        </article>
      ))}
    </div>
  );
}

export function PlanMatrix({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <div data-reveal className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">{t("Plan comparison", "প্ল্যান তুলনা")}</caption>
        <thead>
          <tr className="border-b border-line bg-surface">
            <th scope="col" className="p-4 text-[14px] font-medium text-fg-3">{t("Capability", "সুবিধা")}</th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={cx("p-4 text-[14px] font-semibold", p.featured ? "text-fg" : "text-fg-2")}>
                {p.name[lang]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planMatrix.map((row) => (
            <tr key={row.label.en} className="border-b border-line-soft last:border-0">
              <th scope="row" className="p-4 text-[14px] font-normal text-fg-2">{row.label[lang]}</th>
              {row.values.map((v, i) => (
                <td key={i} className="p-4 text-[14px]">
                  {v === true ? (
                    <Check size={18} weight="bold" className="text-signal" aria-label={t("Included", "আছে")} />
                  ) : v === false ? (
                    <Minus size={18} className="text-line-strong" aria-label={t("Not included", "নেই")} />
                  ) : (
                    <span className="text-fg">{v[lang]}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CostTable({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <div data-reveal className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <caption className="sr-only">{t("First year cost comparison", "প্রথম বছরের খরচ তুলনা")}</caption>
        <thead>
          <tr className="border-b border-line bg-surface text-[14px] text-fg-3">
            <th scope="col" className="p-4 font-medium">{t("Option", "পদ্ধতি")}</th>
            <th scope="col" className="p-4 font-medium">{t("Upfront", "শুরুর খরচ")}</th>
            <th scope="col" className="p-4 font-medium">{t("Monthly", "মাসিক")}</th>
            <th scope="col" className="p-4 font-medium">{t("First year", "প্রথম বছর")}</th>
          </tr>
        </thead>
        <tbody>
          {costComparison.map((r) => (
            <tr key={r.label.en} className={cx("border-b border-line-soft text-[14px] last:border-0", r.ours && "bg-raised")}>
              <th scope="row" className={cx("p-4 font-medium", r.ours ? "text-fg" : "text-fg-2")}>{r.label[lang]}</th>
              <td className="p-4 font-mono text-fg-2">{r.initial}</td>
              <td className="p-4 font-mono text-fg-2">{r.monthly}</td>
              <td className={cx("p-4 font-mono", r.ours ? "text-signal" : "text-fg-2")}>{r.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="caption border-t border-line-soft p-4 text-fg-3">
        {t("* Plus a small yearly maintenance fee for updates, monitoring and support.", "* সাথে আপডেট, মনিটরিং ও সাপোর্টের জন্য ছোট একটি বার্ষিক মেইনটেন্যান্স ফি।")}
      </p>
    </div>
  );
}
