import { LinkedinLogo, FacebookLogo, Globe, Phone, Check, Handshake, Compass, TrendUp, Rocket, Target } from "@phosphor-icons/react/dist/ssr";
import type { Lang, T } from "@/lib/i18n";

type Founder = {
  initials: string;
  name: T;
  role: T;
  title: T;
  tags: T[];
  bio: T;
  points: T[];
  links: { kind: "linkedin" | "facebook" | "web" | "phone"; label: T; href: string }[];
};

const FOUNDERS: Founder[] = [
  {
    initials: "SS",
    name: { en: "Sadman Sakib", bn: "সাদমান সাকিব" },
    role: { en: "Co-founder, AutoNovaQ", bn: "সহ-প্রতিষ্ঠাতা, AutoNovaQ" },
    title: { en: "Senior Software Engineer and Technical Lead", bn: "সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার ও টেকনিক্যাল লিড" },
    tags: [
      { en: "RUET CSE", bn: "রুয়েট সিএসই" },
      { en: "CTO @ Zargon", bn: "সিটিও @ জারগন" },
      { en: "CTO @ MasterStitch", bn: "সিটিও @ মাস্টারস্টিচ" },
      { en: "Nexus Future Fund", bn: "নেক্সাস ফিউচার ফান্ড" },
    ],
    bio: {
      en: "Sadman Sakib is a Senior Software Engineer and Technical Lead at Hexa Agencies Limited, where he holds CTO level leadership roles across several of its companies, including Zargon and MasterStitch. With deep expertise in software architecture, product development and technical leadership, he drives innovation and builds scalable technology solutions.",
      bn: "সাদমান সাকিব হেক্সা এজেন্সিজ লিমিটেডের একজন সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার এবং টেকনিক্যাল লিড। তিনি হেক্সা এজেন্সিজের অধীনস্থ একাধিক কোম্পানি যেমন জারগন (Zargon) এবং মাস্টারস্টিচ (MasterStitch)-এ সিটিও (CTO) পর্যায়ের নেতৃত্বমূলক ভূমিকা পালন করছেন। সফটওয়্যার আর্কিটেকচার, প্রোডাক্ট ডেভেলপমেন্ট এবং টেকনিক্যাল লিডারশিপে তার সুগভীর দক্ষতা দিয়ে তিনি উদ্ভাবন এবং স্কেলেবল প্রযুক্তিগত সলিউশন পরিচালনায় অগ্রণী ভূমিকা রাখছেন।",
    },
    points: [
      { en: "RUET CSE, 21 to 22 batch", bn: "রুয়েট সিএসই ২১-২২ ব্যাচ" },
      { en: "Co-founder of AutoNovaQ", bn: "AutoNovaQ-এর সহ-প্রতিষ্ঠাতা" },
      { en: "Co-founder of Nexus Future Fund", bn: "Nexus Future Fund-এর সহ-প্রতিষ্ঠাতা" },
      { en: "Senior Software Engineer and Technical Lead, Hexa Agencies Limited", bn: "হেক্সা এজেন্সিজ লিমিটেডের সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার ও টেকনিক্যাল লিড" },
    ],
    links: [
      { kind: "linkedin", label: { en: "LinkedIn", bn: "LinkedIn" }, href: "https://www.linkedin.com/in/sadmansakib30102001/" },
      { kind: "web", label: { en: "Portfolio", bn: "পোর্টফোলিও" }, href: "https://sadman.me/" },
      { kind: "phone", label: { en: "01764789457", bn: "01764789457" }, href: "tel:01764789457" },
    ],
  },
  {
    initials: "WM",
    name: { en: "MD Wariul Mohaimin", bn: "মো. ওয়ারিউল মোহাইমিন" },
    role: { en: "Co-founder, AutoNovaQ", bn: "সহ-প্রতিষ্ঠাতা, AutoNovaQ" },
    title: { en: "Senior Software Engineer and Technical Lead", bn: "সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার ও টেকনিক্যাল লিড" },
    tags: [
      { en: "RUET CSE", bn: "রুয়েট সিএসই" },
      { en: "CTO @ Zargon", bn: "সিটিও @ জারগন" },
      { en: "CTO @ MasterStitch", bn: "সিটিও @ মাস্টারস্টিচ" },
      { en: "SaaS Architect", bn: "স্যাস আর্কিটেক্ট" },
    ],
    bio: {
      en: "MD Wariul Mohaimin is a Senior Software Engineer and Technical Lead at Hexa Agencies Limited, contributing to the development of several technology driven brands and platforms in the group. He holds CTO level leadership roles at companies such as Zargon and MasterStitch. Driven by a love for scalable systems, modern web technology and digital innovation, he focuses on building impactful software products and long term technology growth.",
      bn: "মো. ওয়ারিউল মোহাইমিন হেক্সা এজেন্সিজ লিমিটেডের একজন সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার এবং টেকনিক্যাল লিড, যেখানে তিনি প্রতিষ্ঠানের অধীনে থাকা একাধিক প্রযুক্তি-চালিত ব্র্যান্ড এবং প্ল্যাটফর্মের উন্নয়নে অবদান রাখছেন। তিনি হেক্সা এজেন্সিজের অধীনে থাকা বেশ কয়েকটি কোম্পানিতে (যেমন জারগন এবং মাস্টারস্টিচ) সিটিও (CTO) স্তরের নেতৃত্বমূলক ভূমিকা পালন করছেন। স্কেলেবল সিস্টেম, আধুনিক ওয়েব প্রযুক্তি এবং ডিজিটাল উদ্ভাবনের প্রতি ভালোবাসার কারণে তিনি প্রধানত প্রভাবশালী সফটওয়্যার প্রোডাক্ট এবং দীর্ঘমেয়াদী প্রযুক্তির প্রসারে মনোনিবেশ করে থাকেন।",
    },
    points: [
      { en: "RUET CSE, 21 to 22 batch", bn: "রুয়েট সিএসই ২১-২২ ব্যাচ" },
      { en: "Co-founder of AutoNovaQ", bn: "AutoNovaQ-এর সহ-প্রতিষ্ঠাতা" },
      { en: "Senior Software Engineer and Technical Lead, Hexa Agencies Limited", bn: "হেক্সা এজেন্সিজ লিমিটেডের সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার ও টেকনিক্যাল লিড" },
    ],
    links: [
      { kind: "linkedin", label: { en: "LinkedIn", bn: "LinkedIn" }, href: "https://www.linkedin.com/in/wariul-mohaimin-743899293/" },
      { kind: "facebook", label: { en: "Facebook", bn: "Facebook" }, href: "https://www.facebook.com/md.wariul.mohaimin" },
      { kind: "phone", label: { en: "01751154790", bn: "01751154790" }, href: "tel:01751154790" },
    ],
  },
];

