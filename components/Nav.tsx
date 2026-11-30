"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CaretDown, ArrowUpRight, Sun, Moon } from "@phosphor-icons/react/dist/ssr";
import { primaryNav, secondaryNav, site } from "@/lib/site";
import { L, langFromPath, swapLangPath, type Lang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { cx } from "./ui";

function isActive(pathname: string, href: string) {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return href === "/" || href === "/bn/" ? p === href : p.startsWith(href);
}

type Theme = "dark" | "light";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("anq-theme", next);
    } catch {}
  };
  return { theme, toggle };
}

function ThemeToggle({ lang, className }: { lang: Lang; className?: string }) {
  const { theme, toggle } = useTheme();
  const label =
    theme === "dark"
      ? lang === "bn" ? "লাইট মোড চালু করুন" : "Switch to light mode"
      : lang === "bn" ? "ডার্ক মোড চালু করুন" : "Switch to dark mode";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cx(
        "relative size-10 items-center justify-center overflow-hidden rounded-full border border-line bg-surface text-fg-2 transition-colors duration-300 hover:text-fg",
        className,
      )}
    >
      <Sun size={18} weight="bold" className={cx("absolute transition-[transform,opacity] duration-500 ease-out-expo", theme === "light" ? "rotate-0 opacity-100" : "-rotate-90 opacity-0")} />
      <Moon size={18} weight="bold" className={cx("absolute transition-[transform,opacity] duration-500 ease-out-expo", theme === "dark" ? "rotate-0 opacity-100" : "rotate-90 opacity-0")} />
    </button>
  );
}

function LangSwitch({ pathname, lang, className }: { pathname: string; lang: Lang; className?: string }) {
  return (
    <div className={cx("h-10 items-center rounded-full border border-line bg-surface p-1", className)} role="group" aria-label="Language">
      {(["en", "bn"] as Lang[]).map((l) => (
        <Link
          key={l}
          href={swapLangPath(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={lang === l ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("anq-lang", l);
            } catch {}
          }}
          className={cx(
            "inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors duration-300",
            lang === l ? "bg-fg text-ink" : "text-fg-2 hover:text-fg",
          )}
        >
          {l === "en" ? "EN" : "বাং"}
        </Link>
      ))}
    </div>
  );
}

