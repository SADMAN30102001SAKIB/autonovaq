import type { T } from "./i18n";

export const site = {
  name: "AutoNovaQ",
  url: "https://autonovaq.com",
  description:
    "AutoNovaQ runs your store, inventory, couriers, Facebook ads, accounting, HRM, CRM and AI customer replies from one platform on Cloudflare's serverless edge. Built for Bangladeshi brands.",
  descriptionBn:
    "স্টোর, ইনভেন্টরি, কুরিয়ার, Facebook অ্যাড, অ্যাকাউন্টিং, HRM, CRM আর AI কাস্টমার রিপ্লাই—সব এক প্ল্যাটফর্মে, Cloudflare-এর সার্ভারলেস এজে। বাংলাদেশি ব্র্যান্ডের জন্য তৈরি।",
  phone: "+880 1648-234724",
  phoneHref: "tel:+8801648234724",
  whatsapp: "https://wa.me/8801648234724",
  email: "sadman30102001sakib@gmail.com",
  address: { en: "Talaimari, Rajshahi, Bangladesh", bn: "তালাইমারি, রাজশাহী, বাংলাদেশ" } as T,
  social: {
    facebook: "https://www.facebook.com/autonovaq",
    youtube: "https://www.youtube.com/@autonovaq",
    linkedin: "https://www.linkedin.com/in/sadmansakib30102001",
    whatsapp: "https://wa.me/8801648234724",
  },
};

export type NavItem = { label: T; href: string; note?: T };

export const primaryNav: NavItem[] = [
  { label: { en: "Features", bn: "ফিচার" }, href: "/features/" },
  { label: { en: "AI", bn: "AI" }, href: "/ai/" },
  { label: { en: "Modules", bn: "মডিউল" }, href: "/modules/" },
  { label: { en: "Pricing", bn: "মূল্য" }, href: "/pricing/" },
  { label: { en: "Blog", bn: "ব্লগ" }, href: "/blog/" },
];

export const secondaryNav: NavItem[] = [
  { label: { en: "Edge infrastructure", bn: "এজ ইনফ্রাস্ট্রাকচার" }, href: "/platform/", note: { en: "Speed, security and time travel", bn: "স্পিড, সিকিউরিটি ও টাইম ট্রাভেল" } },
  { label: { en: "Custom development", bn: "কাস্টম ডেভেলপমেন্ট" }, href: "/custom-development/", note: { en: "Software shaped around your rules", bn: "আপনার নিয়মে তৈরি সফটওয়্যার" } },
  { label: { en: "Guides", bn: "ভিডিও গাইড" }, href: "/guides/", note: { en: "Video walkthroughs and case studies", bn: "ভিডিও ওয়াকথ্রু ও কেস স্টাডি" } },
  { label: { en: "About", bn: "আমাদের সম্পর্কে" }, href: "/about/", note: { en: "Who we are and how we work", bn: "আমরা কারা, কীভাবে কাজ করি" } },
  { label: { en: "Contact", bn: "যোগাযোগ" }, href: "/contact/", note: { en: "Talk to the team on WhatsApp", bn: "WhatsApp-এ টিমের সাথে কথা বলুন" } },
];

export const footerNav: { title: T; links: { label: T; href: string }[] }[] = [
  {
    title: { en: "Product", bn: "প্রোডাক্ট" },
    links: [
      { label: { en: "All features", bn: "সব ফিচার" }, href: "/features/" },
      { label: { en: "Edge infrastructure", bn: "এজ ইনফ্রাস্ট্রাকচার" }, href: "/platform/" },
      { label: { en: "AI suite", bn: "AI স্যুট" }, href: "/ai/" },
      { label: { en: "Business modules", bn: "বিজনেস মডিউল" }, href: "/modules/" },
      { label: { en: "Pricing", bn: "মূল্য" }, href: "/pricing/" },
    ],
  },
  {
    title: { en: "Company", bn: "কোম্পানি" },
    links: [
      { label: { en: "About", bn: "আমাদের সম্পর্কে" }, href: "/about/" },
      { label: { en: "Custom development", bn: "কাস্টম ডেভেলপমেন্ট" }, href: "/custom-development/" },
      { label: { en: "Blog", bn: "ব্লগ" }, href: "/blog/" },
      { label: { en: "Video guides", bn: "ভিডিও গাইড" }, href: "/guides/" },
      { label: { en: "Contact", bn: "যোগাযোগ" }, href: "/contact/" },
    ],
  },
  {
    title: { en: "Legal", bn: "আইনি" },
    links: [
      { label: { en: "Privacy policy", bn: "প্রাইভেসি পলিসি" }, href: "/privacy/" },
      { label: { en: "Terms of service", bn: "শর্তাবলি" }, href: "/terms/" },
    ],
  },
];

export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
