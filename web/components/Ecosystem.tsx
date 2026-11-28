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

type Metric = { kind: "ring"; pct: number; label: string } | { kind: "bars"; values: number[] } | { kind: "dot"; label: T };
type Mod = { icon: Icon; name: T; sub: T; metric: Metric; href: string };

const LEFT: Mod[] = [
  { icon: Storefront, name: { en: "Store and landing pages", bn: "স্টোর ও ল্যান্ডিং পেজ" }, sub: { en: "Design, checkout, PWA", bn: "ডিজাইন, চেকআউট, PWA" }, metric: { kind: "dot", label: { en: "284ms", bn: "২৮৪ms" } }, href: "/blog/fastest-website/" },
  { icon: Cube, name: { en: "Inventory and ERP", bn: "ইনভেন্টরি ও ERP" }, sub: { en: "Variants, stock, supply", bn: "ভ্যারিয়েন্ট, স্টক, সাপ্লাই" }, metric: { kind: "ring", pct: 98.7, label: "98.7%" }, href: "/blog/inventory-that-never-lies/" },
  { icon: AddressBook, name: { en: "CRM", bn: "CRM" }, sub: { en: "Leads, VIP ranking, retention", bn: "লিড, VIP র‍্যাঙ্কিং, রিটেনশন" }, metric: { kind: "dot", label: { en: "1.8K", bn: "১.৮K" } }, href: "/blog/teams-and-brands/" },
  { icon: UsersThree, name: { en: "HRM and payroll", bn: "HRM ও পেরোল" }, sub: { en: "Staff, attendance, salary", bn: "স্টাফ, হাজিরা, বেতন" }, metric: { kind: "bars", values: [40, 62, 54, 80, 70] }, href: "/blog/teams-and-brands/" },
  { icon: Calculator, name: { en: "Accounting", bn: "অ্যাকাউন্টিং" }, sub: { en: "Ledger, P&L, cash flow", bn: "লেজার, P&L, ক্যাশফ্লো" }, metric: { kind: "bars", values: [36, 50, 46, 66, 88] }, href: "/blog/ai-accountant/" },
  { icon: Truck, name: { en: "Courier automation", bn: "কুরিয়ার অটোমেশন" }, sub: { en: "Steadfast, Pathao, RedX", bn: "Steadfast, Pathao, RedX" }, metric: { kind: "ring", pct: 96.3, label: "96.3%" }, href: "/blog/orders-on-autopilot/" },
];
const RIGHT: Mod[] = [
  { icon: ChatsCircle, name: { en: "AI live reply", bn: "AI লাইভ রিপ্লাই" }, sub: { en: "Messenger, photos, sales", bn: "Messenger, ছবি, বিক্রি" }, metric: { kind: "dot", label: { en: "24/7", bn: "২৪/৭" } }, href: "/blog/ai-sales-agent/" },
  { icon: ChartBar, name: { en: "Business analytics", bn: "বিজনেস অ্যানালিটিক্স" }, sub: { en: "Revenue, profit, forecast", bn: "রেভিনিউ, প্রফিট, ফোরকাস্ট" }, metric: { kind: "bars", values: [30, 58, 44, 74, 92] }, href: "/blog/ai-accountant/" },
  { icon: Sparkle, name: { en: "AI management", bn: "AI ম্যানেজমেন্ট" }, sub: { en: "Admin AI, picture search, captions", bn: "অ্যাডমিন AI, ছবি সার্চ, ক্যাপশন" }, metric: { kind: "ring", pct: 86, label: "86%" }, href: "/blog/search-by-picture/" },
  { icon: Megaphone, name: { en: "Ads and tracking", bn: "অ্যাড ও ট্র্যাকিং" }, sub: { en: "Facebook ads, Pixel, GTM, SEO", bn: "Facebook অ্যাড, Pixel, GTM, SEO" }, metric: { kind: "bars", values: [70, 52, 64, 40, 22] }, href: "/blog/ads-that-pause-themselves/" },
  { icon: Cloud, name: { en: "Serverless edge cloud", bn: "সার্ভারলেস এজ ক্লাউড" }, sub: { en: "Auto scale, CDN, ৳0 bandwidth", bn: "অটো স্কেল, CDN, ৳০ ব্যান্ডউইথ" }, metric: { kind: "dot", label: { en: "36ms", bn: "৩৬ms" } }, href: "/blog/serverless-edge-security/" },
  { icon: ShieldCheck, name: { en: "Security and governance", bn: "সিকিউরিটি ও গভর্নেন্স" }, sub: { en: "Roles, IP block, time travel", bn: "রোল, IP ব্লক, টাইম ট্রাভেল" }, metric: { kind: "ring", pct: 99.9, label: "99.9%" }, href: "/blog/database-time-travel/" },
];

