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

export default function HeroScene({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);

  // Scroll progress through the pinned scene, written to a CSS variable (no React re-renders)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let active = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      if (active) update();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Browsers restore the scroll position after a reload; re-measure once that has happened
    const settle = window.setTimeout(update, 350);
    window.addEventListener("pageshow", update);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pageshow", update);
      window.clearTimeout(settle);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} data-dark-section className="force-dark relative h-[230svh]" style={{ ["--p" as string]: 0 }} aria-label={t("Introduction", "পরিচিতি")}>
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
        <div aria-hidden className="absolute inset-x-0 top-[4%] h-[66%] overflow-hidden opacity-75" style={{ transform: "translateY(calc(var(--p) * -8svh))" }}>
          <div className="scene-drift absolute inset-y-0 left-0 w-[200%]" style={{ backgroundImage: "url(/scene/clouds-back.webp)", backgroundSize: "50% 100%", backgroundRepeat: "repeat-x", animationDuration: "160s" }} />
        </div>

        {/* Launch beam carrying the AutoNovaQ mark */}
        <div aria-hidden className="absolute left-1/2 top-0 h-full w-0" style={{ transform: "translateY(calc(var(--p) * -62svh))" }}>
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
          className="absolute inset-x-0 bottom-0 h-[44%] w-full"
          style={{ transform: "translateY(calc(var(--p) * 18svh))", opacity: "calc(1 - var(--p) * 1.2)" }}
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
        <div aria-hidden className="absolute inset-x-0 bottom-[2%] h-[44%] overflow-hidden opacity-60" style={{ transform: "translateY(calc(var(--p) * 12svh))" }}>
          <div className="scene-drift absolute inset-y-0 left-0 w-[200%]" style={{ backgroundImage: "url(/scene/clouds-front.webp)", backgroundSize: "50% 100%", backgroundRepeat: "repeat-x", animationDuration: "90s" }} />
        </div>

        {/* Rising planet (second act) */}
        <div
          aria-hidden
          className="absolute left-1/2 top-full aspect-square w-[190vmax] rounded-full md:w-[150vmax]"
          style={{
            transform: "translate(-50%, calc(var(--p) * -72svh))",
            background: "radial-gradient(circle at 50% 22%, #f6a489 0%, #e8694c 18%, #b8402b 38%, #5e1d13 62%, #1a0806 82%)",
            boxShadow: "0 0 180px 60px rgba(236,126,98,.35)",
          }}
        />

        {/* Film grain */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
        {/* Top fade so the nav stays legible */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(11,6,5,.85),rgba(11,6,5,0))]" />

        {/* Act one: the promise */}
        <div
          className="absolute inset-x-0 bottom-[14%] px-4 text-center md:bottom-[16%]"
          style={{ opacity: "clamp(0, calc(1 - var(--p) * 3.2), 1)", transform: "translateY(calc(var(--p) * -14svh))" }}
        >
          <p className="type-in mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-[12px] font-medium text-white/80 backdrop-blur-md">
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
        <div aria-hidden className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50" style={{ opacity: "clamp(0, calc(1 - var(--p) * 6), 1)" }}>
          <span className="caption">{t("Scroll", "স্ক্রল করুন")}</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>

        {/* Act two: the dashboard rising from the planet */}
        <div className="absolute inset-x-0 top-[11%] px-4 text-center" style={{ opacity: "clamp(0, calc((var(--p) - 0.42) * 4), 1)", transform: "translateY(calc((1 - var(--p)) * 8svh))" }}>
          <p className="label text-white/60">{t("One dashboard", "এক ড্যাশবোর্ড")}</p>
          <h2 className="mx-auto mt-4 max-w-[760px] font-display text-[36px] font-normal leading-[1.05] text-white md:text-[60px]">
            {t("Your whole business,", "আপনার পুরো ব্যবসা,")}
            <br />
            {t("seen from one screen", "এক স্ক্রিনেই")}
          </h2>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 flex justify-center px-4"
          style={{ opacity: "clamp(0, calc((var(--p) - 0.35) * 3), 1)", transform: "translateY(calc((1 - var(--p)) * 60svh + 12svh))" }}
        >
          <DashboardMock lang={lang} />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(180deg,transparent,var(--page))]" style={{ opacity: "clamp(0, calc(var(--p) * 1.4), 1)" }} />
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
    <div className="w-full max-w-[980px] overflow-hidden rounded-t-2xl border border-b-0 border-white/12 bg-[#120a08]/85 text-left shadow-[0_-30px_120px_rgba(236,126,98,.25)] backdrop-blur-xl" aria-hidden>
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
