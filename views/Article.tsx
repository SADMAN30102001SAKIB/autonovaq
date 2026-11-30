import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock } from "@phosphor-icons/react/dist/ssr";
import { Container, Section, Button, Label } from "@/components/ui";
import StoryVisual from "@/components/StoryVisual";
import CTA from "@/components/CTA";
import { groups, storyBySlug, type Story } from "@/lib/stories";
import { site } from "@/lib/site";
import { L, tr, type Lang } from "@/lib/i18n";

export default function Article({ story: s, lang }: { story: Story; lang: Lang }) {
  const t = tr(lang);
  const related = s.related.map((r) => storyBySlug[r]).filter(Boolean);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: s.title[lang],
    description: s.card[lang],
    inLanguage: lang,
    author: { "@type": "Organization", name: "AutoNovaQ" },
    publisher: { "@type": "Organization", name: "AutoNovaQ", logo: { "@type": "ImageObject", url: `${site.url}/icon.png` } },
    mainEntityOfPage: site.url + L(lang, `/blog/${s.slug}/`),
    image: `${site.url}/og.png`,
  };

  return (
    <>
      <article>
        <header className="pb-12 pt-32 md:pb-16 md:pt-40">
          <Container>
            <Link href={L(lang, "/blog/")} className="type-in inline-flex items-center gap-2 text-[14px] text-fg-2 transition-colors duration-300 hover:text-fg">
              <ArrowLeft size={14} weight="bold" /> {t("All stories", "সব লেখা")}
            </Link>
            <div className="mt-8 max-w-[820px]">
              <Label className="type-in">
                <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {groups[s.group][lang]}
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} /> {t(`${s.minutes} min read`, `${s.minutes} মিনিটে পড়ুন`)}
                </span>
              </Label>
              <h1 className="heading-1 type-in mt-6 text-sheen [animation-delay:80ms]">{s.title[lang]}</h1>
              <p className="body-1 type-in mt-6 max-w-[720px] text-fg-2 [animation-delay:160ms]">{s.lead[lang]}</p>
            </div>
          </Container>
        </header>

        <Container>
          <div data-reveal className="rounded-3xl border border-line bg-surface p-4 md:p-8">
            <div className="mx-auto max-w-[760px]">
              <StoryVisual k={s.visual} lang={lang} large />
            </div>
          </div>
        </Container>

        <Section bordered={false}>
          <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
            <div className="max-w-[680px]">
              <h2 data-reveal className="heading-3 text-fg">{s.problem.h[lang]}</h2>
              <p data-reveal className="body-1 mt-4 text-fg-2">{s.problem.p[lang]}</p>

              <h2 data-reveal className="heading-3 mt-16 text-fg">{t("How it works", "কীভাবে কাজ করে")}</h2>
              <ol className="mt-6 flex flex-col gap-4">
                {s.how.map((h, i) => (
                  <li key={h.en} data-reveal style={{ ["--d" as string]: i }} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-signal font-mono text-[12px] text-signal-ink">{i + 1}</span>
                    <p className="body-2 text-fg">{h[lang]}</p>
                  </li>
                ))}
              </ol>

              {s.sections.map((sec) => (
                <div key={sec.h.en} className="mt-16">
                  <h2 data-reveal className="heading-3 text-fg">{sec.h[lang]}</h2>
                  <p data-reveal className="body-1 mt-4 text-fg-2">{sec.p[lang]}</p>
                </div>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div data-reveal className="rounded-3xl border border-line-strong bg-raised p-6">
                <p className="label text-fg-3">{t("What you get", "যা পাচ্ছেন")}</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {s.benefits.map((b) => (
                    <li key={b.en} className="flex gap-3 text-[14px] text-fg">
                      <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {b[lang]}
                    </li>
                  ))}
                </ul>
                <Button href={L(lang, "/contact/")} className="mt-8 w-full" arrow>
                  {t("See it on your store", "আপনার স্টোরে দেখুন")}
                </Button>
                <Button href={L(lang, "/pricing/")} variant="ghost" className="mt-2 w-full">
                  {t("Compare plans", "প্ল্যান তুলনা")}
                </Button>
              </div>
            </aside>
          </div>
        </Section>
      </article>

      {related.length > 0 && (
        <Section>
          <h2 data-reveal className="heading-3 mb-8 text-fg">{t("Keep reading", "আরও পড়ুন")}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Link
                key={r.slug}
                href={L(lang, `/blog/${r.slug}/`)}
                data-reveal
                style={{ ["--d" as string]: i }}
                className="group flex flex-col rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-raised"
              >
                <span className="label text-fg-3">{groups[r.group][lang]}</span>
                <h3 className="title-2 mt-4 text-fg">{r.title[lang]}</h3>
                <p className="body-3 mt-2 text-fg-2">{r.card[lang]}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-medium text-fg-2 transition-colors duration-300 group-hover:text-fg">
                  {t("Read", "পড়ুন")} <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CTA lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
