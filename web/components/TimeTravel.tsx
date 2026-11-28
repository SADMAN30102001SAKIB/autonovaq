"use client";

import { useMemo, useState } from "react";
import { ArrowCounterClockwise, CheckCircle, Trash } from "@phosphor-icons/react/dist/ssr";

// Demo window: 22 Nov 00:00 → 29 Nov 01:00 (local display only)
const START = Date.UTC(2026, 10, 22, 0, 0, 0);
const END = Date.UTC(2026, 10, 29, 1, 0, 0);

const ORDERS = [
  { id: "#AN‑4790", who: "Nusrat J.", amt: "৳1,850", created: Date.UTC(2026, 10, 22, 9, 12), deleted: null as number | null },
  { id: "#AN‑4803", who: "Rafiq H.", amt: "৳3,420", created: Date.UTC(2026, 10, 23, 18, 40), deleted: Date.UTC(2026, 10, 24, 2, 14, 9) },
  { id: "#AN‑4811", who: "Mim A.", amt: "৳990", created: Date.UTC(2026, 10, 25, 11, 5), deleted: Date.UTC(2026, 10, 27, 16, 2) },
  { id: "#AN‑4821", who: "Sabbir K.", amt: "৳2,350", created: Date.UTC(2026, 10, 28, 21, 30), deleted: null },
];

const fmt = (t: number) => {
  const d = new Date(t);
  const mon = d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" });
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getUTCDate())} ${mon} · ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`;
};

export default function TimeTravel({ compact = false, lang = "en" }: { compact?: boolean; lang?: "en" | "bn" }) {
  const tx = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const [v, setV] = useState(1000);
  const [restored, setRestored] = useState<number | null>(null);
  const t = useMemo(() => Math.round(START + ((END - START) * v) / 1000), [v]);
  const isNow = v >= 1000;

  const rows = ORDERS.filter((o) => o.created <= t).map((o) => ({
    ...o,
    gone: o.deleted !== null && o.deleted <= t,
  }));

  return (
    <div className="rounded-xl border border-line-soft bg-ink p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="label text-fg-3">{tx("Restore point", "রিস্টোর পয়েন্ট")}</span>
        <span className="font-mono text-[12px] text-signal">{isNow ? tx("Now", "এখন") : fmt(t)}</span>
      </div>

      <div className="relative mt-4">
        <input
          type="range"
          min={0}
          max={1000}
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            setRestored(null);
          }}
          aria-label={tx("Choose a point in time to restore", "রিস্টোর করার সময় বেছে নিন")}
          className="tt-range w-full"
        />
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-3">
          <span>22 Nov</span>
          <span>25 Nov</span>
          <span>{tx("Now", "এখন")}</span>
        </div>
      </div>

      <ul className={`mt-4 flex flex-col gap-1.5 ${compact ? "" : "min-h-[164px]"}`}>
        {rows.map((o) => (
          <li
            key={o.id}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[12px] transition-colors duration-300 ${
              o.gone ? "bg-surface/40 text-fg-3" : "bg-surface text-fg"
            }`}
          >
            <span className="font-mono">{o.id}</span>
            <span className={`truncate ${o.gone ? "line-through" : "text-fg-2"}`}>{o.who}</span>
            <span className="ml-auto font-mono">{o.amt}</span>
            {o.gone && <Trash size={14} className="shrink-0 text-bad" aria-label={tx("deleted", "ডিলিটেড")} />}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[12px] text-fg-3" aria-live="polite">
          {restored !== null ? (
            <span className="inline-flex items-center gap-1.5 text-ok">
              <CheckCircle size={14} weight="fill" /> {tx("Restored to", "রিস্টোর হলো")} {fmt(restored)}
            </span>
          ) : isNow ? (
            tx("Drag back in time", "পেছনে টেনে সময়ে ফিরে যান")
          ) : (
            `${ORDERS.filter((o) => o.created <= t && !(o.deleted !== null && o.deleted <= t)).length} ${tx("orders exist at this second", "টি অর্ডার এই মুহূর্তে আছে")}`
          )}
        </p>
        <button
          type="button"
          disabled={isNow}
          onClick={() => setRestored(t)}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-fg px-3 text-[12px] font-medium text-ink transition-[opacity,transform] duration-300 active:scale-[0.98] disabled:opacity-30"
        >
          <ArrowCounterClockwise size={14} weight="bold" /> {tx("Restore", "রিস্টোর")}
        </button>
      </div>
    </div>
  );
}
