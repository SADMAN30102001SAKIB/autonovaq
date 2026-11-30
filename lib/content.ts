import type { T } from "./i18n";

export const stats: { value: string; unit: T; label: T }[] = [
  { value: "284", unit: { en: "ms", bn: "ms" }, label: { en: "Load time of a live client store", bn: "লাইভ ক্লায়েন্ট স্টোরের লোড টাইম" } },
  { value: "50+", unit: { en: "", bn: "" }, label: { en: "Brands running on AutoNovaQ", bn: "ব্র্যান্ড AutoNovaQ-এ চলছে" } },
  { value: "10,000+", unit: { en: "", bn: "" }, label: { en: "Orders processed", bn: "অর্ডার প্রসেসড" } },
  { value: "৳0", unit: { en: "", bn: "" }, label: { en: "Bandwidth bill, however viral you go", bn: "ব্যান্ডউইথ বিল, যত ভাইরালই হোন" } },
];

export const integrations = [
  "Steadfast",
  "Pathao",
  "RedX",
  "bKash",
  "Nagad",
  "SSLCommerz",
  "Facebook Pixel",
  "Conversions API",
  "Google Tag Manager",
  "Google Analytics 4",
  "Microsoft Clarity",
  "Cloudflare Workers",
  "Messenger",
  "WhatsApp",
];

export const pains: { title: T; fix: T }[] = [
  {
    title: { en: "Two or three people typing orders into Excel", bn: "২-৩ জন লোক বসে Excel-এ অর্ডার টাইপ করে" },
    fix: { en: "Orders land in one dashboard with stock already deducted.", bn: "অর্ডার সরাসরি ড্যাশবোর্ডে আসে, স্টকও অটো কেটে যায়।" },
  },
  {
    title: { en: "The same address typed again into the courier portal", bn: "একই ঠিকানা আবার কুরিয়ার পোর্টালে টাইপ করা" },
    fix: { en: "One click books Steadfast, Pathao or RedX with the order's data.", bn: "এক ক্লিকে অর্ডারের তথ্য দিয়েই Steadfast, Pathao বা RedX বুক হয়।" },
  },
  {
    title: { en: "Stock that never matches, so sold out items keep selling", bn: "স্টক মেলে না, স্টক আউট প্রোডাক্টও বিক্রি হয়ে যায়" },
    fix: { en: "Size and colour level stock updates the moment an order is placed.", bn: "অর্ডার হওয়ার সাথে সাথে সাইজ ও কালার অনুযায়ী স্টক আপডেট হয়।" },
  },
  {
    title: { en: "No idea what today's real profit was", bn: "আজকের আসল লাভ কত, কেউ জানে না" },
    fix: { en: "Buying cost, delivery and ad spend are netted out live.", bn: "কেনা দাম, ডেলিভারি ও অ্যাড খরচ বাদ দিয়ে লাইভ লাভ দেখায়।" },
  },
  {
    title: { en: "Ads still spending on products that sold out at night", bn: "রাতে স্টক শেষ, কিন্তু অ্যাডে টাকা খরচ চলছেই" },
    fix: { en: "Ads for out of stock products pause themselves automatically.", bn: "স্টক আউট প্রোডাক্টের অ্যাড নিজে থেকেই বন্ধ হয়ে যায়।" },
  },
  {
    title: { en: "Messages piling up while the team sleeps", bn: "টিম ঘুমালে মেসেজ জমতেই থাকে" },
    fix: { en: "An AI agent answers, reads photos and finds products around the clock.", bn: "AI এজেন্ট ২৪ ঘণ্টা উত্তর দেয়, ছবি পড়ে, প্রোডাক্ট খুঁজে দেয়।" },
  },
];

