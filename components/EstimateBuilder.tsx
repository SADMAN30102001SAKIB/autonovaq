"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, WhatsappLogo, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { whatsappLink } from "@/lib/site";
import { L, type Lang, type T } from "@/lib/i18n";
import { cx } from "./ui";

const groups: { title: T; items: T[] }[] = [
  {
    title: { en: "Storefront and design", bn: "স্টোর ও ডিজাইন" },
    items: [
      { en: "Fully custom store design", bn: "সম্পূর্ণ কাস্টম স্টোর ডিজাইন" },
      { en: "Landing pages for campaigns", bn: "ক্যাম্পেইনের ল্যান্ডিং পেজ" },
      { en: "B2B or wholesale portal", bn: "B2B বা হোলসেল পোর্টাল" },
      { en: "Multi vendor marketplace", bn: "মাল্টি ভেন্ডর মার্কেটপ্লেস" },
      { en: "Subscriptions and memberships", bn: "সাবস্ক্রিপশন ও মেম্বারশিপ" },
      { en: "Booking and appointments", bn: "বুকিং ও অ্যাপয়েন্টমেন্ট" },
    ],
  },
  {
    title: { en: "Operations", bn: "অপারেশন" },
    items: [
      { en: "Custom approval workflows", bn: "কাস্টম অ্যাপ্রুভাল ওয়ার্কফ্লো" },
      { en: "Custom reports and dashboards", bn: "কাস্টম রিপোর্ট ও ড্যাশবোর্ড" },
      { en: "Manufacturing and production", bn: "ম্যানুফ্যাকচারিং ও প্রোডাকশন" },
      { en: "Multi warehouse logic", bn: "মাল্টি ওয়্যারহাউস লজিক" },
      { en: "Loyalty and referral program", bn: "লয়্যালটি ও রেফারেল প্রোগ্রাম" },
      { en: "Data migration from Excel or Shopify", bn: "Excel বা Shopify থেকে ডাটা মাইগ্রেশন" },
    ],
  },
  {
    title: { en: "Integrations and AI", bn: "ইন্টিগ্রেশন ও AI" },
    items: [
      { en: "New courier or payment gateway", bn: "নতুন কুরিয়ার বা পেমেন্ট গেটওয়ে" },
      { en: "Connect an existing API or ERP", bn: "বিদ্যমান API বা ERP সংযোগ" },
      { en: "WhatsApp and SMS automation flows", bn: "WhatsApp ও SMS অটোমেশন" },
      { en: "Custom AI agent workflow", bn: "কাস্টম AI এজেন্ট ওয়ার্কফ্লো" },
      { en: "Mobile app for staff or customers", bn: "স্টাফ বা কাস্টমারের মোবাইল অ্যাপ" },
      { en: "Something else entirely", bn: "সম্পূর্ণ অন্য কিছু" },
    ],
  },
];

export default function EstimateBuilder({ lang }: { lang: Lang }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const all = groups.flatMap((g) => g.items);
  const labelOf = (id: string) => all.find((i) => i.en === id)?.[lang] ?? id;

  const toggle = (f: string) => setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
  const message =
    t("Hi AutoNovaQ, I want a custom development quote.\n\nFeatures:\n", "হাই AutoNovaQ, আমি কাস্টম ডেভেলপমেন্টের কোটেশন চাই।\n\nফিচার:\n") +
    picked.map((p) => "• " + labelOf(p)).join("\n") +
    (notes.trim() ? t("\n\nDetails: ", "\n\nবিস্তারিত: ") + notes.trim() : "");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        {groups.map((g) => (
          <fieldset key={g.title.en} className="rounded-3xl border border-line bg-surface p-6">
            <legend className="sr-only">{g.title[lang]}</legend>
            <p className="label text-fg-3" aria-hidden>
              {g.title[lang]}
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {g.items.map((f) => {
                const on = picked.includes(f.en);
                return (
                  <label
                    key={f.en}
                    className={cx(
                      "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[14px] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal",
                      on ? "border-signal/60 bg-signal/10 text-fg" : "border-line-soft text-fg-2 hover:border-line hover:text-fg",
                    )}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(f.en)} />
                    <span
                      className={cx(
                        "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-300",
                        on ? "border-signal bg-signal text-signal-ink" : "border-line",
                      )}
                    >
                      {on && <Check size={12} weight="bold" />}
                    </span>
                    {f[lang]}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl border border-line-strong bg-raised p-6">
          <p className="label text-fg-3">{t("Your build", "আপনার প্রজেক্ট")}</p>
          <p className="mt-4 text-[48px] font-semibold leading-none tracking-[-0.04em] text-fg" aria-live="polite">
            {picked.length}
            <span className="ml-2 text-[16px] font-medium tracking-normal text-fg-3">{t(picked.length === 1 ? "feature" : "features", "টি ফিচার")}</span>
          </p>
          <p className="body-3 mt-3 text-fg-2">
            {t("Each feature gets its own fixed price and timeline. You approve the full scope before we start.", "প্রতিটি ফিচারের আলাদা নির্দিষ্ট দাম ও সময়। কাজ শুরুর আগে পুরো স্কোপ আপনি অনুমোদন করবেন।")}
          </p>
          {picked.length > 0 && (
            <ul className="mt-6 flex max-h-48 flex-col gap-2 overflow-y-auto border-t border-line-soft pt-6">
              {picked.map((p) => (
                <li key={p} className="flex gap-2 text-[14px] text-fg">
                  <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" />
                  {labelOf(p)}
                </li>
              ))}
            </ul>
          )}
          <label className="mt-6 block">
            <span className="caption text-fg-3">{t("Anything we should know?", "আর কিছু জানাতে চান?")}</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder={t("Your business, current tools, deadline", "আপনার ব্যবসা, বর্তমান টুল, ডেডলাইন")}
              className="mt-2 w-full resize-none rounded-xl border border-line bg-surface p-3 text-[14px] text-fg placeholder:text-fg-3 focus:border-line-strong focus:outline-none"
            />
          </label>
          <a
            href={picked.length ? whatsappLink(message) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!picked.length}
            className={cx(
              "mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[16px] font-medium transition-[background-color,opacity,transform] duration-300 active:scale-[0.98]",
              picked.length ? "bg-fg text-ink hover:bg-fg/85" : "pointer-events-none bg-elevated text-fg-3",
            )}
          >
            <WhatsappLogo size={18} weight="fill" /> {t("Get my quote on WhatsApp", "WhatsApp-এ কোটেশন নিন")}
          </a>
          <Link
            href={L(lang, "/contact/?plan=custom")}
            className="mt-3 inline-flex w-full items-center justify-center gap-1 py-2 text-[14px] font-medium text-fg-2 transition-colors duration-300 hover:text-fg"
          >
            {t("Or use the contact form", "অথবা কন্টাক্ট ফর্ম ব্যবহার করুন")} <ArrowRight size={14} weight="bold" />
          </Link>
          {!picked.length && <p className="caption mt-2 text-center text-fg-3">{t("Select at least one feature to continue", "এগোতে অন্তত একটি ফিচার বেছে নিন")}</p>}
        </div>
      </aside>
    </div>
  );
}
