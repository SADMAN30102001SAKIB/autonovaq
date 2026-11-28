import { ShieldCheck, Clock, Wrench, Handshake, Star } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import { PricingCards, PlanMatrix, CostTable, FeaturesIncluded } from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { Container, Section, SectionHead } from "@/components/ui";
import { faqs, steps, testimonials, type QA } from "@/lib/content";
import { tr, type Lang } from "@/lib/i18n";

const pricingFaqs: QA[] = [
  faqs[2],
  faqs[3],
  {
    q: { en: "How is Custom Development priced?", bn: "কাস্টম ডেভেলপমেন্টের দাম কীভাবে ঠিক হয়?" },
    a: {
      en: "Per feature. You tell us what you need, we break it into features, and each one gets a fixed price and timeline that you approve in writing before any work starts.",
      bn: "ফিচার অনুযায়ী। আপনি কী চান বলুন, আমরা সেটাকে ফিচারে ভাগ করি, প্রতিটির নির্দিষ্ট দাম ও সময় দিই—কাজ শুরুর আগেই আপনি লিখিতভাবে অনুমোদন করেন।",
    },
  },
  {
    q: { en: "Can I move from Starter to Advanced later?", bn: "পরে কি Starter থেকে Advanced-এ যাওয়া যাবে?" },
    a: { en: "Yes. Your store, products, customers and orders carry over. Nothing needs to be rebuilt.", bn: "হ্যাঁ। আপনার স্টোর, প্রোডাক্ট, কাস্টমার ও অর্ডার সব থেকে যায়। কিছুই নতুন করে বানাতে হয় না।" },
  },
  {
    q: { en: "What does the yearly maintenance fee on Advanced cover?", bn: "Advanced-এর বার্ষিক মেইনটেন্যান্স ফিতে কী থাকে?" },
    a: { en: "Platform updates, infrastructure monitoring, security patches and technical support. Hosting and bandwidth stay free.", bn: "প্ল্যাটফর্ম আপডেট, ইনফ্রাস্ট্রাকচার মনিটরিং, সিকিউরিটি প্যাচ আর টেকনিক্যাল সাপোর্ট। হোস্টিং ও ব্যান্ডউইথ ফ্রি-ই থাকে।" },
  },
  faqs[8],
];