export const steps: { n: string; title: T; desc: T }[] = [
  { n: "01", title: { en: "Tell us how you sell", bn: "আপনার ব্যবসার কথা বলুন" }, desc: { en: "A short WhatsApp or phone call about your products, team and the channels you sell on.", bn: "WhatsApp বা ফোনে আপনার প্রোডাক্ট, টিম আর কোথায় বিক্রি করেন তা নিয়ে ছোট একটা আলাপ।" } },
  { n: "02", title: { en: "We build and brand it", bn: "আমরা তৈরি ও ব্র্যান্ডিং করি" }, desc: { en: "Store, catalog, couriers, pixel and AI agent configured around your business in three to seven working days.", bn: "স্টোর, ক্যাটালগ, কুরিয়ার, পিক্সেল ও AI এজেন্ট আপনার ব্যবসা অনুযায়ী সেটআপ, ৩ থেকে ৭ কার্যদিবসে।" } },
  { n: "03", title: { en: "Handover and training", bn: "হ্যান্ডওভার ও ট্রেনিং" }, desc: { en: "Your team gets a walkthrough of every screen, and a five day window for adjustments.", bn: "প্রতিটি স্ক্রিন আপনার টিমকে দেখিয়ে দিই, সাথে ৫ দিনের কাস্টমাইজেশন উইন্ডো।" } },
  { n: "04", title: { en: "It runs on its own", bn: "ব্যবসা চলে অটোমেটিক" }, desc: { en: "Orders, deliveries, SMS, stock and ads keep moving. We watch the infrastructure, you watch sales.", bn: "অর্ডার, ডেলিভারি, SMS, স্টক আর অ্যাড চলতেই থাকে। ইনফ্রাস্ট্রাকচার আমরা দেখি, আপনি দেখেন বিক্রি।" } },
];

export const testimonials: { name: T; business: T; quote: T }[] = [
  {
    name: { en: "Rahim Uddin", bn: "রাহিম উদ্দিন" },
    business: { en: "Fashion House Rajshahi", bn: "ফ্যাশন হাউজ রাজশাহী" },
    quote: { en: "Three people used to manage orders. Now one person handles everything, and the stock count finally matches.", bn: "আগে ৩ জন লোক শুধু অর্ডার ম্যানেজ করতো। এখন একজনেই পুরো কাজ হয়ে যায়, স্টকের হিসাবও মিলে যায়।" },
  },
  {
    name: { en: "Tanvir Ahmed", bn: "তানভীর আহমেদ" },
    business: { en: "StyleZone Online", bn: "স্টাইলজোন অনলাইন" },
    quote: { en: "Courier booking takes one click. I used to lose one to two hours a day on courier entry. That time goes into growing the brand now.", bn: "কুরিয়ার বুকিং এক ক্লিকে হয়ে যায়! আগে প্রতিদিন ১-২ ঘণ্টা শুধু কুরিয়ার এন্ট্রিতে যেত। এখন সেই সময়টা ব্যবসা বাড়াতে দিই।" },
  },
  {
    name: { en: "Nazmul Hasan", bn: "নাজমুল হাসান" },
    business: { en: "Dhaka Traders", bn: "ঢাকা ট্রেডার্স" },
    quote: { en: "The best part is seeing daily profit clearly. I used to count it at month end. Now the dashboard tells me at a glance.", bn: "সবচেয়ে ভালো লাগে প্রতিদিনের প্রফিট পরিষ্কার দেখা যায়। আগে মাস শেষে গুনতে হতো, এখন ড্যাশবোর্ডে এক নজরে বুঝি।" },
  },
  {
    name: { en: "Fatima Akter", bn: "ফাতিমা আক্তার" },
    business: { en: "Grace Boutique", bn: "গ্রেস বুটিক" },
    quote: { en: "I was paying around 8,000 taka a month for Shopify. Moving over saved that money and gave me more features.", bn: "Shopify-তে মাসে প্রায় ৮ হাজার টাকা যেত। এখন সেই টাকা সেভ হচ্ছে, ফিচারও বেশি পাচ্ছি।" },
  },
];

