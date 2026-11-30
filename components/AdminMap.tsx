import type { Icon } from "@phosphor-icons/react";
import {
  SquaresFour,
  Package,
  Tag,
  ListBullets,
  Flag,
  Cube,
  ShoppingCart,
  ClipboardText,
  Users,
  Star,
  Ticket,
  ChartBar,
  Eye,
  Megaphone,
  ChartLineUp,
  SpeakerHigh,
  Sparkle,
  AddressBook,
  UsersThree,
  Wallet,
  Factory,
  Calculator,
  Truck,
  ClockCounterClockwise,
  UserGear,
  Prohibit,
  Cloud,
  Heartbeat,
  Gear,
} from "@phosphor-icons/react/dist/ssr";
import type { Lang, T } from "@/lib/i18n";

type Item = { icon: Icon; name: T; desc: T };
type Group = { title: T; items: Item[] };

/* Mirrors the real AutoNovaQ admin sidebar, menu by menu */
const GROUPS: Group[] = [
  {
    title: { en: "Commerce", bn: "কমার্স" },
    items: [
      { icon: SquaresFour, name: { en: "Dashboard", bn: "ড্যাশবোর্ড" }, desc: { en: "Sales, orders and profit at a glance", bn: "বিক্রি, অর্ডার ও লাভ এক নজরে" } },
      { icon: Package, name: { en: "Products", bn: "প্রোডাক্ট" }, desc: { en: "Unlimited products with photos and variants", bn: "ছবি ও ভ্যারিয়েন্টসহ আনলিমিটেড প্রোডাক্ট" } },
      { icon: Tag, name: { en: "Categories", bn: "ক্যাটাগরি" }, desc: { en: "Nested categories for menus and filters", bn: "মেনু ও ফিল্টারের জন্য ক্যাটাগরি" } },
      { icon: ListBullets, name: { en: "Attributes", bn: "অ্যাট্রিবিউট" }, desc: { en: "Size, colour, fabric and any custom option", bn: "সাইজ, কালার, কাপড় বা যেকোনো অপশন" } },
      { icon: Flag, name: { en: "Product flags", bn: "প্রোডাক্ট ফ্ল্যাগ" }, desc: { en: "New, hot, sale and limited badges", bn: "নতুন, হট, সেল, লিমিটেড ব্যাজ" } },
      { icon: Cube, name: { en: "Inventory", bn: "ইনভেন্টরি" }, desc: { en: "Live stock per variant with low stock alerts", bn: "ভ্যারিয়েন্ট অনুযায়ী লাইভ স্টক ও অ্যালার্ট" } },
      { icon: ShoppingCart, name: { en: "Orders", bn: "অর্ডার" }, desc: { en: "One click courier, auto status, auto SMS", bn: "এক ক্লিকে কুরিয়ার, অটো স্ট্যাটাস, অটো SMS" } },
      { icon: ClipboardText, name: { en: "Incomplete orders", bn: "অসম্পূর্ণ অর্ডার" }, desc: { en: "Recover shoppers who left at checkout", bn: "চেকআউটে ছেড়ে যাওয়া কাস্টমার ফেরান" } },
      { icon: Users, name: { en: "Customers", bn: "কাস্টমার" }, desc: { en: "Order history and automatic VIP ranking", bn: "অর্ডার হিস্ট্রি ও অটো VIP র‍্যাঙ্কিং" } },
      { icon: Star, name: { en: "Reviews", bn: "রিভিউ" }, desc: { en: "Collected, filtered and published automatically", bn: "অটো সংগ্রহ, ফিল্টার ও পাবলিশ" } },
      { icon: Ticket, name: { en: "Coupons", bn: "কুপন" }, desc: { en: "Discount codes, limits and expiry", bn: "ডিসকাউন্ট কোড, লিমিট ও মেয়াদ" } },
    ],
  },
  {
    title: { en: "Growth", bn: "গ্রোথ" },
    items: [
      { icon: ChartBar, name: { en: "Analytics", bn: "অ্যানালিটিক্স" }, desc: { en: "Financial, product and customer reports", bn: "ফাইন্যান্স, প্রোডাক্ট ও কাস্টমার রিপোর্ট" } },
      { icon: Eye, name: { en: "Visitors", bn: "ভিজিটর" }, desc: { en: "Live traffic, sources and Clarity sessions", bn: "লাইভ ট্রাফিক, সোর্স ও Clarity সেশন" } },
      { icon: Megaphone, name: { en: "Ad management", bn: "অ্যাড ম্যানেজমেন্ট" }, desc: { en: "Facebook campaigns that pause on zero stock", bn: "স্টক শূন্য হলে বন্ধ হওয়া Facebook ক্যাম্পেইন" } },
      { icon: ChartLineUp, name: { en: "Ad analytics", bn: "অ্যাড অ্যানালিটিক্স" }, desc: { en: "Spend, ROAS and cost per delivered order", bn: "খরচ, ROAS ও প্রতি ডেলিভারড অর্ডারের খরচ" } },
      { icon: SpeakerHigh, name: { en: "Announcements", bn: "অ্যানাউন্সমেন্ট" }, desc: { en: "Store wide banners and notices in one step", bn: "এক ধাপে পুরো স্টোরে ব্যানার ও নোটিশ" } },
      { icon: Sparkle, name: { en: "AI assistant", bn: "AI অ্যাসিস্ট্যান্ট" }, desc: { en: "Ask questions about your own numbers", bn: "নিজের ব্যবসার হিসাব নিয়ে প্রশ্ন করুন" } },
    ],
  },
  {
    title: { en: "Operations", bn: "অপারেশন" },
    items: [
      { icon: AddressBook, name: { en: "CRM", bn: "CRM" }, desc: { en: "Leads, pipeline, follow ups and retention", bn: "লিড, পাইপলাইন, ফলো-আপ ও রিটেনশন" } },
      { icon: UsersThree, name: { en: "HRM", bn: "HRM" }, desc: { en: "Staff records, attendance and leave", bn: "স্টাফ রেকর্ড, হাজিরা ও ছুটি" } },
      { icon: Wallet, name: { en: "Payroll", bn: "পেরোল" }, desc: { en: "Monthly salary run, bonuses and payslips", bn: "মাসিক বেতন, বোনাস ও পে-স্লিপ" } },
      { icon: Factory, name: { en: "ERP", bn: "ERP" }, desc: { en: "Warehouses, purchasing and supply chain", bn: "ওয়্যারহাউস, ক্রয় ও সাপ্লাই চেইন" } },
      { icon: Calculator, name: { en: "Accounting", bn: "অ্যাকাউন্টিং" }, desc: { en: "Ledger, cost, profit, VAT and statements", bn: "লেজার, খরচ, লাভ, VAT ও স্টেটমেন্ট" } },
      { icon: Truck, name: { en: "Couriers", bn: "কুরিয়ার" }, desc: { en: "Steadfast, Pathao and RedX with rider tracking", bn: "রাইডার ট্র্যাকিংসহ Steadfast, Pathao, RedX" } },
    ],
  },
  {
    title: { en: "System", bn: "সিস্টেম" },
    items: [
      { icon: ClockCounterClockwise, name: { en: "Activity log", bn: "অ্যাক্টিভিটি লগ" }, desc: { en: "Who changed what, and when", bn: "কে কী বদলালো, কখন" } },
      { icon: UserGear, name: { en: "Staff", bn: "স্টাফ" }, desc: { en: "Roles and permissions for every person", bn: "প্রত্যেকের রোল ও পারমিশন" } },
      { icon: Prohibit, name: { en: "Blocked IPs", bn: "ব্লকড IP" }, desc: { en: "Stop fake orderers and abusive traffic", bn: "ফেক অর্ডারকারী ও ক্ষতিকর ট্রাফিক বন্ধ" } },
      { icon: Cloud, name: { en: "Cloud usage", bn: "ক্লাউড ব্যবহার" }, desc: { en: "Requests and storage on the edge, billed ৳0", bn: "এজে রিকোয়েস্ট ও স্টোরেজ, বিল ৳০" } },
      { icon: Heartbeat, name: { en: "System health", bn: "সিস্টেম হেলথ" }, desc: { en: "Uptime, speed and integrations status", bn: "আপটাইম, স্পিড ও ইন্টিগ্রেশন স্ট্যাটাস" } },
      { icon: Gear, name: { en: "Settings", bn: "সেটিংস" }, desc: { en: "Store, payments, SMS, email and domain", bn: "স্টোর, পেমেন্ট, SMS, ইমেইল ও ডোমেইন" } },
    ],
  },
];

export const adminMenuCount = GROUPS.reduce((n, g) => n + g.items.length, 0);

export default function AdminMap({ lang }: { lang: Lang }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {GROUPS.map((g, gi) => (
        <div key={g.title.en} data-reveal style={{ ["--d" as string]: gi }} className="rounded-3xl border border-line bg-surface p-3">
          <p className="label px-3 pb-2 pt-3 text-signal">{g.title[lang]}</p>
          <ul className="flex flex-col">
            {g.items.map((it) => (
              <li key={it.name.en} className="group flex gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-elevated">
                <it.icon size={18} className="mt-0.5 shrink-0 text-fg-2 transition-colors duration-300 group-hover:text-signal" />
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium text-fg">{it.name[lang]}</span>
                  <span className="block text-[12px] leading-snug text-fg-3">{it.desc[lang]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
