import type { Icon } from "@phosphor-icons/react";
import {
  Package,
  Infinity as InfinityIcon,
  Storefront,
  Star,
  ChatsCircle,
  Tag,
  SquaresFour,
  DeviceMobile,
  PaintBrush,
  Truck,
  ArrowsClockwise,
  MapPinLine,
  ChatText,
  PaperPlaneTilt,
  MapPin,
  FacebookLogo,
  Code,
  MagnifyingGlass,
  Megaphone,
  ChartLineUp,
  PauseCircle,
  Eye,
  Robot,
  ImageSquare,
  Scan,
  Sparkle,
  Calculator,
  ChartPieSlice,
  UsersThree,
  AddressBook,
  ClockCounterClockwise,
  EnvelopeSimple,
  ShieldCheck,
  Prohibit,
  Cloud,
  Lightning,
  Rewind,
  Globe,
  Database,
} from "@phosphor-icons/react/dist/ssr";
import type { T } from "./i18n";

export type CategoryId = "commerce" | "orders" | "growth" | "ai" | "finance" | "teams" | "edge";

export const categories: { id: CategoryId; label: T; blurb: T }[] = [
  { id: "commerce", label: { en: "Store and catalog", bn: "স্টোর ও ক্যাটালগ" }, blurb: { en: "Everything a shopper touches, plus the brands behind it.", bn: "কাস্টমার যা দেখে আর যে ব্র্যান্ড চালান—সবকিছু।" } },
  { id: "orders", label: { en: "Orders and delivery", bn: "অর্ডার ও ডেলিভারি" }, blurb: { en: "From checkout to doorstep without retyping a single address.", bn: "চেকআউট থেকে দরজা পর্যন্ত—একটা ঠিকানাও দ্বিতীয়বার টাইপ না করে।" } },
  { id: "growth", label: { en: "Marketing and ads", bn: "মার্কেটিং ও অ্যাড" }, blurb: { en: "Tracking, SEO and Facebook ads that look after your budget.", bn: "ট্র্যাকিং, SEO আর এমন Facebook অ্যাড যা আপনার বাজেট বাঁচায়।" } },
  { id: "ai", label: { en: "AI suite", bn: "AI স্যুট" }, blurb: { en: "Agents that reply, read photos, find products and answer you.", bn: "AI যে রিপ্লাই দেয়, ছবি পড়ে, প্রোডাক্ট খুঁজে দেয় আর আপনার প্রশ্নের উত্তর দেয়।" } },
  { id: "finance", label: { en: "Finance and analytics", bn: "হিসাব ও অ্যানালিটিক্স" }, blurb: { en: "Live profit, cost and marketing numbers, done for you.", bn: "লাইভ লাভ, খরচ আর মার্কেটিংয়ের হিসাব—অটোমেটিক।" } },
  { id: "teams", label: { en: "Teams and records", bn: "টিম ও রেকর্ড" }, blurb: { en: "HRM, CRM and a full record of who did what.", bn: "HRM, CRM আর কে কী করেছে তার পুরো রেকর্ড।" } },
  { id: "edge", label: { en: "Security and edge", bn: "সিকিউরিটি ও এজ" }, blurb: { en: "Serverless hosting that scales, restores and defends itself.", bn: "সার্ভারলেস হোস্টিং যা নিজেই স্কেল করে, রিস্টোর করে, সুরক্ষা দেয়।" } },
];

export type Feature = { id: string; title: T; desc: T; category: CategoryId; icon: Icon; unique?: boolean };

