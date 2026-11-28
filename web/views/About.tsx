import { Lightning, LockKey, Receipt, MapPin, X, Check } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/PageHero";
import TaglineReveal from "@/components/TaglineReveal";
import CTA from "@/components/CTA";
import { Section, SectionHead, Button } from "@/components/ui";
import { LogoMark } from "@/components/Logo";
import { Founders, Partner } from "@/components/Founders";
import { stats, pains } from "@/lib/content";
import { site } from "@/lib/site";
import { L, tr, type Lang } from "@/lib/i18n";

export default function About({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const values = [
    { icon: Lightning, t: t("Speed is respect", "স্পিড মানে সম্মান"), d: t("Every extra second costs a seller real customers. We measure our work in milliseconds.", "প্রতিটি বাড়তি সেকেন্ডে সেলার আসল কাস্টমার হারায়। আমরা কাজ মাপি মিলিসেকেন্ডে।") },
    { icon: LockKey, t: t("Your data is yours", "আপনার ডাটা আপনারই"), d: t("Full export, full ownership, and infrastructure that does not hold your business hostage.", "পুরো এক্সপোর্ট, পুরো মালিকানা, আর এমন ইনফ্রাস্ট্রাকচার যা আপনার ব্যবসাকে আটকে রাখে না।") },
    { icon: Receipt, t: t("Plain prices", "স্বচ্ছ দাম"), d: t("Monthly, one time or per feature, written down before you pay. No surprise server or bandwidth bills.", "মাসিক, এককালীন বা ফিচার অনুযায়ী—টাকা দেওয়ার আগেই লিখিত। হঠাৎ সার্ভার বা ব্যান্ডউইথ বিল নেই।") },
    { icon: MapPin, t: t("Built for Bangladesh", "বাংলাদেশের জন্য তৈরি"), d: t("Bangla speaking AI, local couriers, bKash and Nagad, Mushak ready invoices and our holiday calendar.", "বাংলা বলা AI, দেশি কুরিয়ার, bKash ও নগদ, মূসক-রেডি ইনভয়েস আর আমাদের ছুটির ক্যালেন্ডার।") },
  ];

  return (
    <>
      <PageHero
        label={t("About AutoNovaQ", "AutoNovaQ সম্পর্কে")}
        title={t("Enterprise infrastructure, priced for the brands that need it most", "বড় কোম্পানির ইনফ্রাস্ট্রাকচার, যাদের সবচেয়ে বেশি দরকার তাদের সাধ্যের দামে")}
        sub={t(
          "Good Bangladeshi brands lose hours every day to Excel, courier portals and slow websites. Big companies solve this with expensive engineering teams. AutoNovaQ solves it for everyone.",
          "ভালো বাংলাদেশি ব্র্যান্ডগুলো প্রতিদিন Excel, কুরিয়ার পোর্টাল আর স্লো ওয়েবসাইটে ঘণ্টার পর ঘণ্টা হারায়। বড় কোম্পানি এর সমাধান করে দামি ইঞ্জিনিয়ারিং টিম দিয়ে। AutoNovaQ সমাধান দেয় সবার জন্য।",
        )}
        aside={
          <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center overflow-hidden rounded-[32px] border border-line bg-surface">
            <div className="scanbands absolute inset-x-[20%] inset-y-0" />
            <div className="scanlines relative">
              <LogoMark size={220} className="h-[220px] w-auto" />
            </div>
            <p className="absolute bottom-6 left-0 right-0 text-center font-mono text-[12px] tracking-[0.3em] text-fg-3">AUTONOVAQ</p>
          </div>
        }
      >
        <Button href={L(lang, "/contact/")} arrow>
          {t("Talk to the team", "টিমের সাথে কথা বলুন")}
        </Button>
      </PageHero>

      <Section>
        <dl data-reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label.en} className="flex flex-col-reverse bg-ink p-6 md:p-8">
              <dt className="mt-2 text-[14px] text-fg-3">{s.label[lang]}</dt>
              <dd className="text-[36px] font-semibold leading-none tracking-[-0.04em] text-fg md:text-[48px]">
                {s.value}
                {s.unit[lang] && <span className="ml-1 text-[20px] text-fg-3">{s.unit[lang]}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHead
          label={t("Why we built it", "কেন তৈরি করেছি")}
          title={t("The daily busywork, gone", "প্রতিদিনের ঝামেলা, শেষ")}
          sub={t("Most online sellers lose hours to the same six problems. Each one has a fix built into AutoNovaQ.", "বেশিরভাগ অনলাইন সেলার একই ছয়টি সমস্যায় প্রতিদিন ঘণ্টার পর ঘণ্টা হারান। AutoNovaQ-এ প্রতিটির সমাধান বিল্ট-ইন।")}
        />
        <div data-reveal className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {pains.map((p) => (
            <div key={p.title.en} className="flex flex-col gap-6 bg-ink p-6 md:p-8">
              <p className="flex gap-3 text-[16px] text-fg-3">
                <X size={18} weight="bold" className="mt-0.5 shrink-0 text-bad" />
                <span className="line-through decoration-line-strong">{p.title[lang]}</span>
              </p>
              <p className="flex gap-3 text-[18px] font-medium leading-snug text-fg">
                <Check size={20} weight="bold" className="mt-0.5 shrink-0 text-signal" />
                {p.fix[lang]}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <TaglineReveal
        label={t("Our mission", "আমাদের লক্ষ্য")}
        text={t(
          "Give every Bangladeshi seller the speed, automation and intelligence that used to belong only to companies with a full engineering team.",
          "প্রতিটি বাংলাদেশি সেলারের হাতে সেই স্পিড, অটোমেশন আর বুদ্ধিমত্তা তুলে দেওয়া, যা এতদিন শুধু পুরো ইঞ্জিনিয়ারিং টিমওয়ালা কোম্পানির ছিল।",
        )}
      />

      <Section>
        <SectionHead label={t("What we stand for", "আমরা যা বিশ্বাস করি")} title={t("Four promises we build around", "চারটি প্রতিশ্রুতি")} />
        <div className="grid gap-4 md:grid-cols-2">
          {values.map((v, i) => {
            const I = v.icon;
            return (
              <article key={v.t} data-reveal style={{ ["--d" as string]: i % 2 }} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
                <I size={24} className="text-signal" />
                <h3 className="title-1 mt-6 text-fg">{v.t}</h3>
                <p className="body-2 mt-2 text-fg-2">{v.d}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="founders">
        <SectionHead
          label={t("Founders", "প্রতিষ্ঠাতা")}
          title={t("The two founders behind AutoNovaQ", "আমাদের প্রতিষ্ঠাতা দ্বয়")}
          sub={t(
            "The visionaries and engineering team behind AutoNovaQ's automation ecosystem and high scale digital solutions.",
            "AutoNovaQ-এর অটোমেশন ইকোসিস্টেম ও হাই-স্কেল ডিজিটাল সলিউশনের পেছনের স্বপ্নদ্রষ্টা ও কারিগরি দল।",
          )}
        />
        <Founders lang={lang} />
      </Section>

      <Section id="partner">
        <Partner lang={lang} />
      </Section>

      <Section>
        <div data-reveal className="grid items-center gap-8 rounded-3xl border border-line bg-surface p-6 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <h2 className="heading-3 text-fg">{t("Based in Rajshahi, serving brands across Bangladesh", "রাজশাহী থেকে, সারা বাংলাদেশের ব্র্যান্ডের পাশে")}</h2>
            <p className="body-2 mt-3 max-w-[620px] text-fg-2">
              {t(
                `Our team works from ${site.address.en}. Setup, training and support happen over WhatsApp, phone and video, wherever your business is.`,
                `আমাদের টিম কাজ করে ${site.address.bn} থেকে। আপনার ব্যবসা যেখানেই হোক, সেটআপ, ট্রেনিং ও সাপোর্ট হয় WhatsApp, ফোন আর ভিডিওতে।`,
              )}
            </p>
          </div>
          <Button href={site.whatsapp} variant="secondary" arrow>
            {t("Say hello on WhatsApp", "WhatsApp-এ হ্যালো বলুন")}
          </Button>
        </div>
      </Section>

      <CTA lang={lang} />
    </>
  );
}
