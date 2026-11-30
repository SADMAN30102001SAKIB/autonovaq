import { Robot, ImageSquare, Scan, Sparkle, Calculator, ChatsCircle, Check, ArrowUp, BookOpen, Handshake, Translate } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import ChatDemo from "@/components/ChatDemo";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { Button, Section, SectionHead, Label } from "@/components/ui";
import { ImageSearchViz } from "@/components/visuals";
import { L, tr, type Lang } from "@/lib/i18n";
import type { QA } from "@/lib/content";

const aiFaqs: QA[] = [
  { q: { en: "Does the AI reply in Bangla?", bn: "AI কি বাংলায় রিপ্লাই দেয়?" }, a: { en: "Yes. It understands Bangla, English and the Banglish mix customers actually type, and replies in the same style.", bn: "হ্যাঁ। বাংলা, ইংরেজি আর কাস্টমাররা যে বাংলিশ মিশিয়ে লেখে—সবই বোঝে, একই ধাঁচে উত্তর দেয়।" } },
  { q: { en: "What if the AI does not know an answer?", bn: "AI উত্তর না জানলে কী হয়?" }, a: { en: "It hands the chat to your team with the full context, so a person can pick up without asking the customer to repeat anything.", bn: "পুরো কথোপকথনসহ চ্যাট আপনার টিমের কাছে দিয়ে দেয়, তাই কাস্টমারকে কিছু আবার বলতে হয় না।" } },
  { q: { en: "Where does the AI get its information?", bn: "AI তথ্য পায় কোথা থেকে?" }, a: { en: "From your live catalog, stock, prices, delivery rules and the policies you give it. When stock or prices change, its answers change too.", bn: "আপনার লাইভ ক্যাটালগ, স্টক, দাম, ডেলিভারি নিয়ম আর আপনার দেওয়া পলিসি থেকে। স্টক বা দাম বদলালে উত্তরও বদলে যায়।" } },
  { q: { en: "Can it really replace an accountant?", bn: "এটা কি সত্যিই অ্যাকাউন্ট্যান্টের জায়গা নিতে পারে?" }, a: { en: "For day to day bookkeeping, cost, profit and supply tracking, yes. It applies accounting rules automatically and keeps every number audit ready.", bn: "প্রতিদিনের হিসাব, খরচ, লাভ আর সাপ্লাই ট্র্যাকিংয়ের জন্য হ্যাঁ। অ্যাকাউন্টিংয়ের নিয়ম অটো প্রয়োগ করে, প্রতিটি সংখ্যা অডিট-রেডি রাখে।" } },
];

