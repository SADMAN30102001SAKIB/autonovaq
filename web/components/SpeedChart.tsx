import { tr, type Lang } from "@/lib/i18n";

const MAX = 6500;

export default function SpeedChart({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const rows = [
    { label: t("AutoNovaQ client store", "AutoNovaQ ক্লায়েন্ট স্টোর"), ms: 284, ours: true },
    { label: t("Typical Bangladeshi store, fast", "সাধারণ বাংলাদেশি স্টোর, দ্রুত"), ms: 1100 },
    { label: t("Typical Bangladeshi store, average", "সাধারণ বাংলাদেশি স্টোর, গড়"), ms: 2900 },
    { label: t("Typical Bangladeshi store, slow", "সাধারণ বাংলাদেশি স্টোর, ধীর"), ms: 6200 },
  ];
  return (
    <figure data-reveal className="rounded-2xl border border-line bg-surface p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label text-fg-3">{t("Full page load time", "পুরো পেজ লোড টাইম")}</p>
          <p className="mt-2 font-mono text-[48px] font-medium leading-none tracking-[-0.04em] text-fg md:text-[60px]">
            284<span className="text-[24px] text-fg-3"> ms</span>
          </p>
        </div>
        <p className="caption max-w-[260px] text-fg-3">
          {t(
            "Measured with public speed testing tools. Bangladeshi store figures from our tests shown in the video guide.",
            "পাবলিক স্পিড টেস্ট টুল দিয়ে মাপা। বাংলাদেশি স্টোরের ফলাফল আমাদের ভিডিও গাইডের টেস্ট থেকে।",
          )}
        </p>
      </div>
      <ul className="mt-8 flex flex-col gap-4">
        {rows.map((r, i) => (
          <li key={r.label}>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-[14px]">
              <span className={r.ours ? "font-medium text-fg" : "text-fg-2"}>{r.label}</span>
              <span className={`font-mono ${r.ours ? "text-signal" : "text-fg-3"}`}>{r.ms >= 1000 ? `${(r.ms / 1000).toFixed(1)} s` : `${r.ms} ms`}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-raised">
              <div
                className={`grow-bar h-full rounded-full ${r.ours ? "bg-signal" : "bg-line-strong"}`}
                style={{ width: `${Math.max(4, (r.ms / MAX) * 100)}%`, transitionDelay: `${i * 120}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="caption mt-6 text-fg-3">
        {t("53% of mobile visitors leave when a page takes longer than 3 seconds.", "পেজ লোড হতে ৩ সেকেন্ডের বেশি লাগলে ৫৩% মোবাইল ভিজিটর চলে যায়।")}
      </figcaption>
    </figure>
  );
}
