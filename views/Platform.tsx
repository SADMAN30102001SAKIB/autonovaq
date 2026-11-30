import { Check, X, ShieldCheck, Lock, Fingerprint, Prohibit, ClockCounterClockwise, Cpu, HardDrives, Globe } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import TimeTravel from "@/components/TimeTravel";
import SpeedChart from "@/components/SpeedChart";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { Button, Section, SectionHead, Label } from "@/components/ui";
import { ScaleViz, BandwidthViz, EdgeMap, CacheViz, AdAutopause } from "@/components/visuals";
import { L, tr, type Lang } from "@/lib/i18n";
import type { QA } from "@/lib/content";

const edgeFaqs: QA[] = [
  {
    q: { en: "Is Cloudflare edge hosting really faster than a good VPS?", bn: "Cloudflare এজ হোস্টিং কি সত্যিই ভালো VPS-এর চেয়ে দ্রুত?" },
    a: {
      en: "Yes for real visitors. A VPS lives in one place, usually outside Bangladesh. The edge answers each visitor from the closest city and caches pages there, which is why a live client store loads in 284 ms.",
      bn: "আসল ভিজিটরের জন্য হ্যাঁ। একটি VPS থাকে এক জায়গায়, সাধারণত বাংলাদেশের বাইরে। এজ প্রতিটি ভিজিটরকে সবচেয়ে কাছের শহর থেকে সাইট দেয় এবং সেখানে পেজ ক্যাশ রাখে—এজন্যই লাইভ ক্লায়েন্ট স্টোর ২৮৪ ms-এ লোড হয়।",
    },
  },
  {
    q: { en: "How far back can time travel restore?", bn: "টাইম ট্রাভেল কত পেছন পর্যন্ত রিস্টোর করতে পারে?" },
    a: { en: "To any second inside your retention window. Tell us the moment before a mistake happened and we bring your data back to that exact state.", bn: "রিটেনশন উইন্ডোর ভেতরে যেকোনো সেকেন্ডে। ভুলের ঠিক আগের মুহূর্তটা বলুন, আমরা ডাটা হুবহু সেই অবস্থায় ফিরিয়ে আনব।" },
  },
  {
    q: { en: "What happens during a huge traffic spike?", bn: "হঠাৎ বিশাল ট্রাফিক এলে কী হয়?" },
    a: { en: "The edge scales automatically across more CPUs within milliseconds and scales back when traffic drops. There is no server size to upgrade and no downtime.", bn: "এজ মিলিসেকেন্ডে আরও CPU-তে অটো স্কেল করে, ট্রাফিক কমলে আবার কমে যায়। সার্ভার আপগ্রেডের ঝামেলা নেই, ডাউনটাইমও নেই।" },
  },
  {
    q: { en: "Do I pay for bandwidth or hosting separately?", bn: "ব্যান্ডউইথ বা হোস্টিংয়ের জন্য কি আলাদা টাকা দিতে হয়?" },
    a: { en: "No. There is no VPS bill and no bandwidth bill, whichever plan you choose.", bn: "না। যে প্ল্যানই নিন, কোনো VPS বিল বা ব্যান্ডউইথ বিল নেই।" },
  },
];