export default function AI({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const caps = [
    { icon: Robot, t: t("AI agent chat", "AI এজেন্ট চ্যাট"), d: t("Answers product, price, size and delivery questions on Messenger and your website around the clock, then places the order.", "Messenger ও ওয়েবসাইটে ২৪ ঘণ্টা প্রোডাক্ট, দাম, সাইজ আর ডেলিভারির প্রশ্নের উত্তর দেয়, তারপর অর্ডারও করে দেয়।") },
    { icon: ImageSquare, t: t("Reads photos", "ছবি পড়ে"), d: t("Customers send a screenshot from Facebook or a photo from a shop. The agent understands it before replying.", "কাস্টমার Facebook-এর স্ক্রিনশট বা দোকানের ছবি পাঠায়। এজেন্ট ছবিটা বুঝে তারপর রিপ্লাই দেয়।") },
    { icon: Scan, t: t("Search by picture", "ছবি দিয়ে সার্চ"), d: t("Shoppers upload an image and the AI finds the matching or closest product in your catalog.", "কেউ ছবি দিয়ে সার্চ করলে AI ক্যাটালগ থেকে মিলে যাওয়া বা সবচেয়ে কাছের প্রোডাক্ট খুঁজে বের করে।") },
    { icon: Sparkle, t: t("Admin panel AI", "অ্যাডমিন প্যানেল AI"), d: t("Ask about your own business in plain words and get answers built from live orders, stock and ad data.", "সহজ ভাষায় নিজের ব্যবসা নিয়ে প্রশ্ন করুন, লাইভ অর্ডার, স্টক আর অ্যাড ডাটা থেকে উত্তর পান।") },
    { icon: Calculator, t: t("AI accountant", "AI অ্যাকাউন্ট্যান্ট"), d: t("Tracks cost, profit, supply, dues and VAT with an accountant's knowledge, so you do not need to hire one.", "একজন অ্যাকাউন্ট্যান্টের জ্ঞান নিয়ে খরচ, লাভ, সাপ্লাই, বকেয়া আর VAT ট্র্যাক করে—আলাদা লোক রাখতে হয় না।") },
    { icon: ChatsCircle, t: t("Auto review management", "অটো রিভিউ ম্যানেজমেন্ট"), d: t("Requests reviews after delivery, filters spam and abuse, and publishes the genuine ones automatically.", "ডেলিভারির পর রিভিউ চায়, স্প্যাম ও বাজে মন্তব্য ফিল্টার করে, আসল রিভিউ অটো পাবলিশ করে।") },
  ];

  return (
    <>
      <PageHero
        label={t("AI suite", "AI স্যুট")}
        title={t("AI that answers, sees and keeps the books", "যে AI উত্তর দেয়, দেখে, আর হিসাব রাখে")}
        sub={t(
          "An agent that replies to every customer and understands the photos they send, an assistant that knows your numbers, and an accountant that never sleeps.",
          "এমন এজেন্ট যে প্রতিটি কাস্টমারকে রিপ্লাই দেয় আর তাদের পাঠানো ছবি বোঝে, এমন অ্যাসিস্ট্যান্ট যে আপনার হিসাব জানে, আর এমন অ্যাকাউন্ট্যান্ট যে কখনো ঘুমায় না।",
        )}
        aside={<ChatDemo lang={lang} />}
      >
        <Button href={L(lang, "/contact/")} arrow>
          {t("Try it on your store", "আপনার স্টোরে চালিয়ে দেখুন")}
        </Button>
        <Button href={L(lang, "/features/#ai")} variant="secondary">
          {t("AI features", "AI ফিচার")}
        </Button>
      </PageHero>

      <Section>
        <SectionHead label={t("Capabilities", "সক্ষমতা")} title={t("Six AI workers, one subscription", "ছয়জন AI কর্মী, এক সাবস্ক্রিপশনে")} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {caps.map((c, i) => {
            const I = c.icon;
            return (
              <article key={c.t} data-reveal style={{ ["--d" as string]: i % 3 }} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-elevated text-fg">
                  <I size={24} />
                </span>
                <h3 className="title-1 mt-6 text-fg">{c.t}</h3>
                <p className="body-3 mt-2 text-fg-2">{c.d}</p>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Vision */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("Vision", "ভিশন AI")}
            </Label>
            <h2 className="heading-2">{t("A photo is now a search query", "এখন ছবিই সার্চ")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "Half of your customers do not know the product name. They send a screenshot of a post, or a photo of something a friend wore. AutoNovaQ reads the image, matches it against your catalog and replies with the product, sizes in stock and an order button.",
                "অর্ধেক কাস্টমার প্রোডাক্টের নাম জানে না। তারা পোস্টের স্ক্রিনশট বা বন্ধুর পরা কিছুর ছবি পাঠায়। AutoNovaQ ছবিটি পড়ে, ক্যাটালগের সাথে মিলিয়ে প্রোডাক্ট, স্টকে থাকা সাইজ আর অর্ডার বাটনসহ রিপ্লাই দেয়।",
              )}
            </p>
            <ul className="mt-8 flex flex-col gap-3">
              {[
                t("Works in Messenger and on your site search", "Messenger ও সাইট সার্চ দুই জায়গাতেই কাজ করে"),
                t("Matches colour, pattern and shape", "রং, প্যাটার্ন ও আকৃতি মিলিয়ে দেখে"),
                t("Suggests close alternatives when out of stock", "স্টক না থাকলে কাছাকাছি বিকল্প সাজেস্ট করে"),
              ].map((x) => (
                <li key={x} className="flex gap-3 text-[16px] text-fg-2">
                  <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ ["--d" as string]: 1 }} className="rounded-3xl border border-line bg-surface p-4 md:p-6">
            <ImageSearchViz lang={lang} />
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                [t("Olive", "অলিভ"), "97%"],
                [t("Sage", "সেজ"), "88%"],
                [t("Moss", "মস"), "81%"],
              ].map(([n, p]) => (
                <div key={n} className="rounded-xl border border-line-soft bg-ink p-3">
                  <div className="flex aspect-square items-center justify-center rounded-lg bg-surface text-fg-3">
                    <ImageSquare size={20} />
                  </div>
                  <p className="mt-2 text-[12px] text-fg">
                    {n} {t("Linen", "লিনেন")}
                  </p>
                  <p className="font-mono text-[11px] text-fg-3">
                    {p} {t("match", "মিল")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Admin AI */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="lg:order-2">
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("Admin AI", "অ্যাডমিন AI")}
            </Label>
            <h2 className="heading-2">{t("Ask your dashboard like you would ask a manager", "ম্যানেজারকে যেভাবে জিজ্ঞেস করেন, ড্যাশবোর্ডকেও সেভাবে")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "No more digging through reports. Type a question and get an answer built from your live orders, returns, stock, ad spend and costs, with the numbers to back it up.",
                "রিপোর্ট ঘাঁটাঘাঁটির দিন শেষ। প্রশ্ন লিখুন, আর লাইভ অর্ডার, রিটার্ন, স্টক, অ্যাড খরচ ও কস্ট থেকে তৈরি উত্তর পান—সংখ্যাসহ।",
              )}
            </p>
          </div>
          <div data-reveal style={{ ["--d" as string]: 1 }} className="rounded-3xl border border-line bg-surface p-4 md:p-6 lg:order-1">
            <div className="rounded-xl border border-line-soft bg-ink p-4">
              <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3">
                <Sparkle size={16} weight="fill" className="shrink-0 text-signal" />
                <span className="text-[14px] text-fg">{t("Why did profit drop on Tuesday?", "মঙ্গলবার লাভ কমলো কেন?")}</span>
                <span className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-full bg-fg text-ink">
                  <ArrowUp size={14} weight="bold" />
                </span>
              </div>
              <div className="mt-4 space-y-3 text-[14px] text-fg-2">
                <p className="text-fg">
                  {t("Net profit fell 18.4% versus Monday, from ৳41,260 to ৳33,670. Three causes:", "সোমবারের তুলনায় নিট লাভ ১৮.৪% কমেছে, ৳৪১,২৬০ থেকে ৳৩৩,৬৭০। তিনটি কারণ:")}
                </p>
                <ol className="space-y-2">
                  {[
                    [t("Returns", "রিটার্ন"), t("11 parcels returned from Sylhet, ৳6,140 lost in delivery fees", "সিলেট থেকে ১১টি পার্সেল রিটার্ন, ডেলিভারি চার্জে ৳৬,১৪০ ক্ষতি")],
                    [t("Ads", "অ্যাড"), t("“Eid Kurti” CPC rose 37% after 4 PM", "বিকেল ৪টার পর “ঈদ কুর্তি”-র CPC ৩৭% বেড়েছে")],
                    [t("Mix", "বিক্রির ধরন"), t("Fewer sales of your high margin linen line", "বেশি মার্জিনের লিনেন লাইনের বিক্রি কম")],
                  ].map(([k, v], i) => (
                    <li key={k} className="flex gap-3 rounded-lg bg-surface p-3">
                      <span className="font-mono text-[12px] text-signal">0{i + 1}</span>
                      <span>
                        <span className="text-fg">{k}.</span> {v}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="font-mono text-[11px] text-fg-3">{t("Based on 312 orders, 4 campaigns and live cost data", "৩১২টি অর্ডার, ৪টি ক্যাম্পেইন ও লাইভ কস্ট ডাটার ভিত্তিতে")}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* AI accountant */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("AI accounting", "AI অ্যাকাউন্টিং")}
            </Label>
            <h2 className="heading-2">{t("The accountant is built in", "অ্যাকাউন্ট্যান্ট এখন বিল্ট-ইন")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "An integrated accounting module with an accountant's knowledge. It books every sale, purchase, return, delivery fee and ad cost automatically, and shows true profit per product, per brand and per day.",
                "একজন অ্যাকাউন্ট্যান্টের জ্ঞানসম্পন্ন ইন্টিগ্রেটেড অ্যাকাউন্টিং মডিউল। প্রতিটি বিক্রি, কেনা, রিটার্ন, ডেলিভারি চার্জ ও অ্যাড খরচ অটো হিসাবে তোলে, আর প্রতি প্রোডাক্ট, প্রতি ব্র্যান্ড, প্রতিদিনের আসল লাভ দেখায়।",
              )}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                t("Cost and true profit", "খরচ ও আসল লাভ"),
                t("Supply and purchases", "সাপ্লাই ও ক্রয়"),
                t("Receivables and payables", "পাওনা ও দেনা"),
                t("VAT and Mushak ready", "VAT ও মূসক-রেডি"),
                t("Profit and loss, balance sheet", "লাভ-ক্ষতি, ব্যালান্স শিট"),
                t("Every entry audit ready", "প্রতিটি এন্ট্রি অডিট-রেডি"),
              ].map((x) => (
                <li key={x} className="flex gap-3 text-[16px] text-fg-2">
                  <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ ["--d" as string]: 1 }} className="rounded-3xl border border-line bg-surface p-4 md:p-6">
            <div className="rounded-xl border border-line-soft bg-ink p-4">
              <div className="flex items-center justify-between">
                <span className="label text-fg-3">{t("Profit and loss · November", "লাভ-ক্ষতি · নভেম্বর")}</span>
                <span className="font-mono text-[11px] text-ok">{t("auto booked", "অটো হিসাব")}</span>
              </div>
              <dl className="mt-4 divide-y divide-line-soft font-mono text-[13px]">
                {[
                  [t("Revenue", "আয়"), "৳8,42,310"],
                  [t("Cost of goods", "পণ্যের খরচ"), "−৳4,61,880"],
                  [t("Delivery and returns", "ডেলিভারি ও রিটার্ন"), "−৳58,420"],
                  [t("Facebook ads", "Facebook অ্যাড"), "−৳96,150"],
                  [t("Salaries", "বেতন"), "−৳72,000"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2.5">
                    <dt className="text-fg-2">{k}</dt>
                    <dd className="text-fg">{v}</dd>
                  </div>
                ))}
                <div className="flex justify-between py-3 text-[14px]">
                  <dt className="text-fg">{t("Net profit", "নিট লাভ")}</dt>
                  <dd className="text-signal">৳1,53,860</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead label={t("How it learns", "কীভাবে শেখে")} title={t("Trained on your business, not on guesses", "আন্দাজে নয়, আপনার ব্যবসা থেকে শেখা")} align="center" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: BookOpen, t: t("Learns your catalog", "আপনার ক্যাটালগ শেখে"), d: t("Products, prices, sizes, stock and delivery rules sync automatically and stay current.", "প্রোডাক্ট, দাম, সাইজ, স্টক আর ডেলিভারির নিয়ম অটো সিঙ্ক হয়, সবসময় আপডেটেড।") },
            { icon: Translate, t: t("Speaks like your customers", "কাস্টমারের ভাষায় কথা বলে"), d: t("Bangla, English and Banglish, with the tone you choose for your brand.", "বাংলা, ইংরেজি আর বাংলিশ—আপনার ব্র্যান্ডের পছন্দের টোনে।") },
            { icon: Handshake, t: t("Knows when to hand over", "জানে কখন মানুষের হাতে দিতে হবে"), d: t("Complex or sensitive chats go to your team with full context attached.", "জটিল বা স্পর্শকাতর চ্যাট পুরো প্রেক্ষাপটসহ আপনার টিমের কাছে যায়।") },
          ].map((s, i) => {
            const I = s.icon;
            return (
              <div key={s.t} data-reveal style={{ ["--d" as string]: i }} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
                <I size={24} className="text-fg" />
                <h3 className="title-2 mt-6 text-fg">{s.t}</h3>
                <p className="body-3 mt-2 text-fg-2">{s.d}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <h2 className="heading-2">{t("AI questions", "AI নিয়ে প্রশ্ন")}</h2>
            <p className="body-1 mt-4 text-fg-2">{t("What sellers want to know before they let a bot talk to customers.", "কাস্টমারের সাথে বটকে কথা বলতে দেওয়ার আগে সেলাররা যা জানতে চান।")}</p>
          </div>
          <FAQ items={aiFaqs} lang={lang} />
        </div>
      </Section>

      <CTA
        lang={lang}
        title={t("Let AI answer tonight's messages", "আজ রাতের মেসেজগুলোর উত্তর দিক AI")}
        sub={t("We train the agent on your catalog during setup. Your first seven days are free.", "সেটআপের সময় আপনার ক্যাটালগ দিয়ে এজেন্ট ট্রেইন করে দিই। প্রথম ৭ দিন ফ্রি।")}
      />
    </>
  );
}
