import { Button, Container } from "./ui";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";
import { L, tr, type Lang } from "@/lib/i18n";

export default function CTA({ lang, title, sub }: { lang: Lang; title?: string; sub?: string }) {
  const t = tr(lang);
  return (
    <section className="border-t border-line-soft py-16 md:py-24">
      <Container>
        <div data-reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 text-center md:px-16 md:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]">
            <div className="scanlines">
              <LogoMark size={520} className="h-[520px] w-auto" />
            </div>
          </div>
          <div className="relative mx-auto max-w-[680px]">
            <h2 className="heading-1 text-sheen">{title ?? t("Put your business on autopilot this week", "এই সপ্তাহেই ব্যবসাকে অটোপাইলটে দিন")}</h2>
            <p className="body-1 mx-auto mt-6 max-w-[560px] text-fg-2">
              {sub ?? t("Book a free demo and we will set up a seven day trial store for you. No card, no commitment.", "ফ্রি ডেমো বুক করুন, আমরা আপনার জন্য ৭ দিনের ট্রায়াল স্টোর সেটআপ করে দেব। কোনো কার্ড বা বাধ্যবাধকতা নেই।")}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={L(lang, "/contact/")} arrow>
                {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
              </Button>
              <Button href={site.whatsapp} variant="secondary">
                {t("Chat on WhatsApp", "WhatsApp-এ চ্যাট করুন")}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