export default function Pricing({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const guarantees = [
    { icon: Clock, t: t("Seven day free trial", "৭ দিনের ফ্রি ট্রায়াল"), d: t("We set up a real store for you to test before you pay anything.", "টাকা দেওয়ার আগে পরীক্ষার জন্য আমরা একটি আসল স্টোর সেটআপ করে দিই।") },
    { icon: ShieldCheck, t: t("No hidden fees", "কোনো লুকানো ফি নেই"), d: t("No VPS bill, no bandwidth bill, no per user fees.", "VPS বিল নেই, ব্যান্ডউইথ বিল নেই, প্রতি ইউজারে চার্জ নেই।") },
    { icon: Wrench, t: t("Bugs fixed free", "বাগ ফিক্স ফ্রি"), d: t("If something breaks, we fix it. Errors are on us, not you.", "কিছু ভাঙলে আমরাই ঠিক করি। এরর আমাদের দায়, আপনার নয়।") },
    { icon: Handshake, t: t("Your data, your ownership", "আপনার ডাটা, আপনার মালিকানা"), d: t("Export everything at any time. Nothing is locked in.", "যেকোনো সময় সব এক্সপোর্ট করুন। কিছুই আটকে থাকে না।") },
  ];

  return (
    <>
      <PageHero
        label={t("Pricing", "মূল্য")}
        title={t("Pay monthly, pay once, or pay per feature", "মাসিক, এককালীন, অথবা ফিচার অনুযায়ী")}
        sub={t(
          "Every plan runs on the same edge infrastructure with no hosting or bandwidth bills. Pick the way of paying that fits where your business is today.",
          "প্রতিটি প্ল্যান একই এজ ইনফ্রাস্ট্রাকচারে চলে, কোনো হোস্টিং বা ব্যান্ডউইথ বিল নেই। আপনার ব্যবসা এখন যে পর্যায়ে, সেই অনুযায়ী পেমেন্টের ধরন বেছে নিন।",
        )}
      />

      <section className="pb-16 md:pb-24">
        <Container>
          <PricingCards lang={lang} />
          <FeaturesIncluded lang={lang} />
          <div data-reveal className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {guarantees.map((g, i) => {
              const I = g.icon;
              return (
                <div key={g.t} className="flex gap-4 bg-ink p-6">
                  <I size={22} className="mt-0.5 shrink-0 text-signal" />
                  <div>
                    <h3 className="text-[16px] font-semibold text-fg">{g.t}</h3>
                    <p className="body-3 mt-1 text-fg-2">{g.d}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <Section>
        <SectionHead label={t("Compare", "তুলনা")} title={t("What each plan includes", "কোন প্ল্যানে কী আছে")} />
        <PlanMatrix lang={lang} />
      </Section>

      <Section>
        <SectionHead
          label={t("First year cost", "প্রথম বছরের খরচ")}
          title={t("What running a store really costs", "স্টোর চালাতে আসলে কত খরচ")}
          sub={t(
            "Typical first year costs for a Bangladeshi online brand, including setup and the monthly bills that come after it.",
            "একটি বাংলাদেশি অনলাইন ব্র্যান্ডের প্রথম বছরের সাধারণ খরচ—সেটআপ আর এর পরের মাসিক বিলসহ।",
          )}
        />
        <CostTable lang={lang} />
      </Section>

      <Section>
        <SectionHead
          label={t("How it works", "কীভাবে কাজ করে")}
          title={t("Live in about a week", "এক সপ্তাহের মধ্যেই লাইভ")}
          sub={t("You talk about your business. We handle the build, the setup and the training.", "আপনি শুধু ব্যবসার কথা বলুন। তৈরি, সেটআপ আর ট্রেনিং—সব আমরা করি।")}
        />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} data-reveal style={{ ["--d" as string]: i }} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
              <span className="font-mono text-[12px] text-signal">{s.n}</span>
              <h3 className="title-2 mt-6 text-fg">{s.title[lang]}</h3>
              <p className="body-3 mt-2 text-fg-2">{s.desc[lang]}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead label={t("Customers", "ক্লায়েন্ট")} title={t("Sellers who stopped doing it by hand", "যারা হাতে কাজ করা ছেড়ে দিয়েছেন")} />
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((x, i) => (
            <figure key={x.name.en} data-reveal style={{ ["--d" as string]: i % 2 }} className="flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8">
              <div className="flex gap-1 text-signal" aria-label={t("Rated 5 out of 5", "৫-এ ৫ রেটিং")}>
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={14} weight="fill" />
                ))}
              </div>
              <blockquote className="mt-6 text-[18px] leading-relaxed text-fg">“{x.quote[lang]}”</blockquote>
              <figcaption className="mt-auto pt-8">
                <span className="block text-[14px] font-medium text-fg">{x.name[lang]}</span>
                <span className="block text-[12px] text-fg-3">{x.business[lang]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <h2 className="heading-2">{t("Pricing questions", "মূল্য নিয়ে প্রশ্ন")}</h2>
            <p className="body-1 mt-4 text-fg-2">{t("Straight answers about what you pay and when.", "কী দেবেন, কখন দেবেন—সোজাসাপ্টা উত্তর।")}</p>
          </div>
          <FAQ items={pricingFaqs} lang={lang} />
        </div>
      </Section>

      <CTA
        lang={lang}
        title={t("Start free for seven days", "৭ দিন ফ্রিতে শুরু করুন")}
        sub={t("Tell us which plan you are leaning towards. We will set up a trial store and walk you through it.", "কোন প্ল্যান পছন্দ জানান। আমরা ট্রায়াল স্টোর সেটআপ করে সব দেখিয়ে দেব।")}
      />
    </>
  );
}
