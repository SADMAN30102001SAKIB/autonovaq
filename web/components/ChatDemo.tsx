"use client";

import { useEffect, useRef, useState } from "react";
import { ImageSquare, Robot, CheckCircle, MessengerLogo } from "@phosphor-icons/react/dist/ssr";

type Msg =
  | { from: "user"; text?: string; photo?: boolean }
  | { from: "ai"; text: string; product?: boolean }
  | { from: "system"; text: string };

const SCRIPTS: Record<"en" | "bn", Msg[]> = {
  en: [
    { from: "user", photo: true, text: "Do you have this panjabi? Size M" },
    { from: "system", text: "Photo read · matched 1 product in 1.4 s" },
    { from: "ai", text: "Yes! This is our Olive Linen Panjabi, and size M is in stock.", product: true },
    { from: "user", text: "Dhaka delivery charge koto?" },
    { from: "ai", text: "Inside Dhaka ৳60, delivered in 1 to 2 days. Shall I place the order to your saved address in Mirpur 10?" },
    { from: "user", text: "Yes please" },
    { from: "system", text: "Order #AN‑4822 created · Pathao booked · SMS sent" },
  ],
  bn: [
    { from: "user", photo: true, text: "এই পাঞ্জাবিটা আছে? M সাইজ" },
    { from: "system", text: "ছবি পড়া হয়েছে · ১.৪ সেকেন্ডে ১টি প্রোডাক্ট মিলেছে" },
    { from: "ai", text: "জি আছে! এটা আমাদের অলিভ লিনেন পাঞ্জাবি, M সাইজ স্টকে আছে।", product: true },
    { from: "user", text: "ঢাকায় ডেলিভারি চার্জ কত?" },
    { from: "ai", text: "ঢাকার ভেতরে ৳৬০, ১-২ দিনে ডেলিভারি। আপনার সেভ করা মিরপুর ১০-এর ঠিকানায় অর্ডারটা করে দেব?" },
    { from: "user", text: "জি, করে দিন" },
    { from: "system", text: "অর্ডার #AN‑4822 তৈরি · Pathao বুকড · SMS গেছে" },
  ],
};

export default function ChatDemo({ lang = "en", compact = false }: { lang?: "en" | "bn"; compact?: boolean }) {
  const SCRIPT = SCRIPTS[lang];
  const tx = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(SCRIPT.length);
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    if (count < SCRIPT.length) {
      const next = SCRIPT[count];
      if (next.from === "ai") {
        setTyping(true);
        t = setTimeout(() => {
          setTyping(false);
          setCount((c) => c + 1);
        }, 1300);
      } else {
        t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : 1100);
      }
    } else {
      t = setTimeout(() => setCount(0), 5000);
    }
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, visible]);

  useEffect(() => {
    const l = listRef.current;
    if (l) l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [count, typing]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line-soft px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-fg text-ink">
          <Robot size={18} weight="fill" />
        </span>
        <div className="min-w-0">
          <p className="text-[14px] font-medium text-fg">{tx("Store AI agent", "স্টোর AI এজেন্ট")}</p>
          <p className="flex items-center gap-1.5 text-[12px] text-fg-3">
            <span className="size-1.5 rounded-full bg-ok" /> {tx("Replying on Messenger and website", "Messenger ও ওয়েবসাইটে রিপ্লাই দিচ্ছে")}
          </p>
        </div>
        <MessengerLogo size={20} className="ml-auto text-fg-3" />
      </div>

      <div ref={listRef} className={`no-scrollbar flex flex-col gap-3 overflow-y-auto p-4 ${compact ? "h-[300px] lg:h-[560px]" : "h-[380px]"}`} aria-live="polite">
        {SCRIPT.slice(0, count).map((m, i) => {
          if (m.from === "system") {
            return (
              <div key={i} className="type-in mx-auto flex items-center gap-1.5 rounded-full border border-line-soft px-3 py-1 font-mono text-[11px] text-fg-3">
                <CheckCircle size={12} weight="fill" className="text-signal" /> {m.text}
              </div>
            );
          }
          if (m.from === "user") {
            return (
              <div key={i} className="type-in ml-auto flex max-w-[78%] flex-col items-end gap-1.5">
                {m.photo && (
                  <div className="relative flex aspect-[4/5] w-32 items-center justify-center overflow-hidden rounded-2xl border border-line bg-elevated text-fg-3">
                    <ImageSquare size={28} />
                    <span className="absolute bottom-2 left-2 font-mono text-[10px]">IMG_2041.jpg</span>
                  </div>
                )}
                {m.text && <p className="rounded-2xl rounded-br-md bg-fg px-3 py-2 text-[14px] text-ink">{m.text}</p>}
              </div>
            );
          }
          return (
            <div key={i} className="type-in flex max-w-[86%] flex-col gap-1.5">
              <p className="rounded-2xl rounded-bl-md bg-elevated px-3 py-2 text-[14px] text-fg">{m.text}</p>
              {m.product && (
                <div className="flex items-center gap-3 rounded-2xl border border-line bg-raised p-2 pr-4">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-elevated text-fg-3">
                    <ImageSquare size={18} />
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-fg">{tx("Olive Linen Panjabi", "অলিভ লিনেন পাঞ্জাবি")}</p>
                    <p className="font-mono text-[11px] text-fg-3">৳2,350 · M · L · XL</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {typing && (
          <div className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-elevated px-3 py-3" aria-label={tx("AI is typing", "AI লিখছে")}>
            {[0, 1, 2].map((d) => (
              <span key={d} className="size-1.5 animate-bounce rounded-full bg-fg-2" style={{ animationDelay: `${d * 120}ms` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
