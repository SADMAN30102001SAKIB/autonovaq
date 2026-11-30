import { PauseCircle, Package, Lightning, CurrencyCircleDollar, ImageSquare, MagnifyingGlass, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { tr, type Lang } from "@/lib/i18n";

/* Shared frame for small illustrations inside cards */
export function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={`relative overflow-hidden rounded-xl border border-line-soft bg-ink p-4 ${className ?? ""}`}>{children}</div>;
}

/* Edge auto scaling: traffic bars and instance count */
export function ScaleViz({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const bars = [18, 26, 22, 38, 34, 56, 48, 72, 64, 92, 80, 60, 44, 30];
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <span className="label text-fg-3">{t("Live traffic", "লাইভ ট্রাফিক")}</span>
        <span className="font-mono text-[12px] text-signal">{t("auto scaling", "অটো স্কেলিং")}</span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-1">
        {bars.map((h, i) => (
          <span key={i} className="grow-col flex-1 rounded-t-[3px] bg-fg" style={{ height: `${h}%`, opacity: 0.2 + (h / 100) * 0.7, transitionDelay: `${i * 50}ms` }} />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[11px]">
        {[
          [t("Instances", "ইনস্ট্যান্স"), "3 → 48"],
          ["p95", "41 ms"],
          [t("Errors", "এরর"), "0"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-surface px-2 py-2">
            <div className="text-fg-3">{k}</div>
            <div className="mt-0.5 text-fg">{v}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* Zero bandwidth bill */
export function BandwidthViz({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <Frame>
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="label text-fg-3">{t("Delivered this month", "এই মাসে ডেলিভারি")}</span>
          <p className="mt-2 font-mono text-[30px] font-medium leading-none tracking-tight text-fg">12.84 TB</p>
        </div>
        <div className="text-right">
          <span className="label text-fg-3">{t("Billed", "বিল")}</span>
          <p className="mt-2 font-mono text-[30px] font-medium leading-none tracking-tight text-signal">৳0</p>
        </div>
      </div>
      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-surface">
        <div className="grow-bar h-full w-[86%] rounded-full bg-fg" />
      </div>
      <p className="mt-3 font-mono text-[11px] text-fg-3">{t("VPS plan with “unlimited” bandwidth: throttled at 3.2 TB", "“আনলিমিটেড” ব্যান্ডউইথের VPS: ৩.২ TB-তেই স্পিড কমে যায়")}</p>
    </Frame>
  );
}

/* Nearest edge location map, schematic Bangladesh */
export function EdgeMap({ lang, tall = false }: { lang: Lang; tall?: boolean }) {
  const t = tr(lang);
  const cities = [
    { n: t("Rajshahi", "রাজশাহী"), x: 22, y: 34, to: "dhaka" },
    { n: t("Rangpur", "রংপুর"), x: 30, y: 14, to: "dhaka" },
    { n: t("Sylhet", "সিলেট"), x: 78, y: 24, to: "dhaka" },
    { n: t("Khulna", "খুলনা"), x: 34, y: 70, to: "dhaka" },
    { n: t("Barishal", "বরিশাল"), x: 50, y: 72, to: "dhaka" },
    { n: t("Cumilla", "কুমিল্লা"), x: 66, y: 54, to: "ctg" },
    { n: t("Cox's Bazar", "কক্সবাজার"), x: 82, y: 90, to: "ctg" },
  ];
  const pops = {
    dhaka: { x: 52, y: 46, n: t("Dhaka edge", "ঢাকা এজ") },
    ctg: { x: 78, y: 70, n: t("Chattogram edge", "চট্টগ্রাম এজ") },
  } as const;
  return (
    <Frame className={tall ? "h-[360px] md:h-[420px]" : "h-[220px]"}>
      <div className="dotgrid absolute inset-0 opacity-70" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        {cities.map((c) => {
          const p = pops[c.to as keyof typeof pops];
          return (
            <line key={c.n} x1={c.x} y1={c.y} x2={p.x} y2={p.y} stroke="var(--signal)" strokeOpacity=".6" strokeWidth="1" vectorEffect="non-scaling-stroke" className="draw-path" />
          );
        })}
      </svg>
      {cities.map((c) => (
        <div key={c.n} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
          <span className="mx-auto block size-2 rounded-full bg-fg-2" />
          <span className="mt-1 block whitespace-nowrap font-mono text-[10px] text-fg-3">{c.n}</span>
        </div>
      ))}
      {Object.values(pops).map((p) => (
        <div key={p.n} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <span className="pulse-dot mx-auto block size-3 rounded-full bg-signal text-signal" />
          <span className="mt-1.5 block whitespace-nowrap rounded-md bg-raised px-1.5 py-0.5 font-mono text-[10px] text-fg">{p.n}</span>
        </div>
      ))}
    </Frame>
  );
}

/* Cached page hops */
export function CacheViz({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const pages = [
    [t("Home", "হোম"), "18"],
    [t("Category", "ক্যাটাগরি"), "21"],
    [t("Product", "প্রোডাক্ট"), "22"],
    [t("Cart", "কার্ট"), "16"],
    [t("Checkout", "চেকআউট"), "24"],
  ];
  return (
    <Frame>
      <div className="relative flex items-start justify-between gap-1">
        <div className="absolute left-4 right-4 top-[18px] h-px bg-line" />
        {pages.map(([n, ms], i) => (
          <div key={n} className="relative flex flex-col items-center">
            <span className={`flex size-9 items-center justify-center rounded-lg border ${i === 2 ? "border-signal/50 bg-signal/10 text-signal" : "border-line bg-surface text-fg-3"}`}>
              <Package size={16} />
            </span>
            <span className="mt-2 text-[10px] text-fg-3 sm:text-[11px]">{n}</span>
            <span className="font-mono text-[11px] text-fg">{ms} ms</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3 font-mono text-[11px]">
        <span className="text-fg-3">{t("Edge cache hit ratio", "এজ ক্যাশ হিট রেশিও")}</span>
        <span className="text-signal">94.8%</span>
      </div>
    </Frame>
  );
}

/* Out of stock ad pause timeline */
export function AdAutopause({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const rows = [
    { tm: "03:06:41", icon: Package, text: t("Last “Olive Linen Panjabi · M” sold", "শেষ “অলিভ লিনেন পাঞ্জাবি · M” বিক্রি হলো"), tone: "text-fg-2" },
    { tm: "03:06:42", icon: Lightning, text: t("Stock rule fired for 2 linked ads", "লিংক করা ২টি অ্যাডে স্টক রুল চালু"), tone: "text-signal" },
    { tm: "03:06:43", icon: PauseCircle, text: t("Ads paused on Facebook", "Facebook-এ অ্যাড বন্ধ"), tone: "text-warn" },
    { tm: "08:30:00", icon: CurrencyCircleDollar, text: t("Spend avoided overnight: ৳3,240", "রাতে খরচ বাঁচল: ৳৩,২৪০"), tone: "text-ok" },
  ];
  return (
    <Frame>
      <ol className="relative flex flex-col gap-4">
        <span className="absolute bottom-3 left-[15px] top-3 w-px bg-line" aria-hidden />
        {rows.map((r) => {
          const I = r.icon;
          return (
            <li key={r.tm} className="relative flex items-center gap-3">
              <span className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface ${r.tone}`}>
                <I size={15} weight="bold" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] text-fg">{r.text}</p>
                <p className="font-mono text-[11px] text-fg-3">{r.tm}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}

/* Picture search */
export function ImageSearchViz({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <Frame>
      <div className="grid grid-cols-[88px_1fr] items-center gap-4">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-surface">
          <div className="absolute inset-0 flex items-center justify-center text-fg-3">
            <ImageSquare size={28} />
          </div>
          <div className="scan-sweep absolute inset-x-0 h-1/2 bg-[linear-gradient(180deg,transparent,var(--signal),transparent)] opacity-40" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2">
            <MagnifyingGlass size={14} className="shrink-0 text-fg-3" />
            <span className="truncate font-mono text-[11px] text-fg-3">customer_photo.jpg</span>
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-signal/10 px-3 py-2">
            <CheckCircle size={14} weight="fill" className="shrink-0 text-signal" />
            <span className="truncate text-[12px] text-fg">{t("Linen Panjabi · Olive", "লিনেন পাঞ্জাবি · অলিভ")}</span>
            <span className="ml-auto font-mono text-[11px] text-signal">97%</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}