function MetricView({ m, lang }: { m: Metric; lang: Lang }) {
  if (m.kind === "ring") {
    const c = 2 * Math.PI * 20;
    return (
      <span className="relative flex size-14 shrink-0 items-center justify-center">
        <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="24" cy="24" r="20" fill="none" stroke="var(--line)" strokeWidth="3" />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="var(--signal)"
            strokeWidth="3"
            strokeLinecap="round"
            className="eco-ring"
            style={{ strokeDasharray: c, ["--c" as string]: c, ["--to" as string]: c * (1 - m.pct / 100) }}
          />
        </svg>
        <span className="font-mono text-[10px] text-fg">{m.label}</span>
      </span>
    );
  }
  if (m.kind === "bars") {
    return (
      <span className="flex h-10 shrink-0 items-end gap-1" aria-hidden>
        {m.values.map((v, i) => (
          <span key={i} className={`scene-bar w-2 rounded-t-sm ${i === m.values.length - 1 ? "bg-signal" : "bg-line-strong"}`} style={{ height: `${v}%`, animationDelay: `${i * 0.2}s` }} />
        ))}
      </span>
    );
  }
  return (
    <span className="flex shrink-0 flex-col items-center gap-1">
      <span className="pulse-dot flex size-8 items-center justify-center rounded-full bg-signal/15 text-signal">
        <span className="size-2 rounded-full bg-signal" />
      </span>
      <span className="font-mono text-[10px] text-fg-3">{m.label[lang]}</span>
    </span>
  );
}

function ModCard({ m, lang, i }: { m: Mod; lang: Lang; i: number }) {
  return (
    <Link
      href={L(lang, m.href)}
      data-reveal
      style={{ ["--d" as string]: i % 6 }}
      className="group relative z-10 flex min-h-[88px] min-w-0 items-center gap-4 rounded-2xl border border-line bg-surface/95 p-4 backdrop-blur transition-colors duration-300 hover:border-line-strong hover:bg-raised"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-fg transition-colors duration-300 group-hover:text-signal">
        <m.icon size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold text-fg">{m.name[lang]}</span>
        <span className="mt-0.5 block truncate text-[12px] text-fg-3">{m.sub[lang]}</span>
      </span>
      <MetricView m={m.metric} lang={lang} />
    </Link>
  );
}

export default function Ecosystem({ lang }: { lang: Lang }) {
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const rows = LEFT.length;
  return (
    <div className="relative">
      {/* Connector lines from every module to the core (desktop only) */}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full lg:block">
        {Array.from({ length: rows }).map((_, i) => {
          const y = ((i + 0.5) / rows) * 100;
          return (
            <g key={i}>
              <path d={`M31,${y} C40,${y} 42,50 50,50`} fill="none" stroke="var(--signal)" strokeOpacity=".45" strokeWidth="1" vectorEffect="non-scaling-stroke" className="draw-path" />
              <path d={`M69,${y} C60,${y} 58,50 50,50`} fill="none" stroke="var(--signal)" strokeOpacity=".45" strokeWidth="1" vectorEffect="non-scaling-stroke" className="draw-path" />
            </g>
          );
        })}
      </svg>

      <div className="grid items-center gap-4 lg:grid-cols-[1fr_minmax(280px,0.9fr)_1fr] lg:gap-8">
        {/* Core */}
        <div className="order-first flex justify-center py-6 lg:order-none lg:col-start-2 lg:row-start-1 lg:py-0">
          <div data-reveal className="relative flex aspect-square w-[260px] items-center justify-center md:w-[300px]">
            <span className="eco-spin absolute inset-0 rounded-full border border-dashed border-line-strong" />
            <span className="eco-spin-rev absolute inset-[9%] rounded-full border border-line" />
            <span className="eco-orbit absolute inset-0">
              <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_14px_var(--signal)]" />
            </span>
            <span className="eco-orbit-rev absolute inset-[9%]">
              <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-fg-2" />
            </span>
            <div className="force-dark relative flex aspect-square w-[72%] flex-col items-center justify-center rounded-full border border-white/10 text-center shadow-[0_0_80px_rgba(236,126,98,.28)]" style={{ background: "radial-gradient(circle at 50% 30%, #3a1d16 0%, #1a0d0a 60%, #0b0605 100%)" }}>
              <LogoMark size={44} className="h-11 w-auto" />
              <p className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-white">AutoNovaQ</p>
              <p className="label mt-1 text-white/55">Business OS</p>
              <div className="mt-3 flex gap-1.5">
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/80">{t("One login", "এক লগইন")}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/80">{t("One database", "এক ডাটাবেস")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-start-1 lg:row-start-1 lg:grid-cols-1">
          {LEFT.map((m, i) => (
            <ModCard key={m.name.en} m={m} lang={lang} i={i} />
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-start-3 lg:row-start-1 lg:grid-cols-1">
          {RIGHT.map((m, i) => (
            <ModCard key={m.name.en} m={m} lang={lang} i={i} />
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
