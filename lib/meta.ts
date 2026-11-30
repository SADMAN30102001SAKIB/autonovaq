import { pageMeta, type Lang, type T } from "./i18n";
import { site } from "./site";
import { storyBySlug } from "./stories";

export const routes = {
  home: {
    path: "/",
    title: null,
    desc: { en: site.description, bn: site.descriptionBn },
  },
  features: {
    path: "/features/",
    title: { en: "All features", bn: "সব ফিচার" },
    desc: {
      en: "Every AutoNovaQ feature in one place: inventory, unlimited products, one click couriers, Facebook ad automation, AI agents that read photos, HRM, CRM, accounting, fraud check and serverless edge hosting.",
      bn: "AutoNovaQ-এর সব ফিচার এক জায়গায়: ইনভেন্টরি, আনলিমিটেড প্রোডাক্ট, এক ক্লিকে কুরিয়ার, Facebook অ্যাড অটোমেশন, ছবি পড়া AI, HRM, CRM, অ্যাকাউন্টিং, ফ্রড চেক ও সার্ভারলেস এজ হোস্টিং।",
    },
  },
  platform: {
    path: "/platform/",
    title: { en: "Edge infrastructure", bn: "এজ ইনফ্রাস্ট্রাকচার" },
    desc: {
      en: "Why AutoNovaQ stores never slow down: Cloudflare serverless edge computing, database time travel to any second, zero bandwidth bills, Dhaka and Chattogram edge locations, edge caching and ads that pause when stock runs out.",
      bn: "AutoNovaQ স্টোর কেন কখনো স্লো হয় না: Cloudflare সার্ভারলেস এজ কম্পিউটিং, যেকোনো সেকেন্ডে ডাটাবেস টাইম ট্রাভেল, শূন্য ব্যান্ডউইথ বিল, ঢাকা ও চট্টগ্রাম এজ, ক্যাশিং আর স্টক শেষ হলে অটো বন্ধ হওয়া অ্যাড।",
    },
  },
  ai: {
    path: "/ai/",
    title: { en: "AI suite", bn: "AI স্যুট" },
    desc: {
      en: "AutoNovaQ AI agents reply to customers on Messenger and your website in Bangla and English, read photos, find products from a picture, answer questions about your business and handle accounting.",
      bn: "AutoNovaQ AI এজেন্ট Messenger ও ওয়েবসাইটে বাংলা-ইংরেজিতে রিপ্লাই দেয়, ছবি পড়ে, ছবি দেখে প্রোডাক্ট খুঁজে দেয়, ব্যবসার প্রশ্নের উত্তর দেয় আর হিসাব রাখে।",
    },
  },
  modules: {
    path: "/modules/",
    title: { en: "Business modules", bn: "বিজনেস মডিউল" },
    desc: {
      en: "CRM, HRM, payroll, accounting, inventory, POS, e-commerce, projects, helpdesk, analytics, AI and governance modules on one AutoNovaQ database with one login.",
      bn: "CRM, HRM, পেরোল, অ্যাকাউন্টিং, ইনভেন্টরি, POS, ই-কমার্স, প্রজেক্ট, হেল্পডেস্ক, অ্যানালিটিক্স, AI ও গভর্নেন্স—এক ডাটাবেস, এক লগইনে।",
    },
  },
  pricing: {
    path: "/pricing/",
    title: { en: "Pricing", bn: "মূল্য" },
    desc: {
      en: "AutoNovaQ pricing: Starter at ৳1,500 per month, Advanced Growth at ৳15,000 one time, or Custom Development priced per feature. No VPS or bandwidth bills, seven day free trial.",
      bn: "AutoNovaQ মূল্য: মাসে ৳১,৫০০-এর Starter, ৳১৫,০০০ এককালীন Advanced Growth, অথবা ফিচার অনুযায়ী কাস্টম ডেভেলপমেন্ট। VPS বা ব্যান্ডউইথ বিল নেই, ৭ দিনের ফ্রি ট্রায়াল।",
    },
  },
  custom: {
    path: "/custom-development/",
    title: { en: "Custom development", bn: "কাস্টম ডেভেলপমেন্ট" },
    desc: {
      en: "Custom software built around your business rules. Pick the features you need, and AutoNovaQ scopes and prices each one before building on the same fast edge platform.",
      bn: "আপনার ব্যবসার নিয়মে তৈরি কাস্টম সফটওয়্যার। প্রয়োজনীয় ফিচার বেছে নিন, AutoNovaQ প্রতিটির স্কোপ ও দাম ঠিক করে একই দ্রুত এজ প্ল্যাটফর্মে তৈরি করে।",
    },
  },
  guides: {
    path: "/guides/",
    title: { en: "Video guides", bn: "ভিডিও গাইড" },
    desc: {
      en: "Watch AutoNovaQ speed tests, platform comparisons with Shopify and WordPress, edge security explained and the complete admin panel walkthrough.",
      bn: "AutoNovaQ স্পিড টেস্ট, Shopify ও WordPress-এর সাথে তুলনা, এজ সিকিউরিটি আর পুরো অ্যাডমিন প্যানেলের ওয়াকথ্রু দেখুন।",
    },
  },
  about: {
    path: "/about/",
    title: { en: "About", bn: "আমাদের সম্পর্কে" },
    desc: {
      en: "AutoNovaQ is a Rajshahi based team building the commerce and operations platform Bangladeshi brands deserve: fast, automated, AI powered and fairly priced.",
      bn: "AutoNovaQ রাজশাহীভিত্তিক একটি টিম, যারা বাংলাদেশি ব্র্যান্ডের জন্য দ্রুত, অটোমেটেড, AI-চালিত ও ন্যায্য দামের কমার্স প্ল্যাটফর্ম তৈরি করছে।",
    },
  },
  contact: {
    path: "/contact/",
    title: { en: "Contact", bn: "যোগাযোগ" },
    desc: {
      en: "Book a free AutoNovaQ demo or ask a question. Talk to the team on WhatsApp, phone or email.",
      bn: "AutoNovaQ-এর ফ্রি ডেমো বুক করুন বা প্রশ্ন করুন। WhatsApp, ফোন বা ইমেইলে টিমের সাথে কথা বলুন।",
    },
  },
  blog: {
    path: "/blog/",
    title: { en: "Stories", bn: "লেখা" },
    desc: {
      en: "Plain, short reads on every part of AutoNovaQ: orders, delivery tracking, inventory, AI agents, Facebook ads, accounting, fraud checks and edge infrastructure.",
      bn: "AutoNovaQ-এর প্রতিটি অংশ নিয়ে সহজ, ছোট লেখা: অর্ডার, ডেলিভারি ট্র্যাকিং, ইনভেন্টরি, AI এজেন্ট, Facebook অ্যাড, হিসাব, ফ্রড চেক আর এজ ইনফ্রাস্ট্রাকচার।",
    },
  },
  privacy: {
    path: "/privacy/",
    title: { en: "Privacy policy", bn: "প্রাইভেসি পলিসি" },
    desc: { en: "How AutoNovaQ collects, uses and protects information submitted through this website.", bn: "এই ওয়েবসাইটে দেওয়া তথ্য AutoNovaQ কীভাবে সংগ্রহ, ব্যবহার ও সুরক্ষা করে।" },
  },
  terms: {
    path: "/terms/",
    title: { en: "Terms of service", bn: "শর্তাবলি" },
    desc: { en: "The terms that apply when you use the AutoNovaQ website and services.", bn: "AutoNovaQ ওয়েবসাইট ও সেবা ব্যবহারের শর্তাবলি।" },
  },
} satisfies Record<string, { path: string; title: T | null; desc: T }>;

export type RouteKey = keyof typeof routes;

export function meta(lang: Lang, key: RouteKey) {
  const r = routes[key];
  const m = pageMeta(lang, r.path, r.title, r.desc);
  if (key === "home") {
    return {
      ...m,
      title: { absolute: lang === "bn" ? "AutoNovaQ · আপনার পুরো ব্যবসা, এক AI প্ল্যাটফর্মে" : "AutoNovaQ · Your whole business, on one AI platform" },
    };
  }
  return m;
}

export function storyMeta(lang: Lang, slug: string) {
  const st = storyBySlug[slug];
  if (!st) return {};
  return pageMeta(lang, `/blog/${slug}/`, st.title, st.card);
}
