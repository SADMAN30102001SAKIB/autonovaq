import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import FeatureExplorer from "@/components/FeatureExplorer";
import CTA from "@/components/CTA";
import { Button, Container, Section, SectionHead } from "@/components/ui";
import { featureCount, features } from "@/lib/features";
import { businessModules, moduleCapabilityCount } from "@/lib/modules";
import { L, tr, type Lang } from "@/lib/i18n";

export default function Features({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const unique = features.filter((f) => f.unique).length;
  const total = featureCount + moduleCapabilityCount;
  return (
    <>
      <PageHero
        label={t(`${total}+ capabilities · ${unique} you will not find elsewhere`, `${total}+ সুবিধা · ${unique}টি অন্য কোথাও পাবেন না`)}
        title={t("Every feature, one platform", "সব ফিচার, এক প্ল্যাটফর্মে")}
        sub={t(
          `${featureCount} headline features below, plus ${moduleCapabilityCount} more inside the business modules. Everything is connected to the same orders, stock and customers, so nothing needs to be typed twice.`,
          `নিচে ${featureCount}টি প্রধান ফিচার, আর বিজনেস মডিউলের ভেতরে আরও ${moduleCapabilityCount}টি। সবকিছু একই অর্ডার, স্টক আর কাস্টমার ডাটার সাথে যুক্ত—কিছুই দুইবার টাইপ করতে হয় না।`,
        )}
      >
        <Button href={L(lang, "/contact/")} arrow>
          {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
        </Button>
        <Button href="#capabilities" variant="secondary">
          {t("Jump to module capabilities", "মডিউলের সুবিধায় যান")}
        </Button>
      </PageHero>
      <section className="pb-16 md:pb-24">
        <Container>
          <FeatureExplorer lang={lang} />
        </Container>
      </section>

      <Section id="capabilities" className="scroll-mt-24">
        <SectionHead
          label={t(`${moduleCapabilityCount} more capabilities`, `আরও ${moduleCapabilityCount}টি সুবিধা`)}
          title={t("And inside every module", "আর প্রতিটি মডিউলের ভেতরে")}
          sub={t("Open any module to see everything it includes. Each one is switched on when you need it.", "যেকোনো মডিউল খুলে ভেতরের সবকিছু দেখুন। দরকার হলে প্রতিটি আলাদাভাবে চালু করা যায়।")}
          action={
            <Button href={L(lang, "/modules/")} variant="secondary" arrow>
              {t("Explore modules", "মডিউল দেখুন")}
            </Button>
          }
        />
        <div className="grid gap-3 md:grid-cols-2">
          {businessModules.map((m) => {
            const count = m.groups.reduce((n, g) => n + g.items.length, 0);
            return (
              <details key={m.id} data-reveal className="group min-w-0 rounded-2xl border border-line bg-surface open:bg-raised">
                <summary className="flex items-center gap-4 p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-elevated text-fg">
                    <m.Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-semibold text-fg">{m.name[lang]}</span>
                    <span className="block truncate text-[12px] text-fg-3">{m.tagline[lang]}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[12px] text-signal">{count}</span>
                </summary>
                <div className="grid gap-6 border-t border-line-soft p-5 sm:grid-cols-2">
                  {m.groups.map((g) => (
                    <div key={g.title.en}>
                      <h3 className="label text-fg-3">{g.title[lang]}</h3>
                      <ul className="mt-3 flex flex-col gap-2">
                        {g.items.map((it) => (
                          <li key={it.en} className="text-[13px] leading-snug text-fg-2">
                            {it[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
        <p className="mt-8 text-center">
          <Link href={L(lang, "/pricing/")} className="inline-flex items-center gap-1 text-[14px] font-medium text-fg-2 transition-colors duration-300 hover:text-fg">
            {t("Every feature on this page is included in Advanced Growth", "এই পেজের সব ফিচার Advanced Growth প্ল্যানে অন্তর্ভুক্ত")} <ArrowRight size={14} weight="bold" />
          </Link>
        </p>
      </Section>

      <CTA lang={lang} title={t("See every feature working on your own products", "আপনার নিজের প্রোডাক্টে সব ফিচার চালিয়ে দেখুন")} />
    </>
  );
}