export default function Platform({ lang }: { lang: Lang }) {
  const t = tr(lang);

  const deep = [
    {
      n: "01",
      title: t("Database time travel", "ডাটাবেস টাইম ট্রাভেল"),
      lead: t("Rewind your store to any second you choose.", "আপনার স্টোরকে যেকোনো সেকেন্ডে ফিরিয়ে নিন।"),
      body: t(
        "Point in time recovery keeps a continuous history of your database. If an order or product is deleted by mistake, or a bulk edit goes wrong, we restore everything to the exact day, hour, minute and second before it happened. A backup only gives you last night. Time travel gives you every moment.",
        "Point-in-Time Recovery (PITR) আপনার ডাটাবেসের একটানা ইতিহাস রাখে। ভুল করে অর্ডার বা প্রোডাক্ট ডিলিট হলে, বা বাল্ক এডিটে গোলমাল হলে, ঘটনার ঠিক আগের দিন, ঘণ্টা, মিনিট আর সেকেন্ডে সব ফিরিয়ে আনা যায়। ব্যাকআপ দেয় শুধু গত রাতের কপি, টাইম ট্রাভেল দেয় প্রতিটি মুহূর্ত। যখন ইচ্ছা, তখনই।",
      ),
      points: [t("Any second in your retention window", "রিটেনশন উইন্ডোর যেকোনো সেকেন্ড"), t("Restores in minutes, not days", "দিন নয়, মিনিটেই রিস্টোর"), t("No lost orders between backups", "দুই ব্যাকআপের মাঝে কোনো অর্ডার হারায় না")],
      visual: <TimeTravel lang={lang} />,
    },
    {
      n: "02",
      title: t("Scale and security without a VPS", "VPS ছাড়াই স্কেল ও সিকিউরিটি"),
      lead: t("No single machine to overload, infect or forget to patch.", "ওভারলোড, ম্যালওয়্যার বা প্যাচের ঝামেলার মতো একক কোনো মেশিন নেই।"),
      body: t(
        "Traditional hosting puts your whole business on one rented computer. It needs malware scans, regular backups and constant monitoring, and it slows down when traffic spikes. AutoNovaQ runs on Cloudflare's serverless edge across many CPUs. When load rises it scales up, when load falls it scales down, within milliseconds. With no dedicated server to break into, the chance of the website being hacked is close to zero. Keep your own laptop safe and you are covered.",
        "প্রচলিত হোস্টিং আপনার পুরো ব্যবসা রাখে একটি ভাড়া করা কম্পিউটারে—যেখানে ম্যালওয়্যার, নিয়মিত ব্যাকআপ, হ্যাক হওয়ার ঝুঁকি আর সারাক্ষণ মনিটরের ঝামেলা থাকে, ট্রাফিক বাড়লেই স্লো হয়। AutoNovaQ চলে Cloudflare-এর সার্ভারলেস এজে, অনেক CPU-তে। লোড বাড়লে স্কেল আপ, কমলে স্কেল ডাউন—মিলিসেকেন্ডের মধ্যেই। নির্দিষ্ট কোনো VPS/CPU/RAM-এ সীমাবদ্ধ না থাকায় সাইট হ্যাক হওয়ার সম্ভাবনা প্রায় শূন্য। শুধু আপনার নিজের ল্যাপটপ/পিসি নিরাপদ রাখলেই হলো।",
      ),
      points: [t("Scales up and down in milliseconds", "মিলিসেকেন্ডে স্কেল আপ-ডাউন"), t("No server to patch, scan or babysit", "প্যাচ, স্ক্যান বা দেখভালের সার্ভার নেই"), t("DDoS protection at the network edge", "নেটওয়ার্ক এজে DDoS সুরক্ষা")],
      visual: <ScaleViz lang={lang} />,
    },
    {
      n: "03",
      title: t("A bandwidth bill of zero", "ব্যান্ডউইথ খরচ শূন্য"),
      lead: t("“Unlimited” on a VPS works like home wifi: fine until you use it.", "VPS-এর “আনলিমিটেড” বাসার ওয়াইফাইয়ের মতো: বেশি ব্যবহার না করা পর্যন্তই ঠিক।"),
      body: t(
        "Most VPS plans promise unlimited bandwidth, but nothing is truly unlimited. Use more than usual in a busy month and you get charged extra or slowed down, just like an ISP throttling you at the end of the month. We deliver almost everything through Cloudflare's edge, so however many gigabytes your store serves, your cost stays at zero and performance never drops.",
        "বেশিরভাগ VPS আনলিমিটেড ব্যান্ডউইথের কথা বলে, কিন্তু বাস্তবে আনলিমিটেড সম্ভব না। যেমন মাসের শুরুতে বেশি ইন্টারনেট চালালে ISP মাসের শেষে স্পিড কমিয়ে দেয়—সবাই বলে ওয়াইফাই আনলিমিটেড, আসলে লিমিটেড। হাই ট্রাফিকে কোনো মাসে স্বাভাবিকের চেয়ে বেশি ব্যান্ডউইথ খরচ হলে বাড়তি চার্জ আসে বা সাইট স্লো হয়। আমরা প্রায় সবকিছু Cloudflare-এর এজ সার্ভার দিয়ে ডেলিভারি করি, তাই যত GB-ই খরচ হোক, আপনার খরচ “০”, আর পারফরম্যান্সেও কখনো স্লো ভাব আসবে না।",
      ),
      points: [t("No overage charges in a viral month", "ভাইরাল মাসেও বাড়তি চার্জ নেই"), t("No throttling at month end", "মাসের শেষে স্পিড কমে না"), t("The same speed on your biggest sale day", "সবচেয়ে বড় সেলের দিনেও একই স্পিড")],
      visual: <BandwidthViz lang={lang} />,
    },
    {
      n: "04",
      title: t("Served from the nearest city", "সবচেয়ে কাছের শহর থেকে সার্ভ"),
      lead: t("Dhaka visitors load from Dhaka. Chattogram visitors load from Chattogram.", "ঢাকার ভিজিটর পায় ঢাকা থেকে, চট্টগ্রামের ভিজিটর চট্টগ্রাম থেকে।"),
      body: t(
        "Cloudflare runs edge servers inside Bangladesh. Each visitor is answered by the data centre closest to them, so your store reaches every shopper in the shortest possible time, instead of crossing an ocean to a server in Singapore or Europe.",
        "Cloudflare-এর এজ সার্ভার বাংলাদেশের ভেতরেই আছে। প্রতিটি ভিজিটর সবচেয়ে কাছের ডেটা সেন্টার থেকে সাইট পায়, তাই সিঙ্গাপুর বা ইউরোপের সার্ভার ঘুরে আসার বদলে সবচেয়ে কম সময়ে আপনার স্টোর কাস্টমারের কাছে পৌঁছায়।",
      ),
      points: [t("Edge locations in Dhaka and Chattogram", "ঢাকা ও চট্টগ্রামে এজ লোকেশন"), t("Global network for customers abroad", "বিদেশের কাস্টমারের জন্য গ্লোবাল নেটওয়ার্ক"), t("Automatic smart routing", "অটোমেটিক স্মার্ট রাউটিং")],
      visual: <EdgeMap lang={lang} />,
    },
    {
      n: "05",
      title: t("Edge caching for the whole visit", "পুরো ভিজিট জুড়ে এজ ক্যাশিং"),
      lead: t("Fast is not just the first load. It is every click after it.", "দ্রুত মানে শুধু প্রথম লোড নয়, এর পরের প্রতিটি ক্লিকও।"),
      body: t(
        "Pages, images and product data are cached on the edge near each visitor. Moving from one product to another, or from the homepage to checkout, is noticeably faster than on any other store we have tested.",
        "পেজ, ছবি আর প্রোডাক্ট ডাটা প্রতিটি ভিজিটরের কাছাকাছি এজে ক্যাশ থাকে। এক প্রোডাক্ট থেকে আরেক প্রোডাক্টে বা হোমপেজ থেকে চেকআউটে যাওয়া অন্য যেকোনো ওয়েবসাইটের তুলনায় অনেক দ্রুত।",
      ),
      points: [t("Near instant page to page navigation", "প্রায় সাথে সাথে পেজ বদল"), t("Images optimised and cached at the edge", "ছবি অপটিমাইজড ও এজে ক্যাশড"), t("Cache refreshes the moment you edit", "এডিট করলেই ক্যাশ আপডেট")],
      visual: <CacheViz lang={lang} />,
    },
    {
      n: "06",
      title: t("Facebook ads that pause themselves", "Facebook অ্যাড নিজেই বন্ধ হয়"),
      lead: t("It is 3 AM. Your best seller just hit zero stock. Your ads are still running.", "রাত ৩টা। আপনার বেস্ট সেলার এইমাত্র স্টক আউট। অ্যাড কিন্তু চলছেই।"),
      body: t(
        "AutoNovaQ links every product to its Facebook ads. The instant stock runs out, the matching ads pause automatically, and they can resume when you restock. No dollars burned overnight on clicks you cannot turn into orders.",
        "AutoNovaQ প্রতিটি প্রোডাক্টকে তার Facebook অ্যাডের সাথে যুক্ত রাখে। স্টক শেষ হওয়া মাত্রই সংশ্লিষ্ট অ্যাড অটো বন্ধ হয়, রিস্টক করলে আবার চালু করা যায়। আপনি ঘুমিয়ে থাকলেও যে ক্লিক অর্ডারে বদলাবে না, তার পেছনে আর ডলার পুড়বে না। অনেক কাজের ফিচার এটি।",
      ),
      points: [t("Product to ad linking", "প্রোডাক্ট ও অ্যাড লিংকিং"), t("Instant pause when stock hits zero", "স্টক শূন্য হলেই সাথে সাথে পজ"), t("Spend saved shown in your dashboard", "বাঁচানো খরচ ড্যাশবোর্ডে দেখায়")],
      visual: <AdAutopause lang={lang} />,
    },
  ];

  const security = [
    { icon: ShieldCheck, t: t("DDoS and bot protection", "DDoS ও বট সুরক্ষা"), d: t("Malicious traffic is filtered at Cloudflare's network before it reaches your store.", "ক্ষতিকর ট্রাফিক আপনার স্টোরে পৌঁছানোর আগেই Cloudflare নেটওয়ার্কে আটকে যায়।") },
    { icon: HardDrives, t: t("Isolated layers", "আলাদা আলাদা লেয়ার"), d: t("Frontend, backend, database and storage run separately, so one failure never takes the site down.", "ফ্রন্টএন্ড, ব্যাকএন্ড, ডাটাবেস ও স্টোরেজ আলাদা চলে, তাই একটিতে সমস্যা হলেও সাইট বন্ধ হয় না।") },
    { icon: Lock, t: t("Encrypted credentials", "এনক্রিপ্টেড তথ্য"), d: t("Passwords are hashed, sessions are secure and every API is authenticated.", "পাসওয়ার্ড হ্যাশড, সেশন সুরক্ষিত, প্রতিটি API অথেনটিকেটেড।") },
    { icon: Fingerprint, t: t("Role based access", "রোল-বেসড অ্যাক্সেস"), d: t("Staff only see what their role allows, down to individual fields.", "স্টাফ শুধু তার রোল অনুযায়ী যা অনুমতি আছে তাই দেখে, প্রতিটি ফিল্ড পর্যন্ত।") },
    { icon: ClockCounterClockwise, t: t("Activity record", "অ্যাক্টিভিটি রেকর্ড"), d: t("Every change in the admin panel is logged with who, what and when.", "অ্যাডমিন প্যানেলের প্রতিটি পরিবর্তন রেকর্ড থাকে—কে, কী, কখন।") },
    { icon: Prohibit, t: t("Fraud check and IP block", "ফ্রড চেক ও IP ব্লক"), d: t("Risky orders are flagged against courier history, and abusers are blocked by IP.", "কুরিয়ার হিস্ট্রি দেখে ঝুঁকিপূর্ণ অর্ডার ধরা পড়ে, অপব্যবহারকারী IP দিয়ে ব্লক হয়।") },
  ];

  return (
    <>
      <PageHero
        label={t("Edge infrastructure", "এজ ইনফ্রাস্ট্রাকচার")}
        title={t("Built on the edge, not on a server you babysit", "এজে তৈরি, দেখভাল করতে হয় এমন সার্ভারে নয়")}
        sub={t(
          "Cloudflare's serverless network runs your store in many places at once. It scales itself, defends itself, rewinds itself and never sends you a bandwidth bill.",
          "Cloudflare-এর সার্ভারলেস নেটওয়ার্ক আপনার স্টোর একসাথে অনেক জায়গায় চালায়। নিজেই স্কেল করে, নিজেই সুরক্ষা দেয়, নিজেই রিস্টোর করে, আর কখনো ব্যান্ডউইথ বিল পাঠায় না।",
        )}
        aside={<EdgeMap lang={lang} tall />}
      >
        <Button href={L(lang, "/contact/")} arrow>
          {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
        </Button>
        <Button href={L(lang, "/guides/")} variant="secondary">
          {t("Watch the security video", "সিকিউরিটি ভিডিও দেখুন")}
        </Button>
      </PageHero>

      <Section>
        <SectionHead label={t("The difference", "পার্থক্য")} title={t("One rented computer versus a global network", "একটি ভাড়া করা কম্পিউটার বনাম একটি গ্লোবাল নেটওয়ার্ক")} align="center" />
        <div className="grid gap-4 md:grid-cols-2">
          <div data-reveal className="rounded-3xl border border-line bg-surface p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-elevated text-fg-3">
                <Cpu size={20} />
              </span>
              <h3 className="title-1 text-fg-2">{t("Traditional VPS", "প্রচলিত VPS")}</h3>
            </div>
            <ul className="mt-8 flex flex-col gap-4">
              {[
                t("One server, one location, one point of failure", "এক সার্ভার, এক লোকেশন, এক জায়গায় ব্যর্থতা"),
                t("Slows down or crashes under a traffic spike", "ট্রাফিক বাড়লে স্লো বা ক্র্যাশ"),
                t("Malware, patching and backups are your problem", "ম্যালওয়্যার, প্যাচ আর ব্যাকআপের দায় আপনার"),
                t("“Unlimited” bandwidth that gets throttled or billed", "“আনলিমিটেড” ব্যান্ডউইথে স্পিড কমে বা বিল আসে"),
                t("Restores only to last night's backup", "শুধু গত রাতের ব্যাকআপে ফেরা যায়"),
              ].map((x) => (
                <li key={x} className="flex gap-3 text-[16px] text-fg-2">
                  <X size={18} weight="bold" className="mt-0.5 shrink-0 text-bad" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ ["--d" as string]: 1 }} className="rounded-3xl border border-line-strong bg-raised p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-fg text-ink">
                <Globe size={20} weight="bold" />
              </span>
              <h3 className="title-1 text-fg">{t("AutoNovaQ on the edge", "এজে AutoNovaQ")}</h3>
            </div>
            <ul className="mt-8 flex flex-col gap-4">
              {[
                t("Runs across many edge CPUs at once", "একসাথে অনেক এজ CPU-তে চলে"),
                t("Scales up and down in milliseconds", "মিলিসেকেন্ডে স্কেল আপ-ডাউন"),
                t("No server to hack, patch or monitor", "হ্যাক, প্যাচ বা মনিটরের সার্ভার নেই"),
                t("Bandwidth cost of zero, always", "ব্যান্ডউইথ খরচ সবসময় শূন্য"),
                t("Time travel to any second", "যেকোনো সেকেন্ডে টাইম ট্রাভেল"),
              ].map((x) => (
                <li key={x} className="flex gap-3 text-[16px] text-fg">
                  <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {deep.map((d, i) => (
        <Section key={d.n} id={`advantage-${d.n}`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div data-reveal className={i % 2 ? "lg:order-2" : ""}>
              <Label className="mb-4">
                <span className="text-signal">{d.n}</span> / 06
              </Label>
              <h2 className="heading-2">{d.title}</h2>
              <p className="title-1 mt-4 font-medium text-fg">{d.lead}</p>
              <p className="body-2 mt-4 text-fg-2">{d.body}</p>
              <ul className="mt-8 flex flex-col gap-3">
                {d.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[16px] text-fg-2">
                    <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal style={{ ["--d" as string]: 1 }} className={`rounded-3xl border border-line bg-surface p-4 md:p-6 ${i % 2 ? "lg:order-1" : ""}`}>
              {d.visual}
            </div>
          </div>
        </Section>
      ))}

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <Label className="mb-4">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("The result", "ফলাফল")}
            </Label>
            <h2 className="heading-2">{t("The fastest stores we have measured", "আমাদের মাপা সবচেয়ে দ্রুত স্টোর")}</h2>
            <p className="body-1 mt-4 text-fg-2">
              {t(
                "We make this claim because public speed testing platforms back it up. Test any AutoNovaQ store yourself and compare it with the sites you buy from.",
                "আমরা এই দাবি করি কারণ একাধিক পাবলিক স্পিড টেস্ট প্ল্যাটফর্ম এর প্রমাণ দেয়। যেকোনো AutoNovaQ স্টোর নিজেই টেস্ট করুন, আর যেসব সাইট থেকে কেনাকাটা করেন তাদের সাথে তুলনা করুন।",
              )}
            </p>
          </div>
          <SpeedChart lang={lang} />
        </div>
      </Section>

      <Section>
        <SectionHead
          label={t("Security", "সিকিউরিটি")}
          title={t("Protection in every layer", "প্রতিটি লেয়ারে সুরক্ষা")}
          sub={t("Security is part of the architecture, not an add on you remember to install.", "সিকিউরিটি এখানে গঠনেরই অংশ, মনে করে আলাদা ইনস্টল করার কিছু নয়।")}
        />
        <div data-reveal className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {security.map((s, i) => {
            const I = s.icon;
            return (
              <div key={s.t} className="bg-ink p-6 md:p-8">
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
            <h2 className="heading-2">{t("Edge questions", "এজ নিয়ে প্রশ্ন")}</h2>
            <p className="body-1 mt-4 text-fg-2">{t("The technical bits, in plain words.", "টেকনিক্যাল বিষয়, সহজ ভাষায়।")}</p>
          </div>
          <FAQ items={edgeFaqs} lang={lang} />
        </div>
      </Section>

      <CTA
        lang={lang}
        title={t("Move your store to the edge", "আপনার স্টোর এজে নিয়ে আসুন")}
        sub={t("We migrate your products and set everything up. Your first seven days are free.", "আপনার প্রোডাক্ট মাইগ্রেট করে সব সেটআপ আমরাই করি। প্রথম ৭ দিন ফ্রি।")}
      />
    </>
  );
}