export type Plan = {
  id: "starter" | "advanced" | "custom";
  name: T;
  price: T;
  cadence: T;
  summary: T;
  cta: T;
  href: string;
  featured?: boolean;
  includes: T[];
  note: T;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: { en: "Starter", bn: "স্টার্টার" },
    price: { en: "৳1,500", bn: "৳১,৫০০" },
    cadence: { en: "per month", bn: "প্রতি মাসে" },
    summary: { en: "Nearly the full platform for new brands, without a large upfront cost.", bn: "নতুন ব্র্যান্ডের জন্য প্রায় পুরো প্ল্যাটফর্ম, বড় কোনো শুরুর খরচ ছাড়াই।" },
    cta: { en: "Start with Starter", bn: "স্টার্টার দিয়ে শুরু করুন" },
    href: "/contact/?plan=starter",
    includes: [
      { en: "Premium storefront, mobile first", bn: "প্রিমিয়াম, মোবাইল-ফার্স্ট স্টোর" },
      { en: "Unlimited products and variants", bn: "আনলিমিটেড প্রোডাক্ট ও ভ্যারিয়েন্ট" },
      { en: "Orders, inventory and one click couriers", bn: "অর্ডার, ইনভেন্টরি ও এক ক্লিকে কুরিয়ার" },
      { en: "Auto order status and SMS", bn: "অটো অর্ডার স্ট্যাটাস ও SMS" },
      { en: "CRM, fraud check and IP block", bn: "CRM, ফ্রড চেক ও IP ব্লক" },
      { en: "Facebook Pixel, GTM, SEO and Clarity", bn: "Facebook Pixel, GTM, SEO ও Clarity" },
      { en: "AI agent chat", bn: "AI এজেন্ট চ্যাট" },
      { en: "Reviews, coupons and business email", bn: "রিভিউ, কুপন ও বিজনেস ইমেইল" },
    ],
    note: { en: "No hidden fees. Upgrade to Advanced at any time.", bn: "কোনো লুকানো ফি নেই। যেকোনো সময় Advanced-এ আপগ্রেড করুন।" },
  },
  {
    id: "advanced",
    name: { en: "Advanced Growth", bn: "অ্যাডভান্সড গ্রোথ" },
    price: { en: "৳15,000", bn: "৳১৫,০০০" },
    cadence: { en: "one time", bn: "এককালীন" },
    summary: { en: "The complete platform, owned outright, with every module switched on.", bn: "সম্পূর্ণ প্ল্যাটফর্ম, পুরোপুরি আপনার, সব মডিউল চালু।" },
    cta: { en: "Get Advanced", bn: "অ্যাডভান্সড নিন" },
    href: "/contact/?plan=advanced",
    featured: true,
    includes: [
      { en: "Everything in Starter", bn: "স্টার্টারের সবকিছু" },
      { en: "Facebook ad management and analytics", bn: "Facebook অ্যাড ম্যানেজমেন্ট ও অ্যানালিটিক্স" },
      { en: "Out of stock ads pause automatically", bn: "স্টক আউট হলে অ্যাড অটো বন্ধ" },
      { en: "AI that reads photos and searches by picture", bn: "ছবি পড়া ও ছবি দিয়ে সার্চ করা AI" },
      { en: "Admin AI and AI accounting module", bn: "অ্যাডমিন AI ও AI অ্যাকাউন্টিং মডিউল" },
      { en: "HRM, CRM, payroll and accounting", bn: "HRM, CRM, পেরোল ও অ্যাকাউন্টিং" },
      { en: "Brand creation with a dashboard per brand", bn: "ব্র্যান্ড তৈরি, প্রতি ব্র্যান্ডে আলাদা ড্যাশবোর্ড" },
      { en: "Database time travel to any second", bn: "যেকোনো সেকেন্ডে ডাটাবেস টাইম ট্রাভেল" },
      { en: "Setup, training and technical support", bn: "সেটআপ, ট্রেনিং ও টেকনিক্যাল সাপোর্ট" },
    ],
    note: { en: "No monthly software fee. A small yearly maintenance fee covers updates, monitoring and support.", bn: "সফটওয়্যারের মাসিক ফি নেই। আপডেট, মনিটরিং ও সাপোর্টের জন্য ছোট একটি বার্ষিক মেইনটেন্যান্স ফি।" },
  },
  {
    id: "custom",
    name: { en: "Custom Development", bn: "কাস্টম ডেভেলপমেন্ট" },
    price: { en: "Per feature", bn: "ফিচার অনুযায়ী" },
    cadence: { en: "quoted before we build", bn: "কাজ শুরুর আগেই কোটেশন" },
    summary: { en: "Software built around your exact workflow. You pick the features, we scope and price each one.", bn: "আপনার কাজের ধরন অনুযায়ী সফটওয়্যার। আপনি ফিচার বেছে নিন, আমরা প্রতিটির স্কোপ ও দাম ঠিক করি।" },
    cta: { en: "Plan my build", bn: "আমার প্রজেক্ট প্ল্যান করুন" },
    href: "/custom-development/",
    includes: [
      { en: "Everything in Advanced, if you want it", bn: "চাইলে অ্যাডভান্সডের সবকিছু" },
      { en: "Custom modules for your approvals and reports", bn: "আপনার অ্যাপ্রুভাল ও রিপোর্টের জন্য কাস্টম মডিউল" },
      { en: "Integrations with any API or tool you use", bn: "যেকোনো API বা টুলের সাথে ইন্টিগ্রেশন" },
      { en: "Any design, built to your brand", bn: "আপনার ব্র্যান্ড অনুযায়ী যেকোনো ডিজাইন" },
      { en: "Fixed scope, timeline and price per feature", bn: "প্রতি ফিচারে নির্দিষ্ট স্কোপ, সময় ও দাম" },
      { en: "Dedicated engineer through launch", bn: "লঞ্চ পর্যন্ত ডেডিকেটেড ইঞ্জিনিয়ার" },
    ],
    note: { en: "You only pay for the features you choose. Scope is agreed in writing first.", bn: "শুধু যে ফিচার নেবেন তার দাম দেবেন। স্কোপ আগে লিখিতভাবে ঠিক হয়।" },
  },
];

