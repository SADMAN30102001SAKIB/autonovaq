import { CheckCircle, PauseCircle, ImageSquare, Lightning } from "@phosphor-icons/react/dist/ssr";
import { tr, type Lang } from "@/lib/i18n";

function Chip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`absolute rounded-2xl border border-line bg-raised/95 p-3 shadow-[var(--shadow)] backdrop-blur-md md:p-4 ${className ?? ""}`}>
      {children}
    </div>
  );
}

export default function HeroVisual({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px]" aria-hidden>
      {/* stage */}
      <div className="absolute inset-[6%] overflow-hidden rounded-[32px] border border-line bg-surface">
        <div className="dotgrid absolute inset-0 opacity-60" />
        {/* horizontal scan bands echo the brand artwork */}
        <div className="scanbands absolute inset-x-[18%] inset-y-0 opacity-70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[46%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/mark-720.webp" alt="" width={720} height={772} fetchPriority="high" className="mark scanlines relative block h-auto w-full" />
            {/* light sweep clipped to the mark */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                WebkitMaskImage: "url(/brand/mark-720.webp)",
                maskImage: "url(/brand/mark-720.webp)",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
              }}
            >
              <div className="scan-sweep absolute inset-x-0 h-1/3 bg-[linear-gradient(180deg,transparent,var(--signal),transparent)] opacity-90" />
            </div>
          </div>
        </div>
      </div>

      {/* floating product moments */}
      <Chip className="float-a left-0 top-[10%] w-[58%] sm:w-[52%]">
        <div className="flex items-start gap-3">
          <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-ok" />
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-fg md:text-[14px]">{t("Order #AN‑4821 booked", "অর্ডার #AN‑4821 বুকড")}</p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-fg-3 md:text-[12px]">{t("Pathao · ৳2,350 · SMS sent", "Pathao · ৳2,350 · SMS গেছে")}</p>
          </div>
        </div>
      </Chip>

      <Chip className="float-b right-0 top-[38%] w-[54%] sm:w-[48%]">
        <div className="flex items-start gap-3">
          <PauseCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-warn" />
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-fg md:text-[14px]">{t("2 ads paused", "২টি অ্যাড বন্ধ")}</p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-fg-3 md:text-[12px]">{t("Stock hit 0 · 03:07 AM", "স্টক ০ · রাত ৩:০৭")}</p>
          </div>
        </div>
      </Chip>

      <Chip className="float-b bottom-[8%] left-[2%] w-[62%] sm:w-[56%]">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-elevated text-fg-2">
            <ImageSquare size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-fg md:text-[14px]">{t("Photo matched in 1.4 s", "১.৪ সেকেন্ডে ছবি মিলেছে")}</p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-fg-3 md:text-[12px]">{t("Linen Panjabi · Olive · M", "লিনেন পাঞ্জাবি · অলিভ · M")}</p>
          </div>
        </div>
      </Chip>

      <Chip className="float-a bottom-[24%] right-[4%] hidden sm:block">
        <div className="flex items-center gap-2">
          <Lightning size={16} weight="fill" className="text-signal" />
          <span className="font-mono text-[12px] text-fg">284 ms</span>
          <span className="font-mono text-[12px] text-fg-3">{t("Dhaka edge", "ঢাকা এজ")}</span>
        </div>
      </Chip>
    </div>
  );
}
