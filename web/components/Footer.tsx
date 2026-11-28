"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FacebookLogo, YoutubeLogo, LinkedinLogo, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { footerNav, site } from "@/lib/site";
import { L, langFromPath } from "@/lib/i18n";
import { Container } from "./ui";
import { LogoMark } from "./Logo";

const socials = [
  { label: "Facebook", href: site.social.facebook, Icon: FacebookLogo },
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeLogo },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinLogo },
  { label: "WhatsApp", href: site.social.whatsapp, Icon: WhatsappLogo },
];

export default function Footer() {
  const lang = langFromPath(usePathname() || "/");
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  return (
    <footer className="border-t border-line-soft pb-8 pt-16 md:pt-24">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-[360px]">
            <Link href={L(lang, "/")} className="inline-flex items-center gap-3" aria-label="AutoNovaQ home">
              <LogoMark size={32} />
              <span className="text-[20px] font-semibold tracking-[-0.02em]">AutoNovaQ</span>
            </Link>
            <p className="body-3 mt-4 text-fg-2">
              {t(
                "One platform for your store, operations and growth. Serverless on Cloudflare's edge, with AI built in. Made in Rajshahi, Bangladesh.",
                "স্টোর, অপারেশন আর গ্রোথ—সব এক প্ল্যাটফর্মে। Cloudflare-এর সার্ভারলেস এজে, AI বিল্ট-ইন। রাজশাহী, বাংলাদেশে তৈরি।",
              )}
            </p>
            <ul className="body-3 mt-6 flex flex-col gap-2">
              <li>
                <a className="text-fg-2 transition-colors duration-300 hover:text-fg" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
              <li>
                <a className="break-all text-fg-2 transition-colors duration-300 hover:text-fg" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li className="text-fg-3">{site.address[lang]}</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title.en} aria-label={col.title[lang]}>
              <h2 className="label text-fg-3">{col.title[lang]}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={L(lang, l.href)} className="body-3 text-fg-2 transition-colors duration-300 hover:text-fg">
                      {l.label[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-line-soft pt-8 md:flex-row md:items-center md:justify-between">
          <p className="caption text-fg-3">
            © {new Date().getFullYear()} AutoNovaQ. {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <ul className="flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg-2 transition-colors duration-300 hover:border-line-strong hover:text-fg"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