type Cell = boolean | T;
export const planMatrix: { label: T; values: [Cell, Cell, Cell] }[] = [
  { label: { en: "Storefront and admin panel", bn: "স্টোর ও অ্যাডমিন প্যানেল" }, values: [true, true, true] },
  { label: { en: "Unlimited products", bn: "আনলিমিটেড প্রোডাক্ট" }, values: [true, true, true] },
  { label: { en: "One click courier and auto status", bn: "এক ক্লিকে কুরিয়ার ও অটো স্ট্যাটাস" }, values: [true, true, true] },
  { label: { en: "Auto SMS, fraud check, IP block", bn: "অটো SMS, ফ্রড চেক, IP ব্লক" }, values: [true, true, true] },
  { label: { en: "Pixel, GTM, SEO, Clarity", bn: "Pixel, GTM, SEO, Clarity" }, values: [true, true, true] },
  { label: { en: "AI agent chat", bn: "AI এজেন্ট চ্যাট" }, values: [true, true, true] },
  { label: { en: "Facebook ad management and auto pause", bn: "Facebook অ্যাড ম্যানেজমেন্ট ও অটো পজ" }, values: [false, true, true] },
  { label: { en: "Photo reading and picture search AI", bn: "ছবি পড়া ও ছবি দিয়ে সার্চ AI" }, values: [false, true, true] },
  { label: { en: "HRM, CRM, payroll, accounting", bn: "HRM, CRM, পেরোল, অ্যাকাউন্টিং" }, values: [false, true, true] },
  { label: { en: "Multi brand dashboards", bn: "মাল্টি ব্র্যান্ড ড্যাশবোর্ড" }, values: [false, true, true] },
  { label: { en: "Database time travel", bn: "ডাটাবেস টাইম ট্রাভেল" }, values: [false, true, true] },
  { label: { en: "Custom modules and integrations", bn: "কাস্টম মডিউল ও ইন্টিগ্রেশন" }, values: [false, false, true] },
  {
    label: { en: "Billing", bn: "পেমেন্ট" },
    values: [
      { en: "Monthly", bn: "মাসিক" },
      { en: "One time", bn: "এককালীন" },
      { en: "Per feature", bn: "ফিচার অনুযায়ী" },
    ],
  },
];

