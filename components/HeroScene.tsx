"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowDown, Lightning, Robot, PauseCircle, Warning, CurrencyCircleDollar } from "@phosphor-icons/react/dist/ssr";
import { L, type Lang } from "@/lib/i18n";
import { LogoMark } from "./Logo";

/* Deterministic ridge line for the mountain silhouettes */
function ridge(seed: number, base: number, amp: number, step = 24) {
  const pts: string[] = [];
  for (let x = 0; x <= 1440; x += step) {
    const t = x / 1440;
    const y =
      base -
      amp * (0.55 * Math.sin(t * 5.1 + seed) + 0.3 * Math.sin(t * 13.7 + seed * 2.3) + 0.15 * Math.sin(t * 31.9 + seed * 4.1));
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,400 L${pts.join(" L")} L1440,400 Z`;
}
const RIDGE_BACK = ridge(1.7, 250, 70);
const RIDGE_FRONT = ridge(4.2, 320, 48, 18);

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.7'/></svg>\")";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const n = (x: number) => x.toFixed(3);

/** Where every moving layer sits at scroll progress p (0 to 1). Same values the design always used. */
function frame(p: number): Record<string, { t?: string; o?: number }> {
  return {
    cloudsBack: { t: `translate3d(0,${n(-8 * p)}svh,0)` },
    beam: { t: `translate3d(0,${n(-62 * p)}svh,0)` },
    mountains: { t: `translate3d(0,${n(18 * p)}svh,0)`, o: clamp01(1 - 1.2 * p) },
    cloudsFront: { t: `translate3d(0,${n(12 * p)}svh,0)` },
    planet: { t: `translate3d(-50%,${n(-72 * p)}svh,0)` },
    act1: { t: `translate3d(0,${n(-14 * p)}svh,0)`, o: clamp01(1 - 3.2 * p) },
    cue: { o: clamp01(1 - 6 * p) },
    act2: { t: `translate3d(0,${n((1 - p) * 8)}svh,0)`, o: clamp01((p - 0.42) * 4) },
    dash: { t: `translate3d(0,${n((1 - p) * 60 + 12)}svh,0)`, o: clamp01((p - 0.35) * 3) },
    fade: { o: clamp01(p * 1.4) },
  };
}
const START = frame(0);
const st = (k: string): React.CSSProperties => ({
  ...(START[k].t ? { transform: START[k].t } : {}),
  ...(START[k].o !== undefined ? { opacity: START[k].o } : {}),
  willChange: START[k].o !== undefined ? "transform, opacity" : "transform",
});

export default function HeroScene({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);

  // Scroll engine: measure the target progress on scroll, then ease towards it every frame and
  // write transform and opacity straight onto the moving layers. Nothing else restyles.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-layer]")).map((node) => [node.dataset.layer as string, node] as const);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let cur = -1;
    let raf = 0;
    let last = 0;
    let active = false;

    const measure = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = total > 0 ? clamp01(-r.top / total) : 0;
    };
    const apply = (p: number) => {
      const f = frame(p);
      for (const [name, node] of layers) {
        const v = f[name];
        if (!v) continue;
        if (v.t !== undefined) node.style.transform = v.t;
        if (v.o !== undefined) {
          node.style.opacity = v.o.toFixed(3);
          node.style.pointerEvents = v.o < 0.05 ? "none" : "";
        }
      }
    };
    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(250, now - last) : 16.7;
      last = now;
      const d = target - cur;
      // frame rate independent easing: settles in roughly a third of a second
      cur = reduce || cur < 0 || Math.abs(d) < 0.0004 ? target : cur + d * (1 - Math.pow(0.84, dt / 16.7));
      apply(cur);
      if (cur !== target) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (active) kick();
    };
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      kick();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", kick);
    // Browsers restore the scroll position after a reload: jump straight there instead of easing
    const settle = window.setTimeout(() => {
      measure();
      cur = target;
      apply(cur);
    }, 350);
    window.addEventListener("pageshow", kick);
    kick();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", kick);
      window.removeEventListener("pageshow", kick);
      window.clearTimeout(settle);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} data-dark-section className="force-dark relative h-[230svh]" aria-label={t("Introduction", "পরিচিতি")}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#0b0605]">
        {/* Sky glow from the horizon */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(130% 75% at 50% 105%, rgba(236,126,98,.62) 0%, rgba(150,52,36,.38) 32%, rgba(40,14,10,.2) 58%, rgba(11,6,5,0) 78%)",
          }}
        />

        {/* Back clouds */}
        <div aria-hidden data-layer="cloudsBack" className="absolute inset-x-0 top-[4%] h-[66%] overflow-hidden opacity-75" style={st("cloudsBack")}>
          <div className="scene-drift absolute inset-y-0 left-0 w-[200%]" style={{ backgroundImage: "url(/scene/clouds-back.webp)", backgroundSize: "50% 100%", backgroundRepeat: "repeat-x", animationDuration: "160s" }} />
        </div>

        {/* Launch beam carrying the AutoNovaQ mark */}
        <div aria-hidden data-layer="beam" className="absolute left-1/2 top-0 h-full w-0" style={st("beam")}>
          <div className="scene-launch absolute bottom-[56%] left-0 flex h-[40svh] w-0 flex-col items-center md:bottom-[58%]">
            <div className="relative -mt-2 shrink-0">
              <span className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,196,.55),rgba(236,126,98,0)_65%)]" />
              <LogoMark size={30} className="relative h-[30px] w-auto drop-shadow-[0_0_12px_rgba(255,220,205,.9)]" />
            </div>
            <span className="relative w-[2px] flex-1 bg-[linear-gradient(180deg,#fff_0%,rgba(255,206,188,.95)_12%,rgba(236,126,98,.65)_45%,rgba(236,126,98,0)_100%)]" />
            <span className="absolute top-6 h-[85%] w-12 bg-[linear-gradient(180deg,rgba(236,126,98,.55),rgba(236,126,98,0))] blur-xl" />
            <span className="absolute top-8 h-[90%] w-4 bg-[linear-gradient(180deg,rgba(255,226,214,.35),rgba(255,226,214,0))] blur-[6px]" />
          </div>
        </div>

        {/* Mountains */}
        <svg
          aria-hidden
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMax slice"
          data-layer="mountains"
          className="absolute inset-x-0 bottom-0 h-[44%] w-full"
          style={st("mountains")}
        >
          <defs>
            <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a2a1d" />
              <stop offset="1" stopColor="#1a0b08" />
            </linearGradient>
          </defs>
          <path d={RIDGE_BACK} fill="url(#rb)" />
          <path d={RIDGE_BACK} fill="none" stroke="rgba(246,164,137,.7)" strokeWidth="1.6" />
          <path d={RIDGE_FRONT} fill="#0e0705" />
          <path d={RIDGE_FRONT} fill="none" stroke="rgba(236,126,98,.35)" strokeWidth="1" />
        </svg>

        {/* Front clouds (mist over the ridge) */}
        <div aria-hidden data-layer="cloudsFront" className="absolute inset-x-0 bottom-[2%] h-[44%] overflow-hidden opacity-60" style={st("cloudsFront")}>
          <div className="scene-drift absolute inset-y-0 left-0 w-[200%]" style={{ backgroundImage: "url(/scene/clouds-front.webp)", backgroundSize: "50% 100%", backgroundRepeat: "repeat-x", animationDuration: "90s" }} />
        </div>

        {/* Rising planet (second act) */}
        <div
          aria-hidden
          data-layer="planet"
          className="absolute left-1/2 top-full aspect-square w-[190vmax] rounded-full md:w-[150vmax]"
          style={{
            ...st("planet"),
            background: "radial-gradient(circle at 50% 22%, #f6a489 0%, #e8694c 18%, #b8402b 38%, #5e1d13 62%, #1a0806 82%)",
            boxShadow: "0 0 180px 60px rgba(236,126,98,.35)",
          }}
        />

        {/* Film grain */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: GRAIN, transform: "translateZ(0)" }} />
        {/* Top fade so the nav stays legible */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(11,6,5,.85),rgba(11,6,5,0))]" />

        {/* Act one: the promise */}
        <div
          data-layer="act1"
          className="absolute inset-x-0 bottom-[14%] px-4 text-center md:bottom-[16%]"
          style={st("act1")}
        >
          <p className="type-in mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[12px] font-medium text-white/80">
            <Lightning size={14} weight="fill" className="text-signal" />
            {t("Built on Cloudflare's edge · Made in Bangladesh", "Cloudflare এজে তৈরি · বাংলাদেশে তৈরি")}
          </p>
          <h1 className="type-in mx-auto mt-6 max-w-[920px] font-display text-[48px] font-normal leading-[1.02] tracking-[-0.02em] text-white [animation-delay:80ms] md:text-[72px] xl:text-[96px] xl:leading-[0.98]">
            {t("Launch your business", "আপনার ব্যবসাকে")}
            <br />
            <span className="text-white/90">{t("into autopilot", "অটোপাইলটে দিন")}</span>
          </h1>
          <p className="body-1 type-in mx-auto mt-6 max-w-[600px] text-white/75 [animation-delay:160ms]">
            {t(
              "Store, couriers, inventory, Facebook ads, accounting and an AI that replies to every customer. One platform, live in about a week.",
              "স্টোর, কুরিয়ার, ইনভেন্টরি, Facebook অ্যাড, হিসাব আর প্রতিটি কাস্টমারকে রিপ্লাই দেওয়া AI—এক প্ল্যাটফর্মে, এক সপ্তাহের মধ্যেই লাইভ।",
            )}
          </p>
          <div className="type-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:240ms]">
            <Link
              href={L(lang, "/contact/")}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-medium text-black transition-[background-color,transform] duration-300 hover:bg-white/85 active:scale-[0.98]"
            >
              {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
              <ArrowRight size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a href="#summary" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[16px] font-medium text-white/80 transition-colors duration-300 hover:text-white">
              {t("See what it does", "কী কী করে দেখুন")}
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div aria-hidden data-layer="cue" className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50" style={{ opacity: START.cue.o }}>
          <span className="caption">{t("Scroll", "স্ক্রল করুন")}</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>

        {/* Act two: the dashboard rising from the planet */}
        <div data-layer="act2" className="absolute inset-x-0 top-[11%] px-4 text-center" style={st("act2")}>
          <p className="label text-white/60">{t("One dashboard", "এক ড্যাশবোর্ড")}</p>
          <h2 className="mx-auto mt-4 max-w-[760px] font-display text-[36px] font-normal leading-[1.05] text-white md:text-[60px]">
            {t("Your whole business,", "আপনার পুরো ব্যবসা,")}
            <br />
            {t("seen from one screen", "এক স্ক্রিনেই")}
          </h2>
        </div>
        <div
          data-layer="dash"
          className="absolute inset-x-0 bottom-0 flex justify-center px-4"
          style={st("dash")}
        >
          <DashboardMock lang={lang} />
        </div>
        <div aria-hidden data-layer="fade" className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(180deg,transparent,var(--page))]" style={{ opacity: START.fade.o, willChange: "opacity" }} />
      </div>
    </section>
  );
}

function DashboardMock({ lang }: { lang: Lang }) {
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const bars = [32, 44, 38, 56, 49, 63, 58, 72, 66, 81, 77, 92];
  const dots = "ddddsdddpdddsdrddddsddpdddddsdddrdddsdddpddddsdd".split("");
  const tone: Record<string, string> = { d: "bg-[#8fdc9c]", s: "bg-white/70", p: "bg-[#f0c46c]", r: "bg-[#f08a7e]" };
  return (
    <div className="w-full max-w-[980px] overflow-hidden rounded-t-2xl border border-b-0 border-white/12 bg-[#140b09]/95 text-left shadow-[0_-30px_120px_rgba(236,126,98,.25)]" aria-hidden>
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#f08a7e]" />
        <span className="size-2.5 rounded-full bg-[#f0c46c]" />
        <span className="size-2.5 rounded-full bg-[#8fdc9c]" />
        <span className="mx-auto hidden rounded-md bg-white/6 px-3 py-1 font-mono text-[11px] text-white/50 sm:block">admin.yourbrand.com</span>
      </div>
      <div className="flex items-center gap-4 border-b border-white/8 px-4 py-3 md:px-6">
        <LogoMark size={18} className="h-[18px] w-auto" />
        <div className="no-scrollbar flex gap-1 overflow-hidden text-[12px]">
          {[t("Overview", "সারাংশ"), t("Orders", "অর্ডার"), t("Delivery", "ডেলিভারি"), t("Ads", "অ্যাড"), t("AI inbox", "AI ইনবক্স")].map((x, i) => (
            <span key={x} className={`whitespace-nowrap rounded-md px-2.5 py-1 ${i === 0 ? "bg-white/10 text-white" : "text-white/50"}`}>
              {x}
            </span>
          ))}
        </div>
      </div>
      <div className="p-4 md:p-6">
        <div className="flex items-baseline gap-4 text-[24px] md:text-[30px]">
          <span className="text-white">{t("Today", "আজ")}</span>
          <span className="text-white/35">{t("This week", "এই সপ্তাহ")}</span>
          <span className="hidden text-white/35 sm:inline">{t("This month", "এই মাস")}</span>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-white/8 bg-white/[0.04] p-4">
            <p className="text-[12px] text-white/55">{t("Revenue", "আয়")}</p>
            <p className="mt-1 font-mono text-[24px] text-white">৳8,42,310</p>
            <span className="mt-1 inline-block rounded bg-[#8fdc9c]/15 px-1.5 py-0.5 font-mono text-[11px] text-[#8fdc9c]">+18.2%</span>
            <div className="mt-3 flex h-14 items-end gap-1">
              {bars.map((h, i) => (
                <span key={i} className="scene-bar flex-1 rounded-t-sm bg-white/70" style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.04] p-4">
            <p className="text-[12px] text-white/55">{t("Orders today · 48", "আজকের অর্ডার · ৪৮")}</p>
            <div className="mt-3 grid grid-cols-12 gap-1.5">
              {dots.map((d, i) => (
                <span key={i} className={`aspect-square rounded-full ${tone[d]} ${i === dots.length - 1 ? "pulse-dot" : ""}`} />
              ))}
            </div>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-white/50">
              <span>● {t("Delivered", "ডেলিভারড")}</span>
              <span>● {t("Shipped", "শিপড")}</span>
              <span>● {t("Pending", "পেন্ডিং")}</span>
            </p>
          </div>
          <div className="hidden rounded-xl border border-white/8 bg-white/[0.04] p-4 md:block">
            <p className="text-[12px] text-white/55">{t("Delivery success", "সফল ডেলিভারি")}</p>
            <p className="mt-1 font-mono text-[24px] text-white">94.6%</p>
            <div className="mt-4 flex h-14 items-end gap-2">
              {[58, 66, 61, 74, 70, 86, 95].map((h, i) => (
                <span key={i} className={`flex-1 rounded-t-sm ${i === 6 ? "bg-signal" : "bg-white/25"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { I: Robot, k: t("AI replies", "AI রিপ্লাই"), v: "1,284" },
            { I: PauseCircle, k: t("Ads auto paused", "অ্যাড অটো বন্ধ"), v: "2" },
            { I: Warning, k: t("Stock alerts", "স্টক অ্যালার্ট"), v: "3" },
            { I: CurrencyCircleDollar, k: t("Profit today", "আজকের লাভ"), v: "৳41,260" },
          ].map(({ I, k, v }) => (
            <div key={k} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.04] p-3">
              <I size={18} className="shrink-0 text-signal" />
              <div className="min-w-0">
                <p className="truncate text-[11px] text-white/50">{k}</p>
                <p className="font-mono text-[14px] text-white">{v}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
