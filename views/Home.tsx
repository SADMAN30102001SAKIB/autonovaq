import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { Container, Section, SectionHead, Button } from "@/components/ui";
import HeroScene from "@/components/HeroScene";
import Marquee from "@/components/Marquee";
import StoryVisual from "@/components/StoryVisual";
import CTA from "@/components/CTA";
import { FeaturesIncluded } from "@/components/Pricing";
import Ecosystem, { EcosystemLinks } from "@/components/Ecosystem";
import { businessModules } from "@/lib/modules";
import { stats, plans } from "@/lib/content";
import { stories, groups } from "@/lib/stories";
import { L, tr, type Lang } from "@/lib/i18n";

/* Bento placement for the 15 summary cards (6 column grid on large screens) */
const SPAN: Record<string, string> = {
  "orders-on-autopilot": "md:col-span-2 lg:col-span-4",
  "fraud-shield": "lg:col-span-2",
  "ai-sales-agent": "lg:col-span-2 lg:row-span-2",
  "live-delivery-tracking": "lg:col-span-2",
  "inventory-that-never-lies": "lg:col-span-2",
  "search-by-picture": "lg:col-span-2",
  "ads-that-pause-themselves": "lg:col-span-2",
  "database-time-travel": "lg:col-span-3",
  "ai-accountant": "lg:col-span-3",
  "tracking-and-growth": "lg:col-span-3",
  "teams-and-brands": "lg:col-span-3",
  "serverless-edge-security": "lg:col-span-2",
  "zero-bandwidth-bill": "lg:col-span-2",
  "nearest-edge": "md:col-span-2 lg:col-span-2",
  "fastest-website": "md:col-span-2 lg:col-span-6",
};
const ORDER = Object.keys(SPAN);

export default function Home({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const cards = ORDER.map((slug) => stories.find((s) => s.slug === slug)!);

  return (
    <>
      <HeroScene lang={lang} />

      {/* Proof strip */}
      <section aria-label={t("Integrations and results", "ইন্টিগ্রেশন ও ফলাফল")} className="py-12 md:py-16">
        <Container>
          <p className="label mb-6 text-center text-fg-3">{t("Works out of the box with", "যেগুলোর সাথে সরাসরি কাজ করে")}</p>
          <Marquee />
          <dl data-reveal className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label.en} className="flex flex-col-reverse bg-ink p-6 md:p-8">
                <dt className="mt-2 text-[14px] text-fg-3">{s.label[lang]}</dt>
                <dd className="text-[36px] font-semibold leading-none tracking-[-0.04em] text-fg md:text-[48px]">
                  {s.value}
                  {s.unit[lang] && <span className="ml-1 text-[20px] text-fg-3">{s.unit[lang]}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Ecosystem: every module plugged into one core */}
      <Section id="ecosystem">
        <SectionHead
          align="center"
          label={t("The ecosystem", "ইকোসিস্টেম")}
          title={t("Twelve modules, one login, one database", "১২টি মডিউল, এক লগইন, এক ডাটাবেস")}
          sub={t(
            "Store, stock, couriers, customers, staff, money, ads and AI all plug into the same core, so every order updates everything at once.",
            "স্টোর, স্টক, কুরিয়ার, কাস্টমার, স্টাফ, হিসাব, অ্যাড আর AI—সব একই কোরে যুক্ত, তাই একটি অর্ডারেই সবকিছু একসাথে আপডেট হয়।",
          )}
        />
        <Ecosystem lang={lang} />
        <EcosystemLinks lang={lang} featureTotal="100+" moduleTotal={businessModules.length} />
      </Section>

      {/* Animated summary of everything AutoNovaQ does */}
      <Section id="summary" className="scroll-mt-20">
        <SectionHead
          label={t("At a glance", "এক নজরে")}
          title={t("Everything AutoNovaQ does, in fifteen moving pictures", "AutoNovaQ যা যা করে, ১৫টি চলমান ছবিতে")}
          sub={t(
            "Each card shows a feature working, the way it runs inside your store. Open any of them for the full story.",
            "প্রতিটি কার্ডে দেখুন একটি ফিচার আপনার স্টোরে কীভাবে কাজ করে। বিস্তারিত জানতে যেকোনোটি খুলুন।",
          )}
          action={
            <Button href={L(lang, "/blog/")} variant="secondary" arrow>
              {t("Read all stories", "সব লেখা পড়ুন")}
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {cards.map((s, i) => (
            <article
              key={s.slug}
              data-reveal
              style={{ ["--d" as string]: i % 3 }}
              className={`group flex min-w-0 flex-col rounded-3xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-line-strong md:p-6 ${SPAN[s.slug]}`}
            >
              <span className="label text-fg-3">
                <span className="text-signal">{String(i + 1).padStart(2, "0")}</span> · {groups[s.group][lang]}
              </span>
              <h3 className="title-1 mt-3 text-fg">
                <Link href={L(lang, `/blog/${s.slug}/`)} className="transition-colors duration-300 hover:text-signal">
                  {s.title[lang]}
                </Link>
              </h3>
              <p className="body-3 mt-2 max-w-[520px] text-fg-2">{s.card[lang]}</p>
              <div className="mt-auto pt-6">
                <StoryVisual k={s.visual} lang={lang} />
              </div>
              <Link
                href={L(lang, `/blog/${s.slug}/`)}
                className="mt-4 inline-flex items-center gap-1 self-start py-1 text-[14px] font-medium text-fg-2 transition-colors duration-300 hover:text-fg"
                aria-label={`${t("Read more about", "আরও পড়ুন:")} ${s.title[lang]}`}
              >
                {t("Read more", "আরও পড়ুন")}
                <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* Compact plans */}
      <Section>
        <SectionHead
          label={t("Pricing", "মূল্য")}
          title={t("Monthly, one time, or built to order", "মাসিক, এককালীন, অথবা অর্ডার অনুযায়ী তৈরি")}
          action={
            <Link href={L(lang, "/pricing/")} className="inline-flex items-center gap-1 text-[14px] font-medium text-fg-2 transition-colors duration-300 hover:text-fg">
              {t("Compare plans in detail", "প্ল্যানের বিস্তারিত তুলনা")} <ArrowUpRight size={14} weight="bold" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => (
            <Link
              key={p.id}
              href={L(lang, p.href)}
              data-reveal
              style={{ ["--d" as string]: i }}
              className={`group flex flex-col rounded-3xl border p-6 transition-colors duration-300 md:p-8 ${p.featured ? "border-line-strong bg-raised" : "border-line bg-surface hover:border-line-strong"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="title-2 text-fg">{p.name[lang]}</h3>
                {p.featured && <span className="whitespace-nowrap rounded-full bg-signal px-3 py-1 text-[12px] font-medium text-signal-ink">{t("Most chosen", "সবচেয়ে জনপ্রিয়")}</span>}
              </div>
              <p className="mt-6 text-[36px] font-semibold leading-none tracking-[-0.04em] text-fg">{p.price[lang]}</p>
              <p className="caption mt-2 text-fg-3">{p.cadence[lang]}</p>
              <p className="body-3 mt-4 text-fg-2">{p.summary[lang]}</p>
              <ul className="mt-6 flex flex-col gap-2">
                {p.includes.slice(0, 3).map((f) => (
                  <li key={f.en} className="flex gap-2 text-[14px] text-fg-2">
                    <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {f[lang]}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-medium text-fg">
                {p.cta[lang]} <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <FeaturesIncluded lang={lang} />
      </Section>

      <CTA lang={lang} />
    </>
  );
}