export const costComparison: { label: T; initial: string; monthly: string; year: string; ours?: boolean }[] = [
  { label: { en: "Agency built site on a VPS", bn: "এজেন্সির তৈরি সাইট + VPS" }, initial: "৳50,000+", monthly: "৳10,000+", year: "৳1,70,000+" },
  { label: { en: "Shopify or similar SaaS", bn: "Shopify বা অনুরূপ SaaS" }, initial: "৳5,000+", monthly: "৳7,500+", year: "৳95,000+" },
  { label: { en: "AutoNovaQ Starter", bn: "AutoNovaQ স্টার্টার" }, initial: "৳0", monthly: "৳1,500", year: "৳18,000", ours: true },
  { label: { en: "AutoNovaQ Advanced", bn: "AutoNovaQ অ্যাডভান্সড" }, initial: "৳15,000", monthly: "৳0", year: "৳15,000*", ours: true },
];

export type QA = { q: T; a: T };

export const faqs: QA[] = [
  { q: { en: "How long does setup take?", bn: "সেটআপ করতে কত সময় লাগে?" }, a: { en: "Usually three to seven working days, depending on how many products you have and how much customisation you want.", bn: "সাধারণত ৩ থেকে ৭ কার্যদিবস। এটা আপনার প্রোডাক্টের সংখ্যা ও কাস্টমাইজেশনের ওপর নির্ভর করে।" } },
  { q: { en: "Do I need any technical knowledge?", bn: "কোনো টেকনিক্যাল জ্ঞান লাগবে?" }, a: { en: "No. If you can use Facebook, you can run AutoNovaQ. We train your team during handover.", bn: "একদমই না। Facebook চালাতে পারলেই AutoNovaQ চালাতে পারবেন। হ্যান্ডওভারের সময় আপনার টিমকে ট্রেনিং দিই।" } },
  { q: { en: "Are there monthly charges?", bn: "মাসিক কোনো চার্জ আছে?" }, a: { en: "Pick Starter at ৳1,500 a month, or Advanced at ৳15,000 one time. Advanced has no monthly software fee, only a small yearly maintenance fee for updates, monitoring and support.", bn: "মাসে ৳১,৫০০-এর Starter, অথবা ৳১৫,০০০-এর এককালীন Advanced। Advanced-এ মাসিক সফটওয়্যার ফি নেই, শুধু আপডেট, মনিটরিং ও সাপোর্টের জন্য ছোট বার্ষিক মেইনটেন্যান্স ফি।" } },
  { q: { en: "Is there a free trial?", bn: "ফ্রি ট্রায়াল আছে?" }, a: { en: "Yes. We offer a seven day free trial where our team sets the store up for you, so you can test real workflows before paying.", bn: "হ্যাঁ। ৭ দিনের ফ্রি ট্রায়াল, যেখানে আমাদের টিম আপনার জন্য স্টোর সেটআপ করে দেয়—টাকা দেওয়ার আগেই আসল কাজ পরীক্ষা করুন।" } },
  { q: { en: "Which couriers do you support?", bn: "কোন কোন কুরিয়ারের সাথে কাজ করে?" }, a: { en: "Steadfast, Pathao and RedX are built in, and we can add other Bangladeshi couriers on request.", bn: "Steadfast, Pathao ও RedX বিল্ট-ইন। চাইলে বাংলাদেশের অন্য কুরিয়ারও যোগ করে দিই।" } },
  { q: { en: "What happens if I delete something by mistake?", bn: "ভুল করে কিছু ডিলিট করলে কী হবে?" }, a: { en: "Database time travel lets us restore your data to any second in the past, so a deleted order or product can come back exactly as it was.", bn: "ডাটাবেস টাইম ট্রাভেলের মাধ্যমে অতীতের যেকোনো সেকেন্ডে ডাটা রিস্টোর করা যায়, তাই ডিলিট হওয়া অর্ডার বা প্রোডাক্ট হুবহু ফিরে আসে।" } },
  { q: { en: "Will my site slow down during a big sale?", bn: "বড় সেলের দিন কি সাইট স্লো হবে?" }, a: { en: "No. Your store runs across Cloudflare's edge network and scales up and down automatically within milliseconds, with no single server to overload.", bn: "না। আপনার স্টোর Cloudflare-এর এজ নেটওয়ার্কে চলে, মিলিসেকেন্ডে নিজে থেকেই স্কেল আপ-ডাউন হয়। ওভারলোড হওয়ার মতো একক কোনো সার্ভার নেই।" } },
  { q: { en: "Can the AI really understand Bangla and photos?", bn: "AI কি সত্যিই বাংলা আর ছবি বোঝে?" }, a: { en: "Yes. The agent replies in Bangla and English, reads screenshots and product photos customers send, and can find matching products from a picture.", bn: "হ্যাঁ। এজেন্ট বাংলা ও ইংরেজিতে রিপ্লাই দেয়, কাস্টমারের পাঠানো স্ক্রিনশট ও প্রোডাক্টের ছবি পড়ে, আর ছবি থেকে মিলে যাওয়া প্রোডাক্ট খুঁজে দেয়।" } },
  { q: { en: "Can you build features you do not offer yet?", bn: "যে ফিচার এখন নেই, সেটা কি বানিয়ে দেবেন?" }, a: { en: "Yes. Custom Development is priced per feature. We scope each one with you, agree the price and timeline in writing, then build it.", bn: "হ্যাঁ। কাস্টম ডেভেলপমেন্টের দাম ফিচার অনুযায়ী। প্রতিটি ফিচারের স্কোপ, দাম ও সময় লিখিতভাবে ঠিক করে তারপর কাজ শুরু করি।" } },
  { q: { en: "Is my data safe and is it mine?", bn: "আমার ডাটা কি নিরাপদ, আর কি আমারই থাকবে?" }, a: { en: "Yes. Encrypted passwords, role based access, an activity record, edge level DDoS protection and full data export. Your data always stays yours.", bn: "হ্যাঁ। এনক্রিপ্টেড পাসওয়ার্ড, রোল-বেসড অ্যাক্সেস, অ্যাক্টিভিটি রেকর্ড, এজ লেভেলে DDoS সুরক্ষা আর পুরো ডাটা এক্সপোর্ট। আপনার ডাটা সবসময় আপনারই।" } },
];

