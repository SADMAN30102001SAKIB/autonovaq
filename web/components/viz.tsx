"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShoppingBag,
  Package,
  Truck,
  ChatText,
  CheckCircle,
  Motorcycle,
  PhoneSlash,
  PauseCircle,
  Lightning,
  CurrencyCircleDollar,
  ShieldCheck,
  Prohibit,
  UserCircle,
  Storefront,
  Crown,
  ClockCounterClockwise,
  Wallet,
} from "@phosphor-icons/react/dist/ssr";
import type { Lang } from "@/lib/i18n";

/* Advances an index on an interval, only while the element is on screen. */
function useCycle(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(n - 1);
      return;
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (timer) clearInterval(timer);
        if (e.isIntersecting) timer = setInterval(() => setI((v) => (v + 1) % n), ms);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [n, ms]);
  return [ref, i] as const;
}

const tx = (lang: Lang) => (en: string, bn: string) => (lang === "bn" ? bn : en);

function Box({ boxRef, className, children }: { boxRef?: React.Ref<HTMLDivElement>; className?: string; children: React.ReactNode }) {
  return (
    <div ref={boxRef} className={`relative overflow-hidden rounded-xl border border-line-soft bg-ink p-4 ${className ?? ""}`}>
      {children}
    </div>
  );
}