export default function Nav() {
  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setOpen(false);
    setMore(false);
    document.documentElement.lang = lang;
  }, [pathname, lang]);

  useEffect(() => {
    // While the nav floats over a cinematic (always dark) section, render it dark too,
    // otherwise light mode turns the translucent pill into a grey haze.
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const over = Array.from(document.querySelectorAll("[data-dark-section]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 72 && r.bottom > 72;
      });
      setOverDark(over);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMore(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!more) return;
    const onDown = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMore(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [more]);

  const moreActive = secondaryNav.some((i) => isActive(pathname, L(lang, i.href)));
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <>
      <header className={cx("fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4", overDark && !open && "force-dark")}>
        <nav
          aria-label="Primary"
          className={cx(
            "flex w-full items-center justify-between gap-2 rounded-full border py-2 pl-4 pr-2 backdrop-blur-xl transition-[background-color,border-color] duration-300 ease-out-expo xl:w-auto xl:justify-start",
            overDark && !open ? "border-white/15 bg-black/55" : scrolled || open ? "border-line bg-ink/80" : "border-line/60 bg-ink/60",
          )}
        >
          <Logo href={L(lang, "/")} className="mr-2 xl:mr-4" />

          <ul className="hidden items-center xl:flex">
            {primaryNav.map((item) => {
              const href = L(lang, item.href);
              const active = isActive(pathname, href);
              return (
                <li key={item.href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "relative inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-[14px] font-medium transition-colors duration-300",
                      active ? "bg-elevated text-fg" : "text-fg-2 hover:text-fg",
                    )}
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              );
            })}
            <li className="relative" ref={moreRef}>
              <button
                type="button"
                aria-expanded={more}
                aria-haspopup="true"
                onClick={() => setMore((v) => !v)}
                className={cx(
                  "inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-4 text-[14px] font-medium transition-colors duration-300",
                  moreActive || more ? "text-fg" : "text-fg-2 hover:text-fg",
                  moreActive && "bg-elevated",
                )}
              >
                {t("Company", "কোম্পানি")}
                <CaretDown size={14} weight="bold" className={cx("transition-transform duration-300", more && "rotate-180")} />
              </button>
              <div
                className={cx(
                  "absolute left-1/2 top-full mt-3 w-[320px] -translate-x-1/2 rounded-2xl border border-line bg-surface p-2 shadow-[var(--shadow)] transition-[opacity,transform] duration-300 ease-out-expo",
                  more ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
                )}
              >
                {secondaryNav.map((item) => {
                  const href = L(lang, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={href}
                      className="block rounded-xl px-4 py-3 transition-colors duration-300 hover:bg-elevated"
                      aria-current={isActive(pathname, href) ? "page" : undefined}
                    >
                      <span className="block text-[14px] font-medium text-fg">{item.label[lang]}</span>
                      <span className="mt-0.5 block text-[12px] text-fg-3">{item.note?.[lang]}</span>
                    </Link>
                  );
                })}
              </div>
            </li>
          </ul>

          <div className="flex items-center gap-2 xl:ml-4">
            <LangSwitch pathname={pathname} lang={lang} className="hidden sm:inline-flex" />
            <ThemeToggle lang={lang} className="hidden sm:inline-flex" />
            <Link
              href={L(lang, "/contact/")}
              className="hidden h-10 items-center whitespace-nowrap rounded-full bg-fg px-4 text-[14px] font-medium text-ink transition-[background-color,transform] duration-300 hover:bg-fg/85 active:scale-[0.98] md:inline-flex"
            >
              {t("Book a demo", "ফ্রি ডেমো")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Close menu", "মেনু বন্ধ করুন") : t("Open menu", "মেনু খুলুন")}
              className="relative inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface xl:hidden"
            >
              <span aria-hidden className={cx("absolute h-[1.5px] w-4 bg-fg transition-transform duration-500 ease-out-expo", open ? "rotate-45" : "-translate-y-[4px]")} />
              <span aria-hidden className={cx("absolute h-[1.5px] w-4 bg-fg transition-transform duration-500 ease-out-expo", open ? "-rotate-45" : "translate-y-[4px]")} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full height panel */}
      <div
        id="mobile-menu"
        className={cx(
          "fixed inset-0 z-40 bg-ink/85 backdrop-blur-2xl transition-opacity duration-500 ease-out-expo xl:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-24">
          <div className="mb-4 flex items-center justify-between gap-3 sm:hidden">
            <LangSwitch pathname={pathname} lang={lang} className="inline-flex" />
            <ThemeToggle lang={lang} className="inline-flex" />
          </div>
          <ul className="flex flex-col">
            {[{ label: { en: "Home", bn: "হোম" }, href: "/" }, ...primaryNav, ...secondaryNav].map((item, i) => {
              const href = L(lang, item.href);
              const active = isActive(pathname, href);
              return (
                <li
                  key={item.href}
                  className="border-b border-line-soft transition-[opacity,transform] duration-500 ease-out-expo"
                  style={{
                    transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : "0ms",
                    opacity: open ? 1 : 0,
                    transform: open ? "none" : "translateY(24px)",
                  }}
                >
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cx("flex items-center justify-between py-4 text-[24px] font-semibold tracking-[-0.02em]", active ? "text-fg" : "text-fg-2")}
                  >
                    {item.label[lang]}
                    {active && <span className="size-2 rounded-full bg-signal" aria-hidden />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link href={L(lang, "/contact/")} className="inline-flex h-12 items-center justify-center rounded-full bg-fg text-[16px] font-medium text-ink">
              {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line text-[16px] font-medium text-fg"
            >
              {t("WhatsApp us", "WhatsApp করুন")} <ArrowUpRight size={16} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
