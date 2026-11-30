import Link from "next/link";
import type { Icon } from "@phosphor-icons/react";
import {
  Storefront,
  Cube,
  AddressBook,
  UsersThree,
  Calculator,
  Truck,
  ChatsCircle,
  ChartBar,
  Sparkle,
  Megaphone,
  Cloud,
  ShieldCheck,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import { L, type Lang, type T } from "@/lib/i18n";
import { LogoMark } from "./Logo";
import EcoLines from "./EcoLines";

/** Every module card shows the same thing: one live KPI and its recent trend. */
type Mod = { icon: Icon; name: T; sub: T; kpi: T; value: string; trend: number[]; href: string };

const LEFT: Mod[] = [
  { icon: Storefront, name: { en: "Store and landing pages", bn: "স্টোর ও ল্যান্ডিং পেজ" }, sub: { en: "Design, checkout, PWA", bn: "ডিজাইন, চেকআউট, PWA" }, kpi: { en: "Load", bn: "লোড" }, value: "0.28s", trend: [0.82, 0.7, 0.74, 0.55, 0.48, 0.36, 0.3, 0.22], href: "/blog/fastest-website/" },
  { icon: Cube, name: { en: "Inventory and ERP", bn: "ইনভেন্টরি ও ERP" }, sub: { en: "Variants, stock, supply", bn: "ভ্যারিয়েন্ট, স্টক, সাপ্লাই" }, kpi: { en: "Accuracy", bn: "নির্ভুলতা" }, value: "99.2%", trend: [0.4, 0.52, 0.5, 0.63, 0.7, 0.76, 0.84, 0.9], href: "/blog/inventory-that-never-lies/" },
  { icon: AddressBook, name: { en: "CRM", bn: "CRM" }, sub: { en: "Leads, VIP ranking, retention", bn: "লিড, VIP র‍্যাঙ্কিং, রিটেনশন" }, kpi: { en: "Repeat", bn: "রিপিট" }, value: "38%", trend: [0.3, 0.36, 0.33, 0.45, 0.5, 0.48, 0.6, 0.66], href: "/blog/teams-and-brands/" },
  { icon: UsersThree, name: { en: "HRM and payroll", bn: "HRM ও পেরোল" }, sub: { en: "Staff, attendance, salary", bn: "স্টাফ, হাজিরা, বেতন" }, kpi: { en: "Present", bn: "হাজির" }, value: "12/13", trend: [0.7, 0.78, 0.74, 0.85, 0.8, 0.88, 0.84, 0.92], href: "/blog/teams-and-brands/" },
  { icon: Calculator, name: { en: "Accounting", bn: "অ্যাকাউন্টিং" }, sub: { en: "Ledger, P&L, cash flow", bn: "লেজার, P&L, ক্যাশফ্লো" }, kpi: { en: "Margin", bn: "মার্জিন" }, value: "18.4%", trend: [0.35, 0.4, 0.38, 0.5, 0.46, 0.6, 0.66, 0.72], href: "/blog/ai-accountant/" },
  { icon: Truck, name: { en: "Courier automation", bn: "কুরিয়ার অটোমেশন" }, sub: { en: "Steadfast, Pathao, RedX", bn: "Steadfast, Pathao, RedX" }, kpi: { en: "Delivered", bn: "ডেলিভারড" }, value: "96.3%", trend: [0.6, 0.66, 0.64, 0.72, 0.78, 0.76, 0.84, 0.88], href: "/blog/orders-on-autopilot/" },
];
const RIGHT: Mod[] = [
  { icon: ChatsCircle, name: { en: "AI live reply", bn: "AI লাইভ রিপ্লাই" }, sub: { en: "Messenger, photos, sales", bn: "Messenger, ছবি, বিক্রি" }, kpi: { en: "Reply", bn: "রিপ্লাই" }, value: "2.1s", trend: [0.9, 0.76, 0.7, 0.58, 0.5, 0.42, 0.36, 0.3], href: "/blog/ai-sales-agent/" },
  { icon: ChartBar, name: { en: "Business analytics", bn: "বিজনেস অ্যানালিটিক্স" }, sub: { en: "Revenue, profit, forecast", bn: "রেভিনিউ, প্রফিট, ফোরকাস্ট" }, kpi: { en: "Revenue", bn: "রেভিনিউ" }, value: "+18%", trend: [0.3, 0.42, 0.38, 0.55, 0.5, 0.68, 0.74, 0.86], href: "/blog/ai-accountant/" },
  { icon: Sparkle, name: { en: "AI management", bn: "AI ম্যানেজমেন্ট" }, sub: { en: "Admin AI, picture search, captions", bn: "অ্যাডমিন AI, ছবি সার্চ, ক্যাপশন" }, kpi: { en: "Automated", bn: "অটোমেটেড" }, value: "86%", trend: [0.25, 0.34, 0.45, 0.5, 0.62, 0.7, 0.76, 0.82], href: "/blog/search-by-picture/" },
  { icon: Megaphone, name: { en: "Ads and tracking", bn: "অ্যাড ও ট্র্যাকিং" }, sub: { en: "Facebook ads, Pixel, GTM, SEO", bn: "Facebook অ্যাড, Pixel, GTM, SEO" }, kpi: { en: "ROAS", bn: "ROAS" }, value: "4.2×", trend: [0.4, 0.38, 0.5, 0.47, 0.6, 0.58, 0.7, 0.8], href: "/blog/ads-that-pause-themselves/" },
  { icon: Cloud, name: { en: "Serverless edge cloud", bn: "সার্ভারলেস এজ ক্লাউড" }, sub: { en: "Auto scale, CDN, ৳0 bandwidth", bn: "অটো স্কেল, CDN, ৳০ ব্যান্ডউইথ" }, kpi: { en: "p95", bn: "p95" }, value: "36ms", trend: [0.62, 0.55, 0.6, 0.48, 0.44, 0.4, 0.36, 0.32], href: "/blog/serverless-edge-security/" },
  { icon: ShieldCheck, name: { en: "Security and governance", bn: "সিকিউরিটি ও গভর্নেন্স" }, sub: { en: "Roles, IP block, time travel", bn: "রোল, IP ব্লক, টাইম ট্রাভেল" }, kpi: { en: "Blocked", bn: "ব্লকড" }, value: "1,204", trend: [0.2, 0.3, 0.28, 0.42, 0.5, 0.56, 0.64, 0.78], href: "/blog/database-time-travel/" },
];

/* Small trend line that draws itself when the card reveals, with a live end point */
function Spark({ data, id }: { data: number[]; id: string }) {
  const w = 76;
  const h = 26;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * (w - 4) + 2, h - 3 - v * (h - 6)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
  const [ex, ey] = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden className="block overflow-visible">
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--signal)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--signal)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#spark-${id})`} className="spark-area" />
      <path d={line} fill="none" stroke="var(--signal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="spark-line" />
      <circle cx={ex} cy={ey} r="5" fill="var(--signal)" opacity="0.25" className="spark-halo" />
      <circle cx={ex} cy={ey} r="2.2" fill="var(--signal)" className="spark-dot" />
    </svg>
  );
}

