"use client";

import { useEffect, useState } from "react";
import { CheckCircle, WarningCircle, WhatsappLogo, CircleNotch } from "@phosphor-icons/react/dist/ssr";
import { whatsappLink } from "@/lib/site";
import type { Lang } from "@/lib/i18n";
import { cx } from "./ui";

const interests = [
  { id: "demo", en: "Free demo", bn: "ফ্রি ডেমো" },
  { id: "starter", en: "Starter plan", bn: "স্টার্টার প্ল্যান" },
  { id: "advanced", en: "Advanced plan", bn: "অ্যাডভান্সড প্ল্যান" },
  { id: "custom", en: "Custom development", bn: "কাস্টম ডেভেলপমেন্ট" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const [interest, setInterest] = useState("demo");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({ name: "", phone: "", business: "", message: "" });

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("plan");
    if (p && interests.some((i) => i.id === p)) setInterest(p);
  }, []);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!values.name.trim()) e.name = t("Please add your name so we know who to ask for.", "আপনার নাম লিখুন, যাতে আমরা জানি কাকে খুঁজব।");
    // accept Bangla digits too
    const digits = values.phone.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))).replace(/[^\d]/g, "");
    if (!digits) e.phone = t("Please add a phone number. We use it for WhatsApp or a call back.", "একটি ফোন নম্বর দিন। WhatsApp বা কল ব্যাকের জন্য লাগবে।");
    else if (digits.length < 10 || digits.length > 15) e.phone = t("This number looks incomplete. Try the format 01XXXXXXXXX.", "নম্বরটি অসম্পূর্ণ মনে হচ্ছে। 01XXXXXXXXX ফরম্যাটে লিখুন।");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const sel = interests.find((i) => i.id === interest) ?? interests[0];
  const waText = t(
    `Hi AutoNovaQ, I am ${values.name || "interested"}${values.business ? ` from ${values.business}` : ""}. I would like: ${sel.en}.${values.message ? ` ${values.message}` : ""}`,
    `হাই AutoNovaQ, আমি ${values.name || "আগ্রহী"}${values.business ? `, ${values.business} থেকে` : ""}। আমি চাই: ${sel.bn}।${values.message ? ` ${values.message}` : ""}`,
  );

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          business: values.business.trim(),
          message: `[${sel.en}] [${lang}] ${values.message.trim()}`.trim(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="type-in rounded-3xl border border-line bg-surface p-8 text-center md:p-12" role="status">
        <CheckCircle size={40} weight="fill" className="mx-auto text-signal" />
        <h2 className="heading-3 mt-6 text-fg">
          {t(`Thanks, ${values.name.split(" ")[0]}. We have your message.`, `ধন্যবাদ, ${values.name.split(" ")[0]}। আপনার বার্তা পেয়েছি।`)}
        </h2>
        <p className="body-2 mx-auto mt-3 max-w-[420px] text-fg-2">
          {t(
            `Someone from the team will call or message you on ${values.phone}, usually within a few working hours.`,
            `আমাদের টিমের কেউ সাধারণত কয়েক কর্মঘণ্টার মধ্যে ${values.phone} নম্বরে কল বা মেসেজ করবে।`,
          )}
        </p>
        <a
          href={whatsappLink(waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[16px] font-medium text-fg transition-colors duration-300 hover:border-line-strong"
        >
          <WhatsappLogo size={18} weight="fill" /> {t("Continue on WhatsApp", "WhatsApp-এ কথা চালিয়ে যান")}
        </a>
      </div>
    );
  }

  const field = "h-12 w-full rounded-xl border bg-ink px-4 text-[16px] text-fg placeholder:text-fg-3 transition-colors duration-300 focus:outline-none";

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-surface p-6 md:p-8">
      <fieldset>
        <legend className="caption text-fg-3">{t("I am interested in", "আমি আগ্রহী")}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((i) => (
            <label
              key={i.id}
              className={cx(
                "inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[14px] font-medium transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal",
                interest === i.id ? "bg-fg text-ink" : "border border-line text-fg-2 hover:text-fg",
              )}
            >
              <input type="radio" name="interest" value={i.id} checked={interest === i.id} onChange={() => setInterest(i.id)} className="sr-only" />
              {i[lang]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="caption text-fg-2">
            {t("Your name", "আপনার নাম")} <span className="text-fg-3">({t("required", "আবশ্যক")})</span>
          </label>
          <input
            id="name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined}
            className={cx(field, "mt-2", errors.name ? "border-bad" : "border-line focus:border-line-strong")}
            placeholder={t("Sadia Rahman", "সাদিয়া রহমান")}
          />
          {errors.name && (
            <p id="name-err" className="caption mt-2 text-bad">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="caption text-fg-2">
            {t("Phone or WhatsApp", "ফোন বা WhatsApp")} <span className="text-fg-3">({t("required", "আবশ্যক")})</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-err" : undefined}
            className={cx(field, "mt-2", errors.phone ? "border-bad" : "border-line focus:border-line-strong")}
            placeholder="01XXXXXXXXX"
          />
          {errors.phone && (
            <p id="phone-err" className="caption mt-2 text-bad">
              {errors.phone}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="business" className="caption text-fg-2">
            {t("Business or page name", "ব্যবসা বা পেজের নাম")}
          </label>
          <input
            id="business"
            autoComplete="organization"
            value={values.business}
            onChange={set("business")}
            className={cx(field, "mt-2 border-line focus:border-line-strong")}
            placeholder={t("Your brand", "আপনার ব্র্যান্ড")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="caption text-fg-2">
            {t("What do you sell, and what slows you down?", "কী বিক্রি করেন, আর কোথায় সময় নষ্ট হয়?")}
          </label>
          <textarea
            id="message"
            rows={4}
            value={values.message}
            onChange={set("message")}
            className="mt-2 w-full resize-none rounded-xl border border-line bg-ink p-4 text-[16px] text-fg placeholder:text-fg-3 focus:border-line-strong focus:outline-none"
            placeholder={t("We sell clothing on Facebook, around 40 orders a day…", "আমরা Facebook-এ কাপড় বিক্রি করি, দিনে প্রায় ৪০টি অর্ডার…")}
          />
        </div>
      </div>

      {status === "error" && (
        <div className="mt-6 flex gap-3 rounded-xl border border-bad/40 bg-bad/10 p-4 text-[14px] text-fg" role="alert">
          <WarningCircle size={20} className="shrink-0 text-bad" />
          <p>
            {t("We could not send the form just now. Your details are still here, so try again, or ", "এই মুহূর্তে ফর্মটি পাঠানো যায়নি। আপনার তথ্য এখানেই আছে—আবার চেষ্টা করুন, অথবা ")}
            <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {t("send them on WhatsApp", "WhatsApp-এ পাঠান")}
            </a>
            {t(" instead.", "।")}
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-fg px-6 text-[16px] font-medium text-ink transition-[background-color,transform] duration-300 hover:bg-fg/85 active:scale-[0.98] disabled:opacity-60"
        >
          {status === "sending" && <CircleNotch size={18} className="animate-spin" />}
          {status === "sending" ? t("Sending", "পাঠানো হচ্ছে") : t("Request my demo", "ডেমো চাই")}
        </button>
        <p className="caption text-fg-3">{t("We reply within a few working hours. No spam, ever.", "কয়েক কর্মঘণ্টার মধ্যে উত্তর দিই। কোনো স্প্যাম নয়।")}</p>
      </div>
    </form>
  );
}