const ICON = { linkedin: LinkedinLogo, facebook: FacebookLogo, web: Globe, phone: Phone };

export function Founders({ lang }: { lang: Lang }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {FOUNDERS.map((f, i) => (
        <article key={f.initials} data-reveal style={{ ["--d" as string]: i }} className="flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8">
          <div className="flex items-center gap-4">
            <span className="force-dark flex size-16 shrink-0 items-center justify-center rounded-2xl text-[22px] font-semibold text-white" style={{ background: "radial-gradient(circle at 30% 20%, #e8694c, #5e1d13 70%)" }}>
              {f.initials}
            </span>
            <div className="min-w-0">
              <h3 className="title-1 text-fg">{f.name[lang]}</h3>
              <p className="text-[14px] text-signal">{f.role[lang]}</p>
              <p className="text-[13px] text-fg-3">{f.title[lang]}</p>
            </div>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {f.tags.map((tg) => (
              <li key={tg.en} className="rounded-full border border-line px-3 py-1 text-[12px] text-fg-2">
                {tg[lang]}
              </li>
            ))}
          </ul>
          <p className="body-2 mt-6 text-fg-2">{f.bio[lang]}</p>
          <ul className="mt-6 flex flex-col gap-2">
            {f.points.map((p) => (
              <li key={p.en} className="flex gap-2 text-[14px] text-fg">
                <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {p[lang]}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            {f.links.map((l) => {
              const I = ICON[l.kind];
              return (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[13px] font-medium text-fg-2 transition-colors duration-300 hover:border-line-strong hover:text-fg"
                >
                  <I size={16} /> {l.label[lang]}
                </a>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Partner({ lang }: { lang: Lang }) {
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const pillars = [
    { I: Target, k: t("Branding and positioning", "ব্র্যান্ডিং ও পজিশনিং") },
    { I: TrendUp, k: t("Business growth", "ব্যবসায়িক প্রবৃদ্ধি") },
    { I: Rocket, k: t("Digital expansion", "ডিজিটাল সম্প্রসারণ") },
    { I: Compass, k: t("Operational strategy", "কার্যপ্রণালীগত কৌশল") },
  ];
  return (
    <div data-reveal className="grid gap-8 rounded-3xl border border-line-strong bg-raised p-6 md:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
      <div>
        <p className="label inline-flex items-center gap-2 text-signal">
          <Handshake size={14} weight="bold" /> {t("Strategic and marketing partner", "স্ট্র্যাটেজিক ও মার্কেটিং পার্টনার")}
        </p>
        <h3 className="heading-3 mt-4 text-fg">{t("Hexa Agencies Limited", "হেক্সা এজেন্সিজ লিমিটেড")}</h3>
        <p className="body-2 mt-4 text-fg-2">
          {t(
            "Hexa Agencies Limited is AutoNovaQ's strategic and marketing partner, supporting branding, business growth, digital expansion and operational strategy. Through its ecosystem of innovative companies and technology focused ventures, Hexa Agencies contributes directly to AutoNovaQ's long term goals and growth.",
            "হেক্সা এজেন্সিজ লিমিটেড হলো AutoNovaQ-এর স্ট্র্যাটেজিক ও মার্কেটিং পার্টনার, যা ব্র্যান্ডিং, ব্যবসায়িক প্রবৃদ্ধি, ডিজিটাল সম্প্রসারণ এবং কার্যপ্রণালীগত কৌশল তৈরিতে সহযোগিতা করে। এর উদ্ভাবনী কোম্পানি এবং প্রযুক্তি-কেন্দ্রিক উদ্যোগগুলোর ইকোসিস্টেমের মাধ্যমে হেক্সা এজেন্সিজ AutoNovaQ-এর দীর্ঘমেয়াদী লক্ষ্য ও প্রবৃদ্ধিতে সরাসরি অবদান রাখছে।",
          )}
        </p>
        <blockquote className="mt-6 border-l-2 border-signal pl-4 text-[16px] leading-relaxed text-fg">
          {t(
            "Together, we want to build innovative digital products that strengthen businesses through technology and shape the future.",
            "একসাথে কাজ করার মাধ্যমে আমরা এমন সব উদ্ভাবনী ডিজিটাল প্রোডাক্ট তৈরি করতে চাই যা প্রযুক্তির মাধ্যমে ব্যবসাকে শক্তিশালী করে এবং ভবিষ্যতের রূপ দেয়।",
          )}
        </blockquote>
      </div>
      <ul className="grid content-center gap-3 sm:grid-cols-2">
        {pillars.map(({ I, k }) => (
          <li key={k} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-signal/15 text-signal">
              <I size={18} weight="bold" />
            </span>
            <span className="text-[14px] font-medium text-fg">{k}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