export const features: Feature[] = [
  // Store and catalog
  { id: "inventory", category: "commerce", icon: Package, title: { en: "Inventory management", bn: "ইনভেন্টরি ম্যানেজমেন্ট" }, desc: { en: "Stock moves the moment an order lands, per size and colour, with low stock alerts before you run dry.", bn: "অর্ডার আসার সাথে সাথে সাইজ ও কালার অনুযায়ী স্টক আপডেট হয়, স্টক শেষ হওয়ার আগেই অ্যালার্ট পান।" } },
  { id: "unlimited", category: "commerce", icon: InfinityIcon, title: { en: "Unlimited products", bn: "আনলিমিটেড প্রোডাক্ট" }, desc: { en: "Create as many products, variants and categories as you like. No plan limits, no per item fees.", bn: "যত খুশি প্রোডাক্ট, ভ্যারিয়েন্ট ও ক্যাটাগরি তৈরি করুন। কোনো লিমিট নেই, প্রতি প্রোডাক্টে কোনো চার্জ নেই।" } },
  { id: "reviews", category: "commerce", icon: Star, title: { en: "Product review system", bn: "প্রোডাক্ট রিভিউ সিস্টেম" }, desc: { en: "Verified buyer reviews with photos and ratings, shown right where shoppers decide.", bn: "ছবি ও রেটিংসহ ভেরিফায়েড ক্রেতার রিভিউ, ঠিক যেখানে কাস্টমার সিদ্ধান্ত নেয়।" } },
  { id: "auto-reviews", category: "commerce", icon: ChatsCircle, title: { en: "Auto review management", bn: "অটো রিভিউ ম্যানেজমেন্ট" }, desc: { en: "Reviews are collected, filtered and published on autopilot, and spam never reaches your storefront.", bn: "রিভিউ সংগ্রহ, ফিল্টার ও পাবলিশ হয় অটোমেটিক—স্প্যাম কখনো স্টোরে পৌঁছায় না।" } },
  { id: "brand-create", category: "commerce", icon: Tag, title: { en: "Brand creation system", bn: "ব্র্যান্ড তৈরির সিস্টেম" }, desc: { en: "Launch a new brand with its own name, logo, theme and catalog in minutes.", bn: "নিজস্ব নাম, লোগো, থিম ও ক্যাটালগসহ নতুন ব্র্যান্ড চালু করুন কয়েক মিনিটে।" } },
  { id: "brand-manage", category: "commerce", icon: Storefront, title: { en: "Brand management", bn: "ব্র্যান্ড ম্যানেজমেন্ট" }, desc: { en: "Run every brand you own from one login, with shared stock where you want it.", bn: "এক লগইনে আপনার সব ব্র্যান্ড চালান, চাইলে স্টক শেয়ার করুন।" } },
  { id: "brand-dash", category: "commerce", icon: SquaresFour, title: { en: "A dashboard for every brand", bn: "প্রতিটি ব্র্যান্ডের আলাদা ড্যাশবোর্ড" }, desc: { en: "Each brand gets its own sales, stock and ad numbers so nothing gets mixed up.", bn: "প্রতিটি ব্র্যান্ডের সেলস, স্টক ও অ্যাডের হিসাব আলাদা—কিছুই মিশে যায় না।" } },
  { id: "pwa", category: "commerce", icon: DeviceMobile, title: { en: "Progressive web app", bn: "প্রগ্রেসিভ ওয়েব অ্যাপ (PWA)" }, desc: { en: "Your store and admin panel install on any phone like a native app, with fast offline friendly loading.", bn: "স্টোর ও অ্যাডমিন প্যানেল যেকোনো ফোনে অ্যাপের মতো ইনস্টল হয়, দ্রুত লোড হয়।" } },
  { id: "design", category: "commerce", icon: PaintBrush, title: { en: "Any design you want", bn: "যেকোনো ডিজাইন সম্ভব" }, desc: { en: "We shape the look and the flow around your business and your taste. Nothing is locked to a template.", bn: "আপনার ব্যবসা ও পছন্দ অনুযায়ী ডিজাইন কাস্টমাইজ করি। কোনো টেমপ্লেটে আটকে থাকতে হয় না।" } },

  // Orders and delivery
  { id: "courier", category: "orders", icon: Truck, title: { en: "One click courier delivery", bn: "এক ক্লিকে কুরিয়ার ডেলিভারি" }, desc: { en: "Book Steadfast, Pathao or RedX straight from the order screen. No copy and paste into courier portals.", bn: "অর্ডার স্ক্রিন থেকেই Steadfast, Pathao বা RedX বুক করুন। কুরিয়ার পোর্টালে আর কপি-পেস্ট নয়।" } },
  { id: "status", category: "orders", icon: ArrowsClockwise, title: { en: "Auto order status updates", bn: "অটো অর্ডার স্ট্যাটাস আপডেট" }, desc: { en: "Courier webhooks move every order through picked, shipped, delivered or returned on their own.", bn: "কুরিয়ার থেকে আপডেট এলেই অর্ডার নিজে থেকে picked, shipped, delivered বা returned হয়ে যায়।" } },
  { id: "tracking", category: "orders", icon: MapPinLine, title: { en: "Advanced order tracking", bn: "অ্যাডভান্সড অর্ডার ট্র্যাকিং" }, desc: { en: "See the rider, the delivery time, why a parcel came back and whether the customer picked up the call.", bn: "রাইডারের তথ্য, কখন ডেলিভারি হলো, কেন রিটার্ন হলো, কাস্টমার কল ধরেনি কিনা—সব দেখুন।" } },
  { id: "order-sms", category: "orders", icon: ChatText, title: { en: "Auto SMS on every order", bn: "অর্ডার হলেই অটো SMS" }, desc: { en: "Customers get a confirmation SMS the second they order, and an update at every step after that.", bn: "অর্ডার করার সাথে সাথে কাস্টমার কনফার্মেশন SMS পায়, প্রতিটি ধাপে আপডেটও।" } },
  { id: "sms", category: "orders", icon: PaperPlaneTilt, title: { en: "Customer SMS sending", bn: "কাস্টমারকে SMS পাঠানো" }, desc: { en: "Send offers, restock news and reminders to any segment of your customers from the admin panel.", bn: "অ্যাডমিন প্যানেল থেকে যেকোনো কাস্টমার গ্রুপকে অফার, রিস্টক নিউজ ও রিমাইন্ডার পাঠান।" } },
  { id: "address", category: "orders", icon: MapPin, title: { en: "Auto address detection", bn: "অটো ঠিকানা শনাক্তকরণ" }, desc: { en: "Typed addresses are parsed into district, area and zone so courier booking never fails on a typo.", bn: "লেখা ঠিকানা থেকে জেলা, এলাকা ও জোন অটো বের হয়—বানান ভুলে কুরিয়ার বুকিং আটকায় না।" } },

  // Marketing and ads
  { id: "pixel", category: "growth", icon: FacebookLogo, title: { en: "Facebook Pixel and CAPI", bn: "Facebook Pixel ও CAPI" }, desc: { en: "Browser and server side events are wired in, so Facebook sees every purchase and optimises properly.", bn: "ব্রাউজার ও সার্ভার দুই দিক থেকেই ইভেন্ট যায়, তাই Facebook প্রতিটি পারচেজ দেখে সঠিকভাবে অপটিমাইজ করে।" } },
  { id: "gtm", category: "growth", icon: Code, title: { en: "Google Tag Manager", bn: "Google Tag Manager" }, desc: { en: "Add GA4, Google Ads or any tag without touching code or waiting on a developer.", bn: "কোড না ছুঁয়ে, ডেভেলপারের অপেক্ষা না করে GA4, Google Ads বা যেকোনো ট্যাগ যোগ করুন।" } },
  { id: "seo", category: "growth", icon: MagnifyingGlass, title: { en: "SEO built in", bn: "বিল্ট-ইন SEO" }, desc: { en: "Clean URLs, schema, sitemaps and fast pages, so Google ranks your products and not just your homepage.", bn: "ক্লিন URL, স্কিমা, সাইটম্যাপ আর দ্রুত পেজ—Google শুধু হোমপেজ নয়, প্রতিটি প্রোডাক্ট র‍্যাঙ্ক করে।" } },
  { id: "ads", category: "growth", icon: Megaphone, title: { en: "Facebook ad management", bn: "Facebook অ্যাড ম্যানেজমেন্ট" }, desc: { en: "Create, watch and control your Facebook campaigns from inside the same admin panel.", bn: "একই অ্যাডমিন প্যানেল থেকে Facebook ক্যাম্পেইন তৈরি, মনিটর ও কন্ট্রোল করুন।" } },
  { id: "ad-analytics", category: "growth", icon: ChartLineUp, title: { en: "Facebook ad analytics", bn: "Facebook অ্যাড অ্যানালিটিক্স" }, desc: { en: "Spend, ROAS and cost per order per product, matched against real orders instead of guesses.", bn: "প্রতিটি প্রোডাক্টের খরচ, ROAS ও প্রতি অর্ডারের খরচ—আন্দাজ নয়, আসল অর্ডারের সাথে মিলিয়ে।" } },
  { id: "autopause", category: "growth", icon: PauseCircle, unique: true, title: { en: "Out of stock ads pause themselves", bn: "স্টক শেষ হলে অ্যাড নিজেই বন্ধ" }, desc: { en: "When a product sells out at 3 AM, its Facebook ads stop instantly. You stop paying for clicks you cannot sell to.", bn: "রাত ৩টায় প্রোডাক্ট স্টক আউট হলে তার Facebook অ্যাড সাথে সাথে বন্ধ হয়। যে ক্লিকে বিক্রি সম্ভব না, তার জন্য আর টাকা খরচ নয়।" } },
  { id: "clarity", category: "growth", icon: Eye, title: { en: "Microsoft Clarity", bn: "Microsoft Clarity" }, desc: { en: "Session recordings and heatmaps show exactly where shoppers hesitate, tap or leave.", bn: "সেশন রেকর্ডিং ও হিটম্যাপে দেখুন কাস্টমার কোথায় থামে, ক্লিক করে বা চলে যায়।" } },
  { id: "announce", category: "growth", icon: Megaphone, title: { en: "Announcement system", bn: "অ্যানাউন্সমেন্ট সিস্টেম" }, desc: { en: "Push sale banners, delivery notices and holiday updates across the store in one step.", bn: "সেল ব্যানার, ডেলিভারি নোটিশ ও ছুটির আপডেট এক ধাপে পুরো স্টোরে দেখান।" } },

  // AI suite
  { id: "ai-agent", category: "ai", icon: Robot, title: { en: "AI agent chat", bn: "AI এজেন্ট চ্যাট" }, desc: { en: "A trained agent answers customers on your site and Messenger day and night, in Bangla and English.", bn: "ট্রেইনড AI এজেন্ট দিন-রাত ওয়েবসাইট ও Messenger-এ বাংলা ও ইংরেজিতে কাস্টমারের উত্তর দেয়।" } },
  { id: "ai-vision", category: "ai", icon: ImageSquare, unique: true, title: { en: "AI that reads photos", bn: "ছবি পড়তে পারে এমন AI" }, desc: { en: "Customers can send a screenshot or a photo, and the agent understands what is in it before it replies.", bn: "কাস্টমার স্ক্রিনশট বা ছবি পাঠালে AI ছবিতে কী আছে বুঝে তারপর রিপ্লাই দেয়।" } },
  { id: "ai-search", category: "ai", icon: Scan, unique: true, title: { en: "Search by picture", bn: "ছবি দিয়ে সার্চ" }, desc: { en: "A shopper uploads a picture and the AI finds the matching product in your catalog in seconds.", bn: "কাস্টমার ছবি দিয়ে সার্চ করলে AI কয়েক সেকেন্ডে আপনার ক্যাটালগ থেকে মিলে যাওয়া প্রোডাক্ট খুঁজে দেয়।" } },
  { id: "ai-admin", category: "ai", icon: Sparkle, title: { en: "Admin panel AI", bn: "অ্যাডমিন প্যানেল AI" }, desc: { en: "Ask your dashboard questions like you would ask a manager: what sold best this week, and why?", bn: "ম্যানেজারকে যেভাবে জিজ্ঞেস করেন, সেভাবে ড্যাশবোর্ডকে জিজ্ঞেস করুন: এই সপ্তাহে কী বেশি বিক্রি হলো, কেন?" } },

  // Finance and analytics
  { id: "accounting", category: "finance", icon: Calculator, title: { en: "AI accounting module", bn: "AI অ্যাকাউন্টিং মডিউল" }, desc: { en: "Costs, profit, supply, payables and receivables handled with an accountant's knowledge, built in.", bn: "খরচ, লাভ, সাপ্লাই, দেনা-পাওনা—একজন অ্যাকাউন্ট্যান্টের জ্ঞান নিয়ে বিল্ট-ইন। আলাদা অ্যাকাউন্ট্যান্ট লাগবে না।" } },
  { id: "analytics", category: "finance", icon: ChartPieSlice, title: { en: "Every kind of analytics", bn: "সব ধরনের অ্যানালিটিক্স" }, desc: { en: "Financial, marketing, product and customer analytics in one place, updated live.", bn: "ফাইন্যান্সিয়াল, মার্কেটিং, প্রোডাক্ট ও কাস্টমার অ্যানালিটিক্স এক জায়গায়, লাইভ আপডেট।" } },

  // Teams and records
  { id: "hrm", category: "teams", icon: UsersThree, title: { en: "HRM panel", bn: "HRM প্যানেল" }, desc: { en: "Staff records, attendance, leave and payroll without a separate HR tool.", bn: "স্টাফ রেকর্ড, হাজিরা, ছুটি ও বেতন—আলাদা HR সফটওয়্যার ছাড়াই।" } },
  { id: "crm", category: "teams", icon: AddressBook, title: { en: "CRM panel", bn: "CRM প্যানেল" }, desc: { en: "Every customer's orders, messages and value on one screen, with automatic VIP ranking.", bn: "প্রতিটি কাস্টমারের অর্ডার, মেসেজ ও মূল্য এক স্ক্রিনে, অটো VIP র‍্যাঙ্কিংসহ।" } },
  { id: "activity", category: "teams", icon: ClockCounterClockwise, title: { en: "Activity record", bn: "অ্যাক্টিভিটি রেকর্ড" }, desc: { en: "Every change in the admin panel is logged with who, what and when.", bn: "অ্যাডমিন প্যানেলের প্রতিটি পরিবর্তন রেকর্ড থাকে—কে, কী, কখন।" } },
  { id: "email", category: "teams", icon: EnvelopeSimple, title: { en: "Custom business email", bn: "কাস্টম বিজনেস ইমেইল" }, desc: { en: "Professional addresses on your own domain, like hello@yourbrand.com.", bn: "নিজের ডোমেইনে প্রফেশনাল ইমেইল, যেমন hello@yourbrand.com।" } },

  // Security and edge
  { id: "fraud", category: "edge", icon: ShieldCheck, title: { en: "Fraud check", bn: "ফ্রড চেক" }, desc: { en: "Each order is scored against courier history so fake and high risk orders are flagged before you ship.", bn: "কুরিয়ার হিস্ট্রি দেখে প্রতিটি অর্ডার যাচাই হয়, ফেক ও ঝুঁকিপূর্ণ অর্ডার পাঠানোর আগেই ধরা পড়ে।" } },
  { id: "ip-block", category: "edge", icon: Prohibit, title: { en: "IP block", bn: "IP ব্লক" }, desc: { en: "Block repeat fake orderers and abusive traffic by IP in a single click.", bn: "বারবার ফেক অর্ডারকারী ও ক্ষতিকর ট্রাফিক এক ক্লিকে IP দিয়ে ব্লক করুন।" } },
  { id: "edge-hosting", category: "edge", icon: Cloud, unique: true, title: { en: "Serverless edge hosting", bn: "সার্ভারলেস এজ হোস্টিং" }, desc: { en: "Your site runs on Cloudflare's serverless edge, not on a single VPS you have to babysit.", bn: "আপনার সাইট চলে Cloudflare-এর সার্ভারলেস এজে, এমন কোনো VPS-এ নয় যা সারাক্ষণ দেখভাল করতে হয়।" } },
  { id: "speed", category: "edge", icon: Lightning, unique: true, title: { en: "The fastest stores we have measured", bn: "সবচেয়ে দ্রুত ওয়েবসাইট" }, desc: { en: "A live client store loads in 284 ms, verified on public speed testing platforms.", bn: "একটি লাইভ ক্লায়েন্ট স্টোর লোড হয় ২৮৪ মিলিসেকেন্ডে—একাধিক স্পিড টেস্ট প্ল্যাটফর্মে প্রমাণিত।" } },
  { id: "pitr", category: "edge", icon: Rewind, unique: true, title: { en: "Database time travel", bn: "ডাটাবেস টাইম ট্রাভেল" }, desc: { en: "Restore your data to any second in the past. Deleted an order by mistake? Rewind to one minute before.", bn: "অতীতের যেকোনো সেকেন্ডে ডাটা রিস্টোর করুন। ভুল করে অর্ডার ডিলিট? এক মিনিট আগে ফিরে যান।" } },
  { id: "bandwidth", category: "edge", icon: Globe, unique: true, title: { en: "Zero bandwidth bills", bn: "ব্যান্ডউইথ খরচ শূন্য" }, desc: { en: "Traffic is delivered from the edge, so a viral month never turns into an extra hosting charge.", bn: "ট্রাফিক এজ থেকে ডেলিভারি হয়, তাই ভাইরাল মাসেও কোনো বাড়তি হোস্টিং বিল আসে না।" } },
  { id: "cdn", category: "edge", icon: Database, unique: true, title: { en: "Edge caching everywhere", bn: "সবখানে এজ ক্যাশিং" }, desc: { en: "Pages and products are cached near each visitor, so moving around the store feels instant.", bn: "পেজ ও প্রোডাক্ট ভিজিটরের কাছাকাছি ক্যাশ থাকে, তাই স্টোরে ঘোরাফেরা হয় মুহূর্তেই।" } },
];

export const featureCount = features.length;