/* 1. Order to doorstep pipeline */
export function OrderFlow({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const [ref, i] = useCycle(5, 1100);
  const step = Math.min(i, 3);
  const nodes = [
    { I: ShoppingBag, k: t("New order", "নতুন অর্ডার"), v: "৳2,350" },
    { I: Package, k: t("Stock updated", "স্টক আপডেট"), v: t("M · Olive −1", "M · অলিভ −১") },
    { I: Truck, k: t("Courier booked", "কুরিয়ার বুকড"), v: "Pathao" },
    { I: ChatText, k: t("SMS sent", "SMS গেছে"), v: t("Confirmed", "কনফার্মড") },
  ];
  return (
    <Box boxRef={ref}>
      <div className="relative grid grid-cols-4 gap-2">
        <div className="absolute left-[12.5%] right-[12.5%] top-5 h-px bg-line" />
        <div className="absolute left-[12.5%] top-5 h-px bg-signal transition-[width] duration-700 ease-out-expo" style={{ width: `${(step / 3) * 75}%` }} />
        {nodes.map((n, k) => {
          const on = k <= step;
          return (
            <div key={k} className="relative flex flex-col items-center text-center">
              <span
                className={`flex size-10 items-center justify-center rounded-xl border transition-colors duration-500 ${
                  on ? "border-signal/60 bg-signal/15 text-signal" : "border-line bg-surface text-fg-3"
                } ${k === step && i < 4 ? "pulse-dot" : ""}`}
              >
                <n.I size={18} weight={on ? "fill" : "regular"} />
              </span>
              <span className="mt-2 text-[11px] leading-tight text-fg-2">{n.k}</span>
              <span className={`font-mono text-[11px] transition-colors duration-500 ${on ? "text-fg" : "text-fg-3"}`}>{n.v}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3 font-mono text-[11px]">
        <span className="text-fg-3">#AN‑{4821 + Math.floor(i / 4)}</span>
        <span className={`inline-flex items-center gap-1 transition-colors duration-500 ${i >= 3 ? "text-ok" : "text-fg-3"}`}>
          <CheckCircle size={12} weight="fill" /> {t("0 manual steps", "০টি ম্যানুয়াল কাজ")}
        </span>
      </div>
    </Box>
  );
}

/* 2. Rider level delivery tracking */
export function RiderTrack({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const [ref, i] = useCycle(6, 1300);
  const rows = [
    { I: Package, k: t("Picked up from your shop", "আপনার শপ থেকে পিকআপ"), tm: "10:12", tone: "text-fg-2" },
    { I: Motorcycle, k: t("Rider Rakib · 017•• ••• 482", "রাইডার রাকিব · ০১৭•• ••• ৪৮২"), tm: "11:40", tone: "text-fg-2" },
    { I: PhoneSlash, k: t("Customer did not answer, retrying", "কাস্টমার কল ধরেননি, আবার চেষ্টা"), tm: "13:05", tone: "text-warn" },
    { I: CheckCircle, k: t("Delivered · COD ৳2,350 collected", "ডেলিভারড · COD ৳২,৩৫০ আদায়"), tm: "14:32", tone: "text-ok" },
  ];
  return (
    <Box boxRef={ref}>
      <ol className="relative flex flex-col gap-3">
        <span className="absolute bottom-3 left-[15px] top-3 w-px bg-line" aria-hidden />
        {rows.map((r, k) => {
          const done = k < i;
          return (
            <li key={k} className={`relative flex items-center gap-3 transition-opacity duration-500 ${done || k === i ? "opacity-100" : "opacity-35"}`}>
              <span className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface ${done ? r.tone : "text-fg-3"} ${k === i ? "pulse-dot text-signal" : ""}`}>
                <r.I size={15} weight="bold" />
              </span>
              <p className="min-w-0 flex-1 truncate text-[12px] text-fg">{r.k}</p>
              <span className="font-mono text-[11px] text-fg-3">{r.tm}</span>
            </li>
          );
        })}
      </ol>
    </Box>
  );
}

/* 3. Variant level stock that updates on every sale */
const SALES = [1, 3, 0, 1, 3, 2, 1, 3];
export function StockViz({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const [ref, i] = useCycle(SALES.length + 2, 1000);
  const base = [12, 8, 10, 3];
  const counts = base.map((b, v) => Math.max(0, b - SALES.slice(0, Math.min(i, SALES.length)).filter((s) => s === v).length));
  const sizes = ["S", "M", "L", "XL"];
  return (
    <Box boxRef={ref}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-fg">{t("Linen Panjabi · Olive", "লিনেন পাঞ্জাবি · অলিভ")}</span>
        <span className="font-mono text-[11px] text-fg-3">{t("1,248 products", "১,২৪৮টি প্রোডাক্ট")}</span>
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {sizes.map((s, v) => {
          const c = counts[v];
          const low = c > 0 && c <= 2;
          return (
            <li key={s} className="grid grid-cols-[28px_1fr_auto] items-center gap-3">
              <span className="font-mono text-[11px] text-fg-2">{s}</span>
              <span className="h-2 overflow-hidden rounded-full bg-surface">
                <span
                  className={`block h-full rounded-full transition-[width,background-color] duration-700 ease-out-expo ${c === 0 ? "bg-bad" : low ? "bg-warn" : "bg-fg"}`}
                  style={{ width: `${Math.max(3, (c / 12) * 100)}%` }}
                />
              </span>
              <span className={`w-20 text-right font-mono text-[11px] ${c === 0 ? "text-bad" : low ? "text-warn" : "text-fg"}`}>
                {c === 0 ? t("sold out", "স্টক শেষ") : low ? `${c} · ${t("low", "কম")}` : c}
              </span>
            </li>
          );
        })}
      </ul>
    </Box>
  );
}

/* 4. Facebook ads pausing in real time */
export function AdLive({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const [ref, i] = useCycle(6, 1100);
  const rows = [
    { tm: "03:06:41", I: Package, k: t("Last “Olive Panjabi · M” sold", "শেষ “অলিভ পাঞ্জাবি · M” বিক্রি"), tone: "text-fg-2" },
    { tm: "03:06:42", I: Lightning, k: t("Stock rule fired for 2 ads", "২টি অ্যাডে স্টক রুল চালু"), tone: "text-signal" },
    { tm: "03:06:43", I: PauseCircle, k: t("Ads paused on Facebook", "Facebook-এ অ্যাড বন্ধ"), tone: "text-warn" },
    { tm: "08:30:00", I: CurrencyCircleDollar, k: t("Saved overnight: ৳3,240", "রাতে বাঁচল: ৳৩,২৪০"), tone: "text-ok" },
  ];
  return (
    <Box boxRef={ref}>
      <ol className="relative flex flex-col gap-3">
        <span className="absolute bottom-3 left-[15px] top-3 w-px bg-line" aria-hidden />
        {rows.map((r, k) => (
          <li key={k} className={`relative flex items-center gap-3 transition-[opacity,transform] duration-500 ease-out-expo ${k < i ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"}`}>
            <span className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface ${r.tone}`}>
              <r.I size={15} weight="bold" />
            </span>
            <p className="min-w-0 flex-1 truncate text-[12px] text-fg">{r.k}</p>
            <span className="font-mono text-[11px] text-fg-3">{r.tm}</span>
          </li>
        ))}
      </ol>
    </Box>
  );
}

/* 5. Tracking events flowing to every marketing tool */
export function TrackingStream({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const events = [
    ["PageView", t("Home", "হোম")],
    ["ViewContent", t("Linen Panjabi", "লিনেন পাঞ্জাবি")],
    ["AddToCart", "৳2,350"],
    ["InitiateCheckout", "৳2,410"],
    ["Purchase", "৳2,410"],
  ];
  const [ref, i] = useCycle(events.length, 1200);
  const dests = ["Pixel", "CAPI", "GA4", "GTM", "Clarity"];
  return (
    <Box boxRef={ref}>
      <div className="flex flex-wrap gap-1.5">
        {dests.map((d, k) => (
          <span key={`${d}-${i}`} className="scene-ping rounded-md border border-line bg-surface px-2 py-1 font-mono text-[10px] text-fg-2" style={{ animationDelay: `${k * 90}ms` }}>
            {d}
          </span>
        ))}
        <span className="ml-auto rounded-md bg-ok/15 px-2 py-1 font-mono text-[10px] text-ok">SEO 98</span>
      </div>
      <ul className="mt-3 flex flex-col gap-1.5">
        {events.map(([e, v], k) => (
          <li
            key={e}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors duration-500 ${
              k === i ? "bg-signal/15 text-fg" : k < i ? "bg-surface text-fg-2" : "text-fg-3"
            }`}
          >
            <span className={`size-1.5 rounded-full ${k <= i ? "bg-signal" : "bg-line"}`} />
            {e}
            <span className="ml-auto">{v}</span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

/* 6. Live profit, done by the AI accountant */
export function ProfitViz({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const days = lang === "bn" ? ["শনি", "রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র"] : ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  const profit = [28140, 31270, 41260, 33670, 38910, 44820, 47390];
  const [ref, i] = useCycle(7, 1200);
  const max = Math.max(...profit);
  return (
    <Box boxRef={ref}>
      <div className="flex items-end justify-between gap-3">
        <div>
          <span className="label text-fg-3">{t("Net profit", "নিট লাভ")} · {days[i]}</span>
          <p className="mt-1 font-mono text-[24px] text-fg">৳{profit[i].toLocaleString("en-IN")}</p>
        </div>
        <span className="rounded-md bg-ok/15 px-2 py-1 font-mono text-[11px] text-ok">{t("auto booked", "অটো হিসাব")}</span>
      </div>
      <div className="mt-4 flex h-20 items-end gap-2">
        {profit.map((p, k) => (
          <div key={k} className="flex flex-1 flex-col items-center gap-1">
            <span className={`w-full rounded-t-[4px] transition-colors duration-500 ${k === i ? "bg-signal" : "bg-line-strong"}`} style={{ height: `${(p / max) * 64}px` }} />
            <span className={`text-[10px] ${k === i ? "text-fg" : "text-fg-3"}`}>{days[k]}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        {[
          [t("Cost", "খরচ"), "−61%"],
          [t("Ads", "অ্যাড"), "−11%"],
          [t("Delivery", "ডেলিভারি"), "−7%"],
        ].map(([k, v]) => (
          <span key={k} className="rounded-md bg-surface px-2 py-1 text-fg-3">
            {k} <span className="text-fg">{v}</span>
          </span>
        ))}
      </div>
    </Box>
  );
}

/* 7. Fraud check and IP block */
export function FraudViz({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const [ref, i] = useCycle(2, 2800);
  const risky = i === 1;
  const score = risky ? 86 : 8;
  return (
    <Box boxRef={ref}>
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-surface text-fg-2">
          <UserCircle size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] text-fg">{risky ? t("New number · Savar", "নতুন নম্বর · সাভার") : t("Nusrat J. · Mirpur", "নুসরাত জে. · মিরপুর")}</p>
          <p className="font-mono text-[11px] text-fg-3">
            {risky ? t("5 orders · 4 returned", "৫ অর্ডার · ৪ রিটার্ন") : t("12 orders · 12 delivered", "১২ অর্ডার · ১২ ডেলিভারড")}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between font-mono text-[11px]">
          <span className="text-fg-3">{t("Risk score", "ঝুঁকি স্কোর")}</span>
          <span className={risky ? "text-bad" : "text-ok"}>{score}</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
          <div className={`h-full rounded-full transition-[width,background-color] duration-1000 ease-out-expo ${risky ? "bg-bad" : "bg-ok"}`} style={{ width: `${score}%` }} />
        </div>
      </div>
      <div className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] transition-colors duration-500 ${risky ? "bg-bad/15 text-fg" : "bg-ok/15 text-fg"}`}>
        {risky ? <Prohibit size={14} className="shrink-0 text-bad" /> : <ShieldCheck size={14} className="shrink-0 text-ok" />}
        <span className="truncate">{risky ? t("Held for a call · IP 103.152.x.x blocked", "কলের জন্য হোল্ড · IP 103.152.x.x ব্লকড") : t("Safe to ship", "নিরাপদে পাঠানো যাবে")}</span>
      </div>
    </Box>
  );
}

/* 8. Teams, CRM and brands activity */
export function TeamFeed({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const brands = ["Jargon", "Grace", "StyleZone"];
  const feed = [
    { I: ClockCounterClockwise, k: t("Mim updated stock · Panjabi M", "মিম স্টক আপডেট করেছে · পাঞ্জাবি M") },
    { I: Truck, k: t("Rafi shipped #AN‑4821", "রাফি #AN‑4821 শিপ করেছে") },
    { I: UserCircle, k: t("12 of 13 staff checked in", "১৩ জনের ১২ জন হাজির") },
    { I: Crown, k: t("Nusrat is now VIP · ৳48,200 lifetime", "নুসরাত এখন VIP · ৳৪৮,২০০") },
    { I: Wallet, k: t("November payroll ready", "নভেম্বরের বেতন প্রস্তুত") },
    { I: Storefront, k: t("Brand “Grace” dashboard updated", "“Grace” ব্র্যান্ড ড্যাশবোর্ড আপডেট") },
  ];
  const [ref, i] = useCycle(feed.length, 1400);
  const visible = [0, 1, 2, 3].map((k) => feed[(i + feed.length - k) % feed.length]);
  return (
    <Box boxRef={ref}>
      <div className="flex gap-1.5">
        {brands.map((b, k) => (
          <span key={b} className={`rounded-full px-2.5 py-1 text-[11px] transition-colors duration-500 ${k === i % 3 ? "bg-fg text-ink" : "border border-line text-fg-3"}`}>
            {b}
          </span>
        ))}
      </div>
      <ul className="mt-3 flex flex-col gap-1.5">
        {visible.map((f, k) => (
          <li key={`${i}-${k}`} className={`flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-[12px] ${k === 0 ? "type-in text-fg" : "text-fg-2"}`} style={{ opacity: 1 - k * 0.2 }}>
            <f.I size={14} className={k === 0 ? "shrink-0 text-signal" : "shrink-0 text-fg-3"} />
            <span className="truncate">{f.k}</span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

/* 9. Speed: cached page hops plus the headline number */
export function SpeedViz({ lang }: { lang: Lang }) {
  const t = tx(lang);
  const pages = [
    [t("Home", "হোম"), 18],
    [t("Category", "ক্যাটাগরি"), 21],
    [t("Product", "প্রোডাক্ট"), 22],
    [t("Cart", "কার্ট"), 16],
    [t("Checkout", "চেকআউট"), 24],
  ] as const;
  const [ref, i] = useCycle(pages.length, 900);
  return (
    <Box boxRef={ref} className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
      <div>
        <span className="label text-fg-3">{t("Full page load", "পুরো পেজ লোড")}</span>
        <p className="mt-1 font-mono text-[48px] leading-none tracking-[-0.04em] text-fg">
          284<span className="text-[20px] text-fg-3"> ms</span>
        </p>
        <p className="mt-2 font-mono text-[11px] text-fg-3">{t("Typical store: 2.9 s", "সাধারণ স্টোর: ২.৯ সে.")}</p>
      </div>
      <div className="relative flex items-start justify-between gap-1">
        <div className="absolute left-4 right-4 top-[18px] h-px bg-line" />
        <div className="absolute left-4 top-[18px] h-px bg-signal transition-[width] duration-700 ease-out-expo" style={{ width: `calc(${(i / (pages.length - 1)) * 100}% - ${(i / (pages.length - 1)) * 32}px)` }} />
        {pages.map(([n, ms], k) => (
          <div key={n} className="relative flex flex-col items-center">
            <span className={`flex size-9 items-center justify-center rounded-lg border transition-colors duration-500 ${k <= i ? "border-signal/50 bg-signal/10 text-signal" : "border-line bg-surface text-fg-3"}`}>
              <Package size={16} />
            </span>
            <span className="mt-2 text-[10px] text-fg-3 sm:text-[11px]">{n}</span>
            <span className={`font-mono text-[11px] ${k <= i ? "text-fg" : "text-fg-3"}`}>{ms} ms</span>
          </div>
        ))}
      </div>
    </Box>
  );
}
