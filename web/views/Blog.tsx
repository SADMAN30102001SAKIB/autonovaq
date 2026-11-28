import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { Container } from "@/components/ui";
import { stories, groups, type Story } from "@/lib/stories";
import { L, tr, type Lang } from "@/lib/i18n";

export default function Blog({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const order: Story["group"][] = ["sell", "grow", "run", "edge"];
  let n = 0;
  return (
    <>
      <PageHero
        label={t(`${stories.length} stories`, `${stories.length}টি লেখা`)}
        title={t("How AutoNovaQ works, one feature at a time", "AutoNovaQ কীভাবে কাজ করে, একটি একটি ফিচার ধরে")}
        sub={t(
          "Short, plain reads on each part of the platform: the problem it solves, how it works and what you get.",
          "প্ল্যাটফর্মের প্রতিটি অংশ নিয়ে ছোট, সহজ লেখা: কোন সমস্যার সমাধান, কীভাবে কাজ করে, আর আপনি কী পান।",
        )}
      />
      <section className="pb-16 md:pb-24">
        <Container>
          <div className="flex flex-col gap-16">
            {order.map((g) => (
              <div key={g}>
                <h2 data-reveal className="label mb-6 border-b border-line-soft pb-4 text-fg-3">
                  {groups[g][lang]}
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {stories
                    .filter((s) => s.group === g)
                    .map((s, i) => {
                      n += 1;
                      return (
                        <Link
                          key={s.slug}
                          href={L(lang, `/blog/${s.slug}/`)}
                          data-reveal
                          style={{ ["--d" as string]: i % 3 }}
                          className="group flex flex-col rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-raised md:p-8"
                        >
                          <div className="flex items-center justify-between font-mono text-[12px] text-fg-3">
                            <span className="text-signal">{String(n).padStart(2, "0")}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} /> {t(`${s.minutes} min`, `${s.minutes} মিনিট`)}
                            </span>
                          </div>
                          <h3 className="title-1 mt-6 text-fg">{s.title[lang]}</h3>
                          <p className="body-3 mt-3 text-fg-2">{s.card[lang]}</p>
                          <span className="mt-auto inline-flex items-center gap-1 pt-8 text-[14px] font-medium text-fg-2 transition-colors duration-300 group-hover:text-fg">
                            {t("Read the story", "লেখাটি পড়ুন")} <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </Link>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CTA lang={lang} />
    </>
  );
}