export type Video = { id: string; playlist?: boolean; title: T; duration: string; summary: T; points: T[] };

export const videos: Video[] = [
  {
    id: "v_A3TwWHJYo",
    title: { en: "Why customers leave your site: speed is the villain", bn: "কাস্টমার কেন ওয়েবসাইট ছেড়ে চলে যায়? স্পিডই আসল ভিলেন" },
    duration: "06:36",
    summary: { en: "Why loading speed decides sales, and how slow stores push mobile shoppers away.", bn: "লোডিং স্পিড কেন বিক্রি ঠিক করে, আর স্লো স্টোর কীভাবে মোবাইল কাস্টমার হারায়।" },
    points: [
      { en: "53% of mobile users leave if a page takes more than 3 seconds", bn: "৩ সেকেন্ডের বেশি লাগলে ৫৩% মোবাইল ইউজার চলে যায়" },
      { en: "Popular Bangladeshi stores tested at 1 to 6+ seconds", bn: "জনপ্রিয় বাংলাদেশি স্টোর লোড হতে ১ থেকে ৬+ সেকেন্ড" },
      { en: "Our client store Jargon loads in 284 ms", bn: "আমাদের ক্লায়েন্ট স্টোর Jargon লোড হয় ২৮৪ ms-এ" },
    ],
  },
  {
    id: "fCFfhf1tsnw",
    title: { en: "Shopify and WordPress versus AutoNovaQ", bn: "Shopify ও WordPress বনাম AutoNovaQ" },
    duration: "08:23",
    summary: { en: "Where common store builders fall short on customisation, support and running costs.", bn: "প্রচলিত স্টোর বিল্ডার কাস্টমাইজেশন, সাপোর্ট আর চলমান খরচে কোথায় পিছিয়ে।" },
    points: [
      { en: "Customisation limits and developer costs on builders", bn: "বিল্ডারে কাস্টমাইজেশন সীমাবদ্ধতা ও ডেভেলপার খরচ" },
      { en: "VPS bills that grow with your traffic", bn: "ট্রাফিক বাড়লেই VPS বিল বাড়ে" },
      { en: "Inventory, courier and SMS built in, no VPS bill", bn: "ইনভেন্টরি, কুরিয়ার, SMS বিল্ট-ইন, VPS বিল নেই" },
    ],
  },
  {
    id: "4Kib-5q4EJc",
    title: { en: "Are you overpaying for your e-commerce site?", bn: "ই-কমার্স ওয়েবসাইট বানাতে কি বেশি টাকা দিচ্ছেন?" },
    duration: "07:54",
    summary: { en: "Common traps when commissioning a store, and how to avoid them.", bn: "স্টোর বানানোর সময় সাধারণ ফাঁদগুলো আর কীভাবে এড়াবেন।" },
    points: [
      { en: "Builders that crash under heavy traffic", bn: "বেশি ট্রাফিকে ক্র্যাশ করা বিল্ডার" },
      { en: "Agency builds with heavy monthly server fees", bn: "এজেন্সি বিল্ডে মোটা মাসিক সার্ভার ফি" },
      { en: "A seven day trial with full setup", bn: "পুরো সেটআপসহ ৭ দিনের ট্রায়াল" },
    ],
  },
  {
    id: "pm2sfZFxnjA",
    title: { en: "Cut e-commerce costs with zero server bills", bn: "জিরো সার্ভার বিলে ই-কমার্সের খরচ কমান" },
    duration: "08:55",
    summary: { en: "How a serverless setup removes hosting from your monthly costs.", bn: "সার্ভারলেস সেটআপ কীভাবে মাসিক খরচ থেকে হোস্টিং বিল সরিয়ে দেয়।" },
    points: [
      { en: "Subscription and app fees eat margins", bn: "সাবস্ক্রিপশন ও অ্যাপ ফি লাভ খেয়ে ফেলে" },
      { en: "VPS costs climb as you grow", bn: "ব্যবসা বাড়লে VPS খরচও বাড়ে" },
      { en: "Serverless means no monthly hosting bill", bn: "সার্ভারলেস মানে মাসিক হোস্টিং বিল নেই" },
    ],
  },
  {
    id: "PmvEmkWJx_8",
    title: { en: "Is your store a hacker target? Edge security explained", bn: "আপনার স্টোর কি হ্যাকারের টার্গেট? এজ সিকিউরিটি ব্যাখ্যা" },
    duration: "28:03",
    summary: { en: "The risks of shared hosting and VPS, and how serverless edge architecture closes them.", bn: "শেয়ারড হোস্টিং ও VPS-এর ঝুঁকি, আর সার্ভারলেস এজ কীভাবে তা বন্ধ করে।" },
    points: [
      { en: "Single VPS is a single point of failure", bn: "একটি VPS মানে একটিই ব্যর্থতার জায়গা" },
      { en: "Frontend, backend and database isolated at the edge", bn: "ফ্রন্টএন্ড, ব্যাকএন্ড ও ডাটাবেস আলাদা" },
      { en: "Firewall rules and rate limits stop DDoS", bn: "ফায়ারওয়াল ও রেট লিমিট DDoS ঠেকায়" },
    ],
  },
  {
    id: "PLu6gtzurTKkPQXjZ-cqjB6GB4srkWVem3",
    playlist: true,
    title: { en: "Admin guide: the complete walkthrough", bn: "অ্যাডমিন গাইড: সম্পূর্ণ ওয়াকথ্রু" },
    duration: "Playlist",
    summary: { en: "Every page of the admin panel, from orders and couriers to reports and staff roles.", bn: "অ্যাডমিন প্যানেলের প্রতিটি পেজ—অর্ডার, কুরিয়ার থেকে রিপোর্ট ও স্টাফ রোল পর্যন্ত।" },
    points: [
      { en: "Dashboard and key metrics", bn: "ড্যাশবোর্ড ও মূল মেট্রিক" },
      { en: "Products, variants and stock", bn: "প্রোডাক্ট, ভ্যারিয়েন্ট ও স্টক" },
      { en: "Couriers, reports and staff roles", bn: "কুরিয়ার, রিপোর্ট ও স্টাফ রোল" },
    ],
  },
];
