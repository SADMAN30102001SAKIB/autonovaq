import { MagnifyingGlass, GitBranch, Cube, Plugs, TestTube, Rocket, Check } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import EstimateBuilder from "@/components/EstimateBuilder";
import TaglineReveal from "@/components/TaglineReveal";
import CTA from "@/components/CTA";
import { Button, Section, SectionHead, Label } from "@/components/ui";
import { L, tr, type Lang } from "@/lib/i18n";

export default function CustomDev({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const process = [
    { icon: MagnifyingGlass, t: t("Understand", "প্রয়োজন বুঝি"), d: t("We map how your team works today, step by step.", "আপনার টিম এখন কীভাবে কাজ করে, ধাপে ধাপে দেখি।") },
    { icon: GitBranch, t: t("Design", "ফ্লো ডিজাইন"), d: t("We design the cleanest flow and show it to you before building.", "সবচেয়ে সহজ ফ্লো ডিজাইন করে বানানোর আগেই দেখাই।") },
    { icon: Cube, t: t("Build", "তৈরি"), d: t("Only what matters, on top of the AutoNovaQ core.", "যা দরকার শুধু তাই, AutoNovaQ কোরের ওপর।") },
    { icon: Plugs, t: t("Integrate", "সংযোগ"), d: t("Connect your APIs, couriers, gateways and existing data.", "আপনার API, কুরিয়ার, গেটওয়ে ও বর্তমান ডাটা যুক্ত করি।") },
    { icon: TestTube, t: t("Test", "পরীক্ষা"), d: t("Errors, edge cases and heavy load are tested before launch.", "লঞ্চের আগে এরর, জটিল কেস আর ভারী লোড পরীক্ষা করি।") },
    { icon: Rocket, t: t("Launch", "লাইভ ও সাপোর্ট"), d: t("We go live together and stay with you afterwards.", "একসাথে লাইভ করি, এরপরও পাশে থাকি।") },
  ];
  const promises = [
    [t("Any design", "যেকোনো ডিজাইন"), t("Your brand, your layout, your flow. Nothing is locked to a template.", "আপনার ব্র্যান্ড, আপনার লেআউট, আপনার ফ্লো। কোনো টেমপ্লেটে আটকে নেই।")],
    [t("Same edge platform", "একই এজ প্ল্যাটফর্ম"), t("Custom features inherit the speed, security and time travel of the core.", "কাস্টম ফিচারও পায় কোরের স্পিড, সিকিউরিটি আর টাইম ট্রাভেল।")],
    [t("Written scope", "লিখিত স্কোপ"), t("Every feature, price and date is documented and approved first.", "প্রতিটি ফিচার, দাম ও তারিখ আগে লিখিত ও অনুমোদিত হয়।")],
    [t("You own it", "মালিকানা আপনার"), t("The work built for you is yours, with full data export.", "আপনার জন্য তৈরি কাজ আপনারই, পুরো ডাটা এক্সপোর্টসহ।")],
  ];

  return (
    <>
      <PageHero
        label={t("Custom development", "কাস্টম ডেভেলপমেন্ট")}
        title={t("Your business rules, built into the software", "আপনার ব্যবসার নিয়ম, সফটওয়্যারে")}
        sub={t(
          "When ready made features are not enough, we build around your approvals, reports, integrations and design. The software learns your business, so your team never bends around the software.",
          "রেডিমেড ফিচার যথেষ্ট না হলে আপনার অ্যাপ্রুভাল, রিপোর্ট, ইন্টিগ্রেশন আর ডিজাইন অনুযায়ী তৈরি করি। সফটওয়্যার আপনার কাজ শিখবে—আপনাকে সফটওয়্যারের নিয়ম শিখতে হবে না।",
        )}
      >
        <Button href="#builder" arrow>
          {t("Plan my build", "আমার প্রজেক্ট প্ল্যান করুন")}
        </Button>
        <Button href={L(lang, "/pricing/")} variant="secondary">
          {t("Compare plans", "প্ল্যান তুলনা")}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("Pricing model", "মূল্য নির্ধারণ")}
            </Label>
            <h2 className="heading-2">{t("Priced per feature, agreed before we write code", "ফিচার অনুযায়ী দাম, কোড লেখার আগেই চূড়ান্ত")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "No vague hourly bills. We split your request into clear features, each with its own fixed price and delivery date. Approve the ones you want, skip the rest, and add more whenever you are ready.",
                "অস্পষ্ট ঘণ্টাভিত্তিক বিল নয়। আপনার চাহিদাকে স্পষ্ট ফিচারে ভাগ করি, প্রতিটির আলাদা নির্দিষ্ট দাম ও ডেলিভারি তারিখ। যেটা চান অনুমোদন করুন, বাকিটা বাদ দিন, যখন খুশি আরও যোগ করুন।",
              )}
            </p>
          </div>
          <ul data-reveal style={{ ["--d" as string]: 1 }} className="flex flex-col gap-px overflow-hidden rounded-3xl border border-line bg-line">
            {promises.map(([a, b]) => (
              <li key={a} className="flex gap-4 bg-ink p-6">
                <Check size={20} weight="bold" className="mt-0.5 shrink-0 text-signal" />
                <div>
                  <h3 className="text-[16px] font-semibold text-fg">{a}</h3>
                  <p className="body-3 mt-1 text-fg-2">{b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="builder" className="scroll-mt-16">
        <SectionHead
          label={t("Build your scope", "স্কোপ তৈরি করুন")}
          title={t("Pick the features you need", "যে ফিচারগুলো লাগবে বেছে নিন")}
          sub={t("Select everything that applies. We reply with a feature by feature quote, usually within one working day.", "যা যা প্রযোজ্য সব সিলেক্ট করুন। সাধারণত এক কার্যদিবসের মধ্যে ফিচার-ভিত্তিক কোটেশন পাঠাই।")}
        />
        <EstimateBuilder lang={lang} />
      </Section>

      <Section>
        <SectionHead label={t("Process", "প্রক্রিয়া")} title={t("Six steps from idea to live", "আইডিয়া থেকে লাইভ, ছয় ধাপে")} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((s, i) => {
            const I = s.icon;
            return (
              <li key={s.t} data-reveal style={{ ["--d" as string]: i % 3 }} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-elevated text-fg">
                    <I size={20} />
                  </span>
                  <span className="font-mono text-[12px] text-fg-3">0{i + 1}</span>
                </div>
                <h3 className="title-2 mt-6 text-fg">{s.t}</h3>
                <p className="body-3 mt-2 text-fg-2">{s.d}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <TaglineReveal
        text={t(
          "If your business can describe it, we can build it, and it will load just as fast as everything else.",
          "আপনার ব্যবসা যা বর্ণনা করতে পারে, আমরা তা বানাতে পারি—আর সেটাও লোড হবে বাকি সবকিছুর মতোই দ্রুত।",
        )}
      />

      <CTA
        lang={lang}
        title={t("Tell us what you want to build", "কী বানাতে চান, আমাদের বলুন")}
        sub={t("Share your idea on WhatsApp or through the contact form. We reply with a clear, feature by feature plan.", "WhatsApp বা কন্টাক্ট ফর্মে আইডিয়া শেয়ার করুন। আমরা স্পষ্ট, ফিচার-ভিত্তিক প্ল্যান পাঠাব।")}
      />
    </>
  );
}