function ModCard({ m, lang, i, side }: { m: Mod; lang: Lang; i: number; side: "left" | "right" }) {
  return (
    <Link
      href={L(lang, m.href)}
      data-reveal
      data-eco-card
      data-side={side}
      style={{ ["--d" as string]: i }}
      className="group relative z-10 flex min-h-[84px] min-w-0 items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-[border-color,background-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-line-strong hover:bg-raised"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-ink text-fg-2 transition-colors duration-300 group-hover:border-signal/40 group-hover:text-signal">
        <m.icon size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold tracking-[-0.01em] text-fg">{m.name[lang]}</span>
        <span className="mt-0.5 block truncate text-[12px] text-fg-3">{m.sub[lang]}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        <span className="flex items-baseline gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-fg-3">{m.kpi[lang]}</span>
          <span className="font-mono text-[13px] font-medium text-fg">{m.value}</span>
        </span>
        <Spark data={m.trend} id={`${side}${i}`} />
      </span>
    </Link>
  );
}

function Core({ lang }: { lang: Lang }) {
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  return (
    <div data-reveal className="relative flex aspect-square w-[272px] items-center justify-center md:w-[312px]">
      {/* ambient glow */}
      <span aria-hidden className="absolute -inset-[18%] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--signal)_16%,transparent)_0%,transparent_62%)]" />
      {/* measured by the connector layer: lines end on this ring */}
      <span data-eco-core aria-hidden className="absolute inset-0 rounded-full border border-line" />
      {/* sweeping light arc on the outer ring */}
      <span
        aria-hidden
        className="eco-sweep absolute inset-0 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg 250deg, color-mix(in srgb, var(--signal) 90%, transparent) 360deg)",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))",
        }}
      />
      {/* inner ring with twelve ticks, one per module */}
      <span aria-hidden className="absolute inset-[11%] rounded-full border border-line-soft" />
      <svg aria-hidden viewBox="0 0 100 100" className="eco-ticks absolute inset-[11%]">
        {Array.from({ length: 12 }).map((_, k) => (
          <line key={k} x1="50" y1="1.5" x2="50" y2="5" stroke="var(--line-strong)" strokeWidth="0.8" transform={`rotate(${k * 30} 50 50)`} />
        ))}
      </svg>
      {/* glass core */}
      <div
        className="force-dark relative flex aspect-square w-[66%] flex-col items-center justify-center rounded-full border border-white/10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_80px_rgba(0,0,0,.45)]"
        style={{ background: "radial-gradient(120% 120% at 50% 0%, #2a1611 0%, #140b09 55%, #0b0605 100%)" }}
      >
        <LogoMark size={38} className="h-[38px] w-auto" />
        <p className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white">AutoNovaQ</p>
        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/60">
          <span className="pulse-dot size-1.5 rounded-full bg-[#8fdc9c] text-[#8fdc9c]" />
          {t("12 modules live", "১২টি মডিউল চালু")}
        </p>
        <p className="mt-1 text-[11px] text-white/45">{t("One login · One database", "এক লগইন · এক ডাটাবেস")}</p>
      </div>
    </div>
  );
}

