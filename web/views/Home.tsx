import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lightning, Star, X, Check } from "@phosphor-icons/react/dist/ssr";
import { Button, Container, Section, SectionHead, Label, Dot } from "@/components/ui";
import HeroVisual from "@/components/HeroVisual";
import Marquee from "@/components/Marquee";
import TaglineReveal from "@/components/TaglineReveal";
import TimeTravel from "@/components/TimeTravel";
import ChatDemo from "@/components/ChatDemo";
import SpeedChart from "@/components/SpeedChart";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { PricingCards } from "@/components/Pricing";
import { ScaleViz, BandwidthViz, EdgeMap, CacheViz, AdAutopause, ImageSearchViz } from "@/components/visuals";
import { stats, pains, steps, testimonials, faqs } from "@/lib/content";
import { categories, features, featureCount } from "@/lib/features";
import { L, tr, type Lang } from "@/lib/i18n";

function Advantage({ n, title, desc, children, className, d = 0 }: { n: string; title: string; desc: string; children: React.ReactNode; className?: string; d?: number }) {
  return (
    <article
      data-reveal
      style={{ ["--d" as string]: d }}
      className={`flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong md:p-8 ${className ?? ""}`}
    >
      <div>
        <span className="font-mono text-[12px] text-fg-3">{n}</span>
        <h3 className="title-1 mt-3 text-fg">{title}</h3>
        <p className="body-3 mt-2 max-w-[460px] text-fg-2">{desc}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

export default function Home({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
            <div className="max-w-[680px]">
              <Label className="type-in mb-6">
                <Dot /> {t("Commerce and operations OS for Bangladeshi brands", "বাংলাদেশি ব্র্যান্ডের কমার্স ও অপারেশন প্ল্যাটফর্ম")}
              </Label>
              <h1 className="type-in text-sheen text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] [animation-delay:80ms] sm:text-[60px] xl:text-[72px] xl:leading-[1]">
                {t("Your whole business", "আপনার পুরো ব্যবসা")}
                <br />
                {t("on one AI platform", "এক AI প্ল্যাটফর্মে")}
              </h1>
              <p className="body-1 type-in mt-6 max-w-[600px] text-fg-2 [animation-delay:160ms]">
                {t(
                  "Store, inventory, couriers, Facebook ads, accounting, HRM and CRM in one place. An AI agent replies to customers and reads their photos, and Cloudflare's edge keeps every page under a third of a second.",
                  "স্টোর, ইনভেন্টরি, কুরিয়ার, Facebook অ্যাড, অ্যাকাউন্টিং, HRM আর CRM—সব এক জায়গায়। AI এজেন্ট কাস্টমারের মেসেজের উত্তর দেয়, ছবি পড়ে, আর Cloudflare-এর এজে প্রতিটি পেজ লোড হয় সেকেন্ডের তিন ভাগের এক ভাগেরও কম সময়ে।",
                )}
              </p>
              <div className="type-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:240ms]">
                <Button href={L(lang, "/contact/")} arrow>
                  {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
                </Button>
                <Button href={L(lang, "/pricing/")} variant="ghost">
                  {t("See pricing", "মূল্য দেখুন")}
                </Button>
              </div>
              <ul className="type-in mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[14px] text-fg-3 [animation-delay:320ms]">
                <li className="inline-flex items-center gap-2">
                  <Lightning size={16} weight="fill" className="text-signal" /> {t("284 ms live store", "২৮৪ ms লাইভ স্টোর")}
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check size={16} weight="bold" className="text-signal" /> {t("7 day free trial", "৭ দিনের ফ্রি ট্রায়াল")}
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check size={16} weight="bold" className="text-signal" /> {t("No VPS or bandwidth bills", "VPS বা ব্যান্ডউইথ বিল নেই")}
                </li>
              </ul>
            </div>
            <div className="type-in [animation-delay:200ms]">
              <HeroVisual lang={lang} />
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── Proof strip ───────── */}
      <section aria-label={t("Integrations and results", "ইন্টিগ্রেশন ও ফলাফল")} className="border-t border-line-soft py-12 md:py-16">
        <Container>
          <p className="label mb-6 text-center text-fg-3">{t("Works out of the box with", "যেগুলোর সাথে সরাসরি কাজ করে")}</p>
          <Marquee />
          <dl data-reveal className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {stats.map((s, i) => (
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

      {/* ───────── Problem to solution ───────── */}
      <Section>
        <SectionHead
          label={t("Why brands switch", "কেন ব্র্যান্ডগুলো বদলাচ্ছে")}
          title={t("The daily busywork, gone", "প্রতিদিনের ঝামেলা, শেষ")}
          sub={t(
            "Most online sellers lose hours to the same six problems. Each one has a fix built into AutoNovaQ.",
            "বেশিরভাগ অনলাইন সেলার একই ছয়টি সমস্যায় প্রতিদিন ঘণ্টার পর ঘণ্টা হারান। AutoNovaQ-এ প্রতিটির সমাধান বিল্ট-ইন।",
          )}
        />
        <div data-reveal className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {pains.map((p, i) => (
            <div key={p.title.en} className="flex flex-col gap-6 bg-ink p-6 md:p-8">
              <p className="flex gap-3 text-[16px] text-fg-3">
                <X size={18} weight="bold" className="mt-0.5 shrink-0 text-bad" />
                <span className="line-through decoration-line-strong">{p.title[lang]}</span>
              </p>
              <p className="flex gap-3 text-[18px] font-medium leading-snug text-fg">
                <Check size={20} weight="bold" className="mt-0.5 shrink-0 text-signal" />
                {p.fix[lang]}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <TaglineReveal
        label={t("What we believe", "আমাদের বিশ্বাস")}
        text={t(
          "Your store should sell while you sleep, rewind any mistake to the exact second, and stay fast on the day you go viral.",
          "আপনি ঘুমালেও স্টোর বিক্রি করবে, যেকোনো ভুল ঠিক সেই সেকেন্ডে ফিরিয়ে আনা যাবে, আর ভাইরাল হওয়ার দিনেও সাইট থাকবে সমান দ্রুত।",
        )}
      />

      {/* ───────── Seven advantages ───────── */}
      <Section id="advantages">
        <SectionHead
          label={t("Only on AutoNovaQ", "শুধু AutoNovaQ-এ")}
          title={t("Seven things your current platform cannot do", "সাতটি জিনিস যা আপনার বর্তমান প্ল্যাটফর্ম পারে না")}
          sub={t(
            "These come from how AutoNovaQ is built, on serverless edge infrastructure with AI in the loop. They are not plugins you add later.",
            "এগুলো আসে AutoNovaQ-এর গঠন থেকে—সার্ভারলেস এজ ইনফ্রাস্ট্রাকচার আর AI। পরে যোগ করার কোনো প্লাগইন নয়।",
          )}
          action={
            <Button href={L(lang, "/platform/")} variant="secondary" arrow>
              {t("How the edge works", "এজ কীভাবে কাজ করে")}
            </Button>
          }
        />
        <div className="grid gap-4 lg:grid-cols-6">
          <Advantage
            className="lg:col-span-3 lg:row-span-2"
            n="01"
            title={t("Database time travel", "ডাটাবেস টাইম ট্রাভেল")}
            desc={t(
              "Restore your data to any day, hour, minute or second. Deleted an order or product by mistake? Rewind to one second before. This is point in time recovery, far beyond a nightly backup.",
              "অতীতের যেকোনো দিন, ঘণ্টা, মিনিট বা সেকেন্ডে ডাটা রিস্টোর করুন। ভুল করে অর্ডার বা প্রোডাক্ট ডিলিট? এক সেকেন্ড আগে ফিরে যান। একে বলে Point-in-Time Recovery (PITR)—সাধারণ ব্যাকআপের চেয়ে অনেক শক্তিশালী।",
            )}
          >
            <TimeTravel lang={lang} />
          </Advantage>
          <Advantage
            className="lg:col-span-3"
            n="02"
            d={1}
            title={t("Scales itself, cannot be hacked like a VPS", "নিজেই স্কেল করে, VPS-এর মতো হ্যাক হয় না")}
            desc={t(
              "No single server to overload or infect. Your site runs on many edge CPUs, scaling up and back down in milliseconds.",
              "ওভারলোড বা ম্যালওয়্যারে আক্রান্ত হওয়ার মতো একক কোনো সার্ভার নেই। সাইট চলে অনেক এজ CPU-তে, মিলিসেকেন্ডে স্কেল আপ-ডাউন হয়।",
            )}
          >
            <ScaleViz lang={lang} />
          </Advantage>
          <Advantage
            className="lg:col-span-3"
            n="03"
            d={2}
            title={t("Bandwidth bill: zero", "ব্যান্ডউইথ বিল: শূন্য")}
            desc={t(
              "“Unlimited” VPS bandwidth gets throttled or billed. Edge delivery means a viral month costs you nothing extra.",
              "VPS-এর “আনলিমিটেড” ব্যান্ডউইথ আসলে লিমিটেড—স্পিড কমে বা বাড়তি বিল আসে। এজ ডেলিভারিতে ভাইরাল মাসেও এক টাকাও বাড়তি লাগে না।",
            )}
          >
            <BandwidthViz lang={lang} />
          </Advantage>
          <Advantage
            className="lg:col-span-3"
            n="04"
            title={t("Served from the city next door", "পাশের শহর থেকেই লোড")}
            desc={t(
              "Visitors near Dhaka load from Dhaka, visitors near Chattogram from Chattogram. The shortest possible trip.",
              "ঢাকার আশেপাশের ভিজিটর ঢাকা ডেটা সেন্টার থেকে, চট্টগ্রামের আশেপাশের ভিজিটর চট্টগ্রাম থেকে সাইট পায়। সবচেয়ে কম দূরত্ব।",
            )}
          >
            <EdgeMap lang={lang} />
          </Advantage>
          <Advantage
            className="lg:col-span-3"
            n="05"
            d={1}
            title={t("Every click feels instant", "প্রতিটি ক্লিক মুহূর্তেই")}
            desc={t(
              "Edge caching makes moving between products and pages faster than any store we have tested, not just the first load.",
              "CDN ক্যাশিংয়ের কারণে শুধু প্রথম লোড নয়—এক প্রোডাক্ট থেকে আরেক প্রোডাক্টে, এক পেজ থেকে আরেক পেজে যাওয়াও অন্য যেকোনো সাইটের চেয়ে দ্রুত।",
            )}
          >
            <CacheViz lang={lang} />
          </Advantage>
          <Advantage
            className="lg:col-span-3"
            n="06"
            title={t("Ads stop when stock stops", "স্টক শেষ, অ্যাডও বন্ধ")}
            desc={t(
              "Product sold out at 3 AM while you sleep? Its Facebook ads pause instantly, so you never burn dollars on what you cannot ship.",
              "রাত ৩টায় আপনি ঘুমিয়ে, এদিকে প্রোডাক্ট স্টক আউট? তার Facebook অ্যাড সাথে সাথে বন্ধ হয়—যা পাঠাতে পারবেন না, তার জন্য ডলার পুড়বে না।",
            )}
          >
            <AdAutopause lang={lang} />
          </Advantage>
          <Advantage
            className="lg:col-span-3"
            n="07"
            d={1}
            title={t("AI that sees", "যে AI দেখতে পায়")}
            desc={t(
              "The AI reads photos customers send and finds the product from a picture, then replies with price, sizes and an order link.",
              "কাস্টমারের পাঠানো ছবি AI পড়ে, ছবি দেখে প্রোডাক্ট খুঁজে বের করে, তারপর দাম, সাইজ আর অর্ডার লিংকসহ রিপ্লাই দেয়।",
            )}
          >
            <ImageSearchViz lang={lang} />
          </Advantage>
        </div>
      </Section>

      {/* ───────── AI ───────── */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("AI suite", "AI স্যুট")}
            </Label>
            <h2 className="heading-2">{t("Replies in seconds, in Bangla or English, at 3 AM", "রাত ৩টাতেও সেকেন্ডে রিপ্লাই, বাংলা বা ইংরেজিতে")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "The agent answers Messenger and website chats, reads screenshots and product photos, finds what the customer wants and places the order. Inside the admin panel, a second AI answers questions about your own numbers.",
                "এজেন্ট Messenger ও ওয়েবসাইটের চ্যাটের উত্তর দেয়, স্ক্রিনশট ও প্রোডাক্টের ছবি পড়ে, কাস্টমার কী চায় খুঁজে অর্ডার করে দেয়। অ্যাডমিন প্যানেলে আরেকটি AI আপনার ব্যবসার হিসাব নিয়ে প্রশ্নের উত্তর দেয়।",
              )}
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {[
                t("Understands photos and screenshots customers send", "কাস্টমারের পাঠানো ছবি ও স্ক্রিনশট বোঝে"),
                t("Search by picture across your full catalog", "পুরো ক্যাটালগে ছবি দিয়ে সার্চ"),
                t("Admin AI: ask “What sold best this week?”", "অ্যাডমিন AI: জিজ্ঞেস করুন “এই সপ্তাহে কী বেশি বিক্রি হলো?”"),
                t("AI accounting with cost, profit and supply knowledge", "খরচ, লাভ ও সাপ্লাইয়ের জ্ঞানসহ AI অ্যাকাউন্টিং"),
                t("Collects and manages reviews automatically", "রিভিউ সংগ্রহ ও ম্যানেজ করে অটোমেটিক"),
              ].map((x) => (
                <li key={x} className="flex gap-3 text-[16px] text-fg-2">
                  <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href={L(lang, "/ai/")} variant="secondary" arrow>
                {t("Explore the AI suite", "AI স্যুট দেখুন")}
              </Button>
            </div>
          </div>
          <div data-reveal style={{ ["--d" as string]: 1 }}>
            <ChatDemo lang={lang} />
          </div>
        </div>
      </Section>

      {/* ───────── Everything included ───────── */}
      <Section>
        <SectionHead
          label={t(`${featureCount} capabilities`, `${featureCount}টি সুবিধা`)}
          title={t("Everything you need, already connected", "যা দরকার সব, আগে থেকেই যুক্ত")}
          sub={t("One login, one database. Stock, orders, ads, money and people finally talk to each other.", "এক লগইন, এক ডাটাবেস। স্টক, অর্ডার, অ্যাড, টাকা আর মানুষ—সব একে অপরের সাথে যুক্ত।")}
          action={
            <Button href={L(lang, "/features/")} variant="secondary" arrow>
              {t("See every feature", "সব ফিচার দেখুন")}
            </Button>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const items = features.filter((f) => f.category === c.id);
            const Icon = items[0].icon;
            return (
              <Link
                key={c.id}
                href={L(lang, `/features/#${c.id}`)}
                data-reveal
                style={{ ["--d" as string]: i % 4 }}
                className={`group flex flex-col rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-raised ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-elevated text-fg">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-[12px] text-fg-3">{String(items.length).padStart(2, "0")}</span>
                </div>
                <h3 className="title-2 mt-6 text-fg">{c.label[lang]}</h3>
                <p className="body-3 mt-2 text-fg-2">{c.blurb[lang]}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {items.slice(0, i === 0 ? 6 : 3).map((f) => (
                    <li key={f.id} className="rounded-full border border-line-soft px-3 py-1 text-[12px] text-fg-3">
                      {f.title[lang]}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-medium text-fg-2 transition-colors duration-300 group-hover:text-fg">
                  {t("View all", "সব দেখুন")} <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* ───────── Speed ───────── */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("Speed you can verify", "যাচাইযোগ্য স্পিড")}
            </Label>
            <h2 className="heading-2">{t("Ten times faster than the stores your customers compare you with", "কাস্টমার যেসব স্টোরের সাথে তুলনা করে, তাদের চেয়ে দশ গুণ দ্রুত")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "Our client store Jargon loads in 284 milliseconds and moves between pages with no visible wait. Run any of our sites through a public speed test and see for yourself.",
                "আমাদের ক্লায়েন্ট স্টোর Jargon লোড হয় মাত্র ২৮৪ মিলিসেকেন্ডে, পেজ বদলাতে কোনো অপেক্ষা নেই। যেকোনো পাবলিক স্পিড টেস্টে আমাদের সাইট চালিয়ে নিজেই দেখুন।",
              )}
            </p>
            <div className="mt-10">
              <Button href={L(lang, "/guides/")} variant="secondary" arrow>
                {t("Watch the speed test", "স্পিড টেস্ট দেখুন")}
              </Button>
            </div>
          </div>
          <SpeedChart lang={lang} />
        </div>
      </Section>

      {/* ───────── How it works ───────── */}
      <Section>
        <SectionHead
          label={t("How it works", "কীভাবে কাজ করে")}
          title={t("Live in about a week", "এক সপ্তাহের মধ্যেই লাইভ")}
          sub={t("You talk about your business. We handle the build, the setup and the training.", "আপনি শুধু ব্যবসার কথা বলুন। তৈরি, সেটআপ আর ট্রেনিং—সব আমরা করি।")}
        />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} data-reveal style={{ ["--d" as string]: i }} className="relative rounded-3xl border border-line bg-surface p-6 md:p-8">
              <span className="font-mono text-[12px] text-signal">{s.n}</span>
              <h3 className="title-2 mt-6 text-fg">{s.title[lang]}</h3>
              <p className="body-3 mt-2 text-fg-2">{s.desc[lang]}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ───────── Testimonials ───────── */}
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
              <blockquote className="mt-6 text-[18px] leading-relaxed text-fg md:text-[20px]">“{x.quote[lang]}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-8">
                <span className="flex size-10 items-center justify-center rounded-full bg-elevated text-[14px] font-semibold text-fg">
                  {x.name.en
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-[14px] font-medium text-fg">{x.name[lang]}</span>
                  <span className="block text-[12px] text-fg-3">{x.business[lang]}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ───────── Pricing ───────── */}
      <Section>
        <SectionHead
          label={t("Pricing", "মূল্য")}
          title={t("Monthly, one time, or built to order", "মাসিক, এককালীন, অথবা অর্ডার অনুযায়ী তৈরি")}
          sub={t(
            "Start small with Starter, own everything with Advanced, or have us build exactly the features you need.",
            "Starter দিয়ে ছোট করে শুরু করুন, Advanced-এ সবকিছুর মালিক হোন, অথবা ঠিক যে ফিচার লাগবে তা আমাদের দিয়ে বানিয়ে নিন।",
          )}
          action={
            <Link href={L(lang, "/pricing/")} className="inline-flex items-center gap-1 text-[14px] font-medium text-fg-2 transition-colors duration-300 hover:text-fg">
              {t("Compare plans in detail", "প্ল্যানের বিস্তারিত তুলনা")} <ArrowUpRight size={14} weight="bold" />
            </Link>
          }
        />
        <PricingCards lang={lang} />
      </Section>

      {/* ───────── FAQ ───────── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("FAQ", "প্রশ্নোত্তর")}
            </Label>
            <h2 className="heading-2">{t("Questions sellers ask us", "সেলাররা যা জানতে চান")}</h2>
            <p className="body-1 mt-4 text-fg-2">{t("Anything else? Message us on WhatsApp and a real person replies.", "আরও কিছু জানতে চান? WhatsApp-এ মেসেজ দিন, একজন মানুষই উত্তর দেবে।")}</p>
            <div className="mt-8">
              <Button href={L(lang, "/contact/")} variant="secondary" arrow>
                {t("Ask the team", "টিমকে জিজ্ঞেস করুন")}
              </Button>
            </div>
          </div>
          <FAQ items={faqs.slice(0, 8)} lang={lang} />
        </div>
      </Section>

      <CTA lang={lang} />
    </>
  );
}
