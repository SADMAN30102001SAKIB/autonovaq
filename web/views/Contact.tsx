import { WhatsappLogo, Phone, EnvelopeSimple, MapPin, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ContactForm from "@/components/ContactForm";
import { Container, Label } from "@/components/ui";
import { site } from "@/lib/site";
import { tr, type Lang } from "@/lib/i18n";

export default function Contact({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const channels = [
    { icon: WhatsappLogo, label: "WhatsApp", value: site.phone, href: site.whatsapp, note: t("Fastest reply", "সবচেয়ে দ্রুত উত্তর") },
    { icon: Phone, label: t("Phone", "ফোন"), value: site.phone, href: site.phoneHref, note: t("10 AM to 8 PM", "সকাল ১০টা থেকে রাত ৮টা") },
    { icon: EnvelopeSimple, label: t("Email", "ইমেইল"), value: site.email, href: `mailto:${site.email}`, note: t("For documents and quotes", "ডকুমেন্ট ও কোটেশনের জন্য") },
  ];
  return (
    <section className="pb-16 pt-32 md:pb-24 md:pt-40">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="min-w-0">
            <Label className="type-in mb-6">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden /> {t("Contact", "যোগাযোগ")}
            </Label>
            <h1 className="heading-1 type-in text-sheen [animation-delay:80ms]">{t("Book a free demo", "ফ্রি ডেমো বুক করুন")}</h1>
            <p className="body-1 type-in mt-6 max-w-[520px] text-fg-2 [animation-delay:160ms]">
              {t(
                "Tell us a little about your business. We will show you AutoNovaQ running on real orders in about 15 minutes, and set up a seven day trial store if you want one.",
                "আপনার ব্যবসা সম্পর্কে একটু জানান। প্রায় ১৫ মিনিটে আসল অর্ডারে AutoNovaQ চালিয়ে দেখাব, চাইলে ৭ দিনের ট্রায়াল স্টোরও সেটআপ করে দেব।",
              )}
            </p>

            <ul className="type-in mt-10 flex flex-col gap-3 [animation-delay:240ms]">
              {channels.map((c) => {
                const I = c.icon;
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors duration-300 hover:border-line-strong hover:bg-raised"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-elevated text-fg">
                        <I size={20} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12px] text-fg-3">
                          {c.label} · {c.note}
                        </span>
                        <span className="block truncate text-[16px] font-medium text-fg">{c.value}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-fg-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                );
              })}
              <li className="flex items-center gap-4 p-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line text-fg-3">
                  <MapPin size={20} />
                </span>
                <span>
                  <span className="block text-[12px] text-fg-3">{t("Office", "অফিস")}</span>
                  <span className="block text-[16px] text-fg-2">{site.address[lang]}</span>
                </span>
              </li>
            </ul>
          </div>
          <div className="type-in min-w-0 [animation-delay:200ms]">
            <ContactForm lang={lang} />
          </div>
        </div>
      </Container>
    </section>
  );
}