export default function Ecosystem({ lang }: { lang: Lang }) {
  return (
    <div className="relative">
      <EcoLines />
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_minmax(300px,0.85fr)_1fr] lg:gap-10">
        <div className="order-first flex justify-center py-8 lg:order-none lg:col-start-2 lg:row-start-1 lg:py-0">
          <Core lang={lang} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-start-1 lg:row-start-1 lg:grid-cols-1">
          {LEFT.map((m, i) => (
            <ModCard key={m.name.en} m={m} lang={lang} i={i} side="left" />
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-start-3 lg:row-start-1 lg:grid-cols-1">
          {RIGHT.map((m, i) => (
            <ModCard key={m.name.en} m={m} lang={lang} i={i} side="right" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function EcosystemLinks({ lang, featureTotal, moduleTotal }: { lang: Lang; featureTotal: string; moduleTotal: number }) {
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const cards = [
    {
      big: featureTotal,
      title: t("features, all connected", "ফিচার, সব একে অপরের সাথে যুক্ত"),
      desc: t("From unlimited products and one click couriers to AI photo search and database time travel.", "আনলিমিটেড প্রোডাক্ট আর এক ক্লিকে কুরিয়ার থেকে AI ছবি সার্চ আর ডাটাবেস টাইম ট্রাভেল পর্যন্ত।"),
      cta: t("See all features", "সব ফিচার দেখুন"),
      href: "/features/",
    },
    {
      big: String(moduleTotal),
      title: t("business modules, integrated", "বিজনেস মডিউল, একসাথে যুক্ত"),
      desc: t("CRM, HRM, payroll, ERP, accounting, POS and more, sharing one database and one login.", "CRM, HRM, পেরোল, ERP, অ্যাকাউন্টিং, POS সহ আরও অনেক কিছু—এক ডাটাবেস, এক লগইনে।"),
      cta: t("See modules", "মডিউল দেখুন"),
      href: "/modules/",
    },
  ];
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2">
      {cards.map((c, i) => (
        <Link
          key={c.href}
          href={L(lang, c.href)}
          data-reveal
          style={{ ["--d" as string]: i }}
          className="group flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-raised md:flex-row md:items-center md:p-8"
        >
          <span className="shrink-0 text-[60px] font-semibold leading-none tracking-[-0.05em] text-fg md:text-[72px]">{c.big}</span>
          <span className="min-w-0 flex-1">
            <span className="title-1 block text-fg">{c.title}</span>
            <span className="body-3 mt-2 block text-fg-2">{c.desc}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-signal">
              {c.cta} <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
