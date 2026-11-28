import type { T } from "./i18n";

/**
 * Feature stories: one per animated card on the home page, each rendered as a
 * blog style article at /blog/<slug>/ (and /bn/blog/<slug>/).
 */
export type Story = {
  slug: string;
  visual: VisualKey;
  group: "sell" | "grow" | "run" | "edge";
  title: T;
  card: T;
  lead: T;
  problem: { h: T; p: T };
  how: T[];
  sections: { h: T; p: T }[];
  benefits: T[];
  minutes: number;
  related: string[];
};

export type VisualKey =
  | "orders"
  | "rider"
  | "stock"
  | "chat"
  | "image"
  | "ads"
  | "tracking"
  | "profit"
  | "fraud"
  | "timetravel"
  | "scale"
  | "bandwidth"
  | "edge"
  | "speed"
  | "team";

export const groups: Record<Story["group"], T> = {
  sell: { en: "Sell and deliver", bn: "বিক্রি ও ডেলিভারি" },
  grow: { en: "Grow with AI and ads", bn: "AI ও অ্যাডে গ্রোথ" },
  run: { en: "Run the business", bn: "ব্যবসা পরিচালনা" },
  edge: { en: "Edge infrastructure", bn: "এজ ইনফ্রাস্ট্রাকচার" },
};

export const stories: Story[] = [
  {
    slug: "orders-on-autopilot",
    visual: "orders",
    group: "sell",
    minutes: 4,
    title: { en: "Orders on autopilot", bn: "অটোপাইলটে অর্ডার" },
    card: { en: "Every order deducts stock, books the courier and texts the customer, with zero typing.", bn: "প্রতিটি অর্ডারে স্টক কাটে, কুরিয়ার বুক হয়, কাস্টমার SMS পায়—কোনো টাইপ ছাড়াই।" },
    lead: {
      en: "From the second a customer taps “Order”, AutoNovaQ updates stock, books Steadfast, Pathao or RedX in one click, moves the status on its own and sends an SMS. Your team stops copying addresses between screens.",
      bn: "কাস্টমার “অর্ডার” চাপার মুহূর্ত থেকেই AutoNovaQ স্টক আপডেট করে, এক ক্লিকে Steadfast, Pathao বা RedX বুক করে, নিজে থেকেই স্ট্যাটাস বদলায় আর SMS পাঠায়। আপনার টিমকে আর এক স্ক্রিন থেকে আরেক স্ক্রিনে ঠিকানা কপি করতে হয় না।",
    },
    problem: {
      h: { en: "The old way: the same order, typed three times", bn: "পুরোনো পদ্ধতি: একই অর্ডার তিনবার টাইপ" },
      p: {
        en: "Most sellers write each order into Excel, then retype the name, phone, address and COD amount into a courier portal, then message the customer by hand. Two or three people spend their day on data entry, and one typo sends a parcel to the wrong district.",
        bn: "বেশিরভাগ সেলার প্রতিটি অর্ডার আগে Excel-এ লেখেন, তারপর কুরিয়ার ওয়েবসাইটে আবার নাম, ফোন, ঠিকানা, COD টাইপ করেন, তারপর হাতে কাস্টমারকে মেসেজ দেন। ২-৩ জন লোকের সারাদিন যায় ডাটা এন্ট্রিতে, আর একটা বানান ভুলে পার্সেল চলে যায় ভুল জেলায়।",
      },
    },
    how: [
      { en: "The order lands in your dashboard with stock deducted per size and colour.", bn: "অর্ডার ড্যাশবোর্ডে আসে, সাইজ ও কালার অনুযায়ী স্টক কেটে যায়।" },
      { en: "Auto address detection splits the address into district, area and zone, then one click books the courier.", bn: "অটো অ্যাড্রেস ডিটেকশন ঠিকানা থেকে জেলা, এলাকা ও জোন আলাদা করে, তারপর এক ক্লিকে কুরিয়ার বুক।" },
      { en: "Courier webhooks move the order through shipped, delivered or returned, and the customer gets an SMS at each step.", bn: "কুরিয়ারের আপডেটে অর্ডার নিজে থেকেই shipped, delivered বা returned হয়, প্রতিটি ধাপে কাস্টমার SMS পায়।" },
    ],
    sections: [
      {
        h: { en: "Built for Bangladeshi couriers", bn: "বাংলাদেশি কুরিয়ারের জন্য তৈরি" },
        p: {
          en: "Steadfast, Pathao and RedX are connected through their official APIs, with batch booking, delivery voucher export and COD reconciliation. New couriers can be added on request.",
          bn: "Steadfast, Pathao ও RedX অফিসিয়াল API দিয়ে যুক্ত, সাথে ব্যাচ বুকিং, ডেলিভারি ভাউচার এক্সপোর্ট ও COD হিসাব মেলানো। চাইলে নতুন কুরিয়ারও যোগ করা যায়।",
        },
      },
      {
        h: { en: "Customers stay informed without a single call", bn: "একটা কলও না করে কাস্টমার সব জানে" },
        p: {
          en: "An SMS goes out the moment someone orders, and again when the parcel ships and arrives. Fewer “where is my order?” calls, fewer cancellations, and more trust in your brand.",
          bn: "অর্ডার করা মাত্রই SMS যায়, পার্সেল শিপ হলে ও পৌঁছালে আবার। “অর্ডার কোথায়?” কল কমে, ক্যানসেলেশন কমে, ব্র্যান্ডের ওপর আস্থা বাড়ে।",
        },
      },
    ],
    benefits: [
      { en: "One click courier booking", bn: "এক ক্লিকে কুরিয়ার বুকিং" },
      { en: "Automatic order status updates", bn: "অটো অর্ডার স্ট্যাটাস আপডেট" },
      { en: "Auto SMS on every order", bn: "প্রতিটি অর্ডারে অটো SMS" },
      { en: "Auto address detection", bn: "অটো ঠিকানা শনাক্তকরণ" },
      { en: "Batch booking and voucher export", bn: "ব্যাচ বুকিং ও ভাউচার এক্সপোর্ট" },
    ],
    related: ["live-delivery-tracking", "inventory-that-never-lies", "fraud-shield"],
  },
  {
    slug: "live-delivery-tracking",
    visual: "rider",
    group: "sell",
    minutes: 3,
    title: { en: "Delivery tracking down to the rider", bn: "রাইডার পর্যন্ত ডেলিভারি ট্র্যাকিং" },
    card: { en: "See the rider, the delivery time, why a parcel returned and whether the customer answered.", bn: "রাইডার কে, কখন ডেলিভারি, কেন রিটার্ন, কাস্টমার কল ধরেছে কিনা—সব দেখুন।" },
    lead: {
      en: "Advanced order tracking gives you more than “in transit”. You see who the rider is, when the parcel was delivered, why it came back and whether the customer picked up the phone.",
      bn: "অ্যাডভান্সড অর্ডার ট্র্যাকিং শুধু “in transit” দেখায় না। রাইডার কে, পার্সেল কখন ডেলিভারি হলো, কেন ফেরত এলো, কাস্টমার ফোন ধরেছে কিনা—সব দেখায়।",
    },
    problem: {
      h: { en: "Returns you cannot explain cost you twice", bn: "অজানা কারণে রিটার্ন মানে দুবার ক্ষতি" },
      p: {
        en: "When a parcel returns, you pay delivery both ways and rarely learn why. Was the customer unreachable, did they refuse, or did the rider never call? Without answers, the same mistakes repeat every week.",
        bn: "পার্সেল রিটার্ন হলে দুই দিকের ডেলিভারি চার্জ যায়, অথচ কারণ জানা যায় না। কাস্টমার ফোন ধরেননি, নিতে চাননি, নাকি রাইডার কলই করেননি? উত্তর না জানলে একই ভুল প্রতি সপ্তাহে হয়।",
      },
    },
    how: [
      { en: "Every courier event is pulled into the order timeline automatically.", bn: "কুরিয়ারের প্রতিটি আপডেট অটোমেটিক অর্ডার টাইমলাইনে আসে।" },
      { en: "Rider details, call attempts and delivery time are shown on the order.", bn: "রাইডারের তথ্য, কল করার চেষ্টা আর ডেলিভারির সময় অর্ডারেই দেখা যায়।" },
      { en: "Return reasons are recorded and rolled up into return rate reports.", bn: "রিটার্নের কারণ রেকর্ড হয়, আর রিটার্ন রেট রিপোর্টে যোগ হয়।" },
    ],
    sections: [
      {
        h: { en: "Fix the cause, not the symptom", bn: "লক্ষণ নয়, কারণ ঠিক করুন" },
        p: {
          en: "Return reports by area, product and reason show where problems start. Many unreachable customers in one zone? Ask for an advance there. One product returned often? Check the photos or the sizing.",
          bn: "এলাকা, প্রোডাক্ট ও কারণভিত্তিক রিটার্ন রিপোর্ট দেখায় সমস্যা কোথায় শুরু। এক জোনে অনেকে ফোন ধরছে না? সেখানে অ্যাডভান্স নিন। একটা প্রোডাক্ট বারবার ফেরত আসছে? ছবি বা সাইজ চার্ট দেখুন।",
        },
      },
      {
        h: { en: "Answer customers in seconds", bn: "সেকেন্ডেই কাস্টমারকে উত্তর দিন" },
        p: {
          en: "When someone asks where their parcel is, your team and the AI agent see the same live timeline and can reply instantly with the rider's status.",
          bn: "কেউ পার্সেলের খোঁজ নিলে আপনার টিম আর AI এজেন্ট একই লাইভ টাইমলাইন দেখে, রাইডারের অবস্থাসহ সাথে সাথে উত্তর দিতে পারে।",
        },
      },
    ],
    benefits: [
      { en: "Rider name and contact on each order", bn: "প্রতিটি অর্ডারে রাইডারের নাম ও যোগাযোগ" },
      { en: "Exact delivery time", bn: "সঠিক ডেলিভারি সময়" },
      { en: "Return reasons recorded", bn: "রিটার্নের কারণ রেকর্ড" },
      { en: "Call attempt history", bn: "কল করার চেষ্টার হিস্ট্রি" },
      { en: "Return rate reports", bn: "রিটার্ন রেট রিপোর্ট" },
    ],
    related: ["orders-on-autopilot", "fraud-shield", "ai-sales-agent"],
  },
  {
    slug: "inventory-that-never-lies",
    visual: "stock",
    group: "sell",
    minutes: 3,
    title: { en: "Inventory that never lies", bn: "যে ইনভেন্টরি কখনো ভুল বলে না" },
    card: { en: "Unlimited products with stock per size and colour, updated the moment something sells.", bn: "আনলিমিটেড প্রোডাক্ট, সাইজ ও কালার অনুযায়ী স্টক—বিক্রি হলেই আপডেট।" },
    lead: {
      en: "Create as many products and variants as you like. Stock is tracked per size and colour, deducted the instant an order lands, and you get an alert before anything runs out.",
      bn: "যত খুশি প্রোডাক্ট ও ভ্যারিয়েন্ট তৈরি করুন। সাইজ ও কালার অনুযায়ী স্টক ট্র্যাক হয়, অর্ডার আসা মাত্রই কাটে, আর কিছু শেষ হওয়ার আগেই অ্যালার্ট পান।",
    },
    problem: {
      h: { en: "Overselling is the most expensive mistake", bn: "স্টকের বাইরে বিক্রি সবচেয়ে দামি ভুল" },
      p: {
        en: "When stock lives in Excel, sales and counts drift apart. Size and colour mismatches mean you sell items you do not have, then call customers to cancel, and lose them for good.",
        bn: "স্টক Excel-এ থাকলে বিক্রি আর হিসাব আলাদা হয়ে যায়। সাইজ-কালারের গরমিলে যা নেই তাও বিক্রি হয়ে যায়, তারপর কাস্টমারকে ফোন করে ক্যানসেল—আর সেই কাস্টমার চিরতরে হারান।",
      },
    },
    how: [
      { en: "Add products with photos, sizes, colours and codes, with no limits.", bn: "ছবি, সাইজ, কালার ও কোডসহ প্রোডাক্ট যোগ করুন, কোনো লিমিট ছাড়া।" },
      { en: "Every sale, return and adjustment updates stock in real time.", bn: "প্রতিটি বিক্রি, রিটার্ন ও সমন্বয়ে রিয়েল-টাইমে স্টক আপডেট হয়।" },
      { en: "Low stock alerts fire early, and sold out items stop selling and stop advertising.", bn: "স্টক কমলে আগেই অ্যালার্ট, আর শেষ হলে বিক্রি ও অ্যাড দুটোই বন্ধ।" },
    ],
    sections: [
      {
        h: { en: "Find anything instantly", bn: "যেকোনো কিছু মুহূর্তেই খুঁজুন" },
        p: {
          en: "Search by code, colour or description, update in bulk, and see which products sell fastest with ABC analysis and sales forecasting.",
          bn: "কোড, কালার বা বিবরণ দিয়ে সার্চ, বাল্ক আপডেট, আর ABC অ্যানালাইসিস ও সেলস ফোরকাস্টিং দিয়ে দেখুন কোন প্রোডাক্ট সবচেয়ে দ্রুত বিক্রি হয়।",
        },
      },
      {
        h: { en: "Grows into a full warehouse system", bn: "পূর্ণ ওয়্যারহাউস সিস্টেম পর্যন্ত বাড়ে" },
        p: {
          en: "When you need it, switch on multi warehouse stock, barcodes, batch and expiry tracking, purchase orders and landed cost from the ERP module.",
          bn: "দরকার হলে ERP মডিউল থেকে মাল্টি ওয়্যারহাউস স্টক, বারকোড, ব্যাচ ও এক্সপায়ারি ট্র্যাকিং, পারচেজ অর্ডার আর ল্যান্ডেড কস্ট চালু করুন।",
        },
      },
    ],
    benefits: [
      { en: "Unlimited products and variants", bn: "আনলিমিটেড প্রোডাক্ট ও ভ্যারিয়েন্ট" },
      { en: "Real time stock per size and colour", bn: "সাইজ ও কালার অনুযায়ী রিয়েল-টাইম স্টক" },
      { en: "Low stock alerts", bn: "লো স্টক অ্যালার্ট" },
      { en: "Bulk updates and instant search", bn: "বাল্ক আপডেট ও ইনস্ট্যান্ট সার্চ" },
      { en: "ABC analysis and forecasting", bn: "ABC অ্যানালাইসিস ও ফোরকাস্টিং" },
    ],
    related: ["ads-that-pause-themselves", "orders-on-autopilot", "ai-accountant"],
  },
  {
    slug: "ai-sales-agent",
    visual: "chat",
    group: "grow",
    minutes: 4,
    title: { en: "An AI agent that replies to every message", bn: "প্রতিটি মেসেজের উত্তর দেয় এমন AI এজেন্ট" },
    card: { en: "Answers Messenger and website chats in Bangla or English, reads photos and places orders, at 3 AM too.", bn: "Messenger ও ওয়েবসাইটে বাংলা-ইংরেজিতে উত্তর দেয়, ছবি পড়ে, অর্ডার নেয়—রাত ৩টাতেও।" },
    lead: {
      en: "The AutoNovaQ agent is trained on your catalog, prices, stock and delivery rules. It replies to customers in seconds, understands the photos they send and places the order, while your team sleeps.",
      bn: "AutoNovaQ এজেন্ট আপনার ক্যাটালগ, দাম, স্টক আর ডেলিভারির নিয়মে ট্রেইনড। সেকেন্ডেই কাস্টমারকে উত্তর দেয়, পাঠানো ছবি বোঝে, আর অর্ডার নিয়ে নেয়—আপনার টিম ঘুমালেও।",
    },
    problem: {
      h: { en: "Every unanswered message is a lost sale", bn: "উত্তর না পাওয়া প্রতিটি মেসেজ মানে হারানো বিক্রি" },
      p: {
        en: "Customers message at night, during Friday prayers and during sales rushes. If nobody answers within minutes, they buy from the next page in their feed.",
        bn: "কাস্টমার মেসেজ দেয় রাতে, জুমার সময়, সেলের ভিড়ে। কয়েক মিনিটে উত্তর না পেলে তারা ফিডের পরের পেজ থেকেই কিনে ফেলে।",
      },
    },
    how: [
      { en: "The agent syncs your live catalog, stock, prices and policies.", bn: "এজেন্ট আপনার লাইভ ক্যাটালগ, স্টক, দাম ও পলিসি সিঙ্ক করে।" },
      { en: "It answers in the customer's language, reads screenshots and photos, and suggests the right product and size.", bn: "কাস্টমারের ভাষায় উত্তর দেয়, স্ক্রিনশট ও ছবি পড়ে, সঠিক প্রোডাক্ট ও সাইজ সাজেস্ট করে।" },
      { en: "It creates the order, and hands complex chats to your team with full context.", bn: "অর্ডার তৈরি করে, আর জটিল চ্যাট পুরো প্রেক্ষাপটসহ আপনার টিমের কাছে দেয়।" },
    ],
    sections: [
      {
        h: { en: "Speaks like your customers", bn: "কাস্টমারের ভাষায় কথা বলে" },
        p: {
          en: "Bangla, English and the Banglish mix people really type. You choose the tone, the agent keeps it consistent across every chat.",
          bn: "বাংলা, ইংরেজি আর মানুষ আসলে যে বাংলিশ লেখে—সব। টোন আপনি ঠিক করুন, এজেন্ট প্রতিটি চ্যাটে তা বজায় রাখে।",
        },
      },
      {
        h: { en: "Also looks after your reviews", bn: "রিভিউও দেখাশোনা করে" },
        p: {
          en: "After delivery the system asks for a review, filters spam and abuse, and publishes genuine reviews with photos on the product page automatically.",
          bn: "ডেলিভারির পর সিস্টেম রিভিউ চায়, স্প্যাম ও বাজে মন্তব্য ফিল্টার করে, আর ছবিসহ আসল রিভিউ অটোমেটিক প্রোডাক্ট পেজে পাবলিশ করে।",
        },
      },
    ],
    benefits: [
      { en: "Replies 24 hours a day", bn: "২৪ ঘণ্টা রিপ্লাই" },
      { en: "Bangla, English and Banglish", bn: "বাংলা, ইংরেজি ও বাংলিশ" },
      { en: "Reads photos and screenshots", bn: "ছবি ও স্ক্রিনশট পড়ে" },
      { en: "Places orders in the chat", bn: "চ্যাটেই অর্ডার নেয়" },
      { en: "Auto review management", bn: "অটো রিভিউ ম্যানেজমেন্ট" },
    ],
    related: ["search-by-picture", "ai-accountant", "orders-on-autopilot"],
  },
  {
    slug: "search-by-picture",
    visual: "image",
    group: "grow",
    minutes: 3,
    title: { en: "Search by picture", bn: "ছবি দিয়ে সার্চ" },
    card: { en: "A customer sends a photo, the AI finds the matching product in your catalog in seconds.", bn: "কাস্টমার ছবি পাঠায়, AI কয়েক সেকেন্ডে ক্যাটালগ থেকে মিলে যাওয়া প্রোডাক্ট খুঁজে দেয়।" },
    lead: {
      en: "Half of your customers do not know the product name. They have a screenshot of a post or a photo of something a friend wore. AutoNovaQ turns that picture into a search.",
      bn: "অর্ধেক কাস্টমার প্রোডাক্টের নাম জানে না। তাদের কাছে থাকে পোস্টের স্ক্রিনশট বা বন্ধুর পরা কিছুর ছবি। AutoNovaQ সেই ছবিকেই সার্চে বদলে দেয়।",
    },
    problem: {
      h: { en: "“Do you have this?” should not take ten minutes", bn: "“এটা আছে?” জানতে দশ মিনিট লাগা উচিত না" },
      p: {
        en: "Today someone on your team scrolls the catalog trying to match a blurry photo. It is slow, it is guesswork, and the customer waits.",
        bn: "এখন আপনার টিমের কেউ ঝাপসা একটা ছবি মেলাতে পুরো ক্যাটালগ স্ক্রল করে। সময় লাগে, আন্দাজে চলে, আর কাস্টমার অপেক্ষা করে।",
      },
    },
    how: [
      { en: "The customer sends a photo in Messenger or uploads it in your store search.", bn: "কাস্টমার Messenger-এ ছবি পাঠায় বা স্টোর সার্চে আপলোড করে।" },
      { en: "The AI reads colour, pattern and shape and compares it with your catalog.", bn: "AI রং, প্যাটার্ন ও আকৃতি দেখে ক্যাটালগের সাথে মেলায়।" },
      { en: "It replies with the best match, sizes in stock and close alternatives.", bn: "সবচেয়ে মেলা প্রোডাক্ট, স্টকে থাকা সাইজ আর কাছাকাছি বিকল্পসহ উত্তর দেয়।" },
    ],
    sections: [
      {
        h: { en: "Works where your customers already are", bn: "কাস্টমার যেখানে, সেখানেই কাজ করে" },
        p: {
          en: "Picture search runs inside the AI agent on Messenger and in your website search bar, so shoppers never need to learn anything new.",
          bn: "ছবি দিয়ে সার্চ চলে Messenger-এর AI এজেন্টে আর ওয়েবসাইটের সার্চ বারে, তাই কাস্টমারকে নতুন কিছু শিখতে হয় না।",
        },
      },
      {
        h: { en: "Out of stock? Offer the next best thing", bn: "স্টক নেই? সবচেয়ে কাছের বিকল্প দিন" },
        p: {
          en: "When the exact item is sold out, the AI suggests the closest products that are in stock, so the conversation still ends in an order.",
          bn: "ঠিক প্রোডাক্টটা স্টক আউট হলে AI স্টকে থাকা সবচেয়ে কাছের প্রোডাক্ট সাজেস্ট করে, যাতে কথোপকথন শেষ হয় অর্ডারে।",
        },
      },
    ],
    benefits: [
      { en: "Photo search in Messenger and on site", bn: "Messenger ও সাইটে ছবি দিয়ে সার্চ" },
      { en: "Matches colour, pattern and shape", bn: "রং, প্যাটার্ন ও আকৃতি মেলায়" },
      { en: "Shows sizes in stock", bn: "স্টকে থাকা সাইজ দেখায়" },
      { en: "Suggests alternatives", bn: "বিকল্প সাজেস্ট করে" },
      { en: "Answers in seconds", bn: "সেকেন্ডেই উত্তর" },
    ],
    related: ["ai-sales-agent", "inventory-that-never-lies", "tracking-and-growth"],
  },
  {
    slug: "ads-that-pause-themselves",
    visual: "ads",
    group: "grow",
    minutes: 4,
    title: { en: "Facebook ads that pause themselves", bn: "নিজে থেকে বন্ধ হয় এমন Facebook অ্যাড" },
    card: { en: "When a product sells out at 3 AM, its ads stop instantly. No dollars burned overnight.", bn: "রাত ৩টায় প্রোডাক্ট স্টক আউট হলে অ্যাড সাথে সাথে বন্ধ। রাতভর ডলার পোড়ে না।" },
    lead: {
      en: "AutoNovaQ links every product to its Facebook ads. The moment stock hits zero, the matching ads pause automatically. Ad management and ad analytics live in the same admin panel.",
      bn: "AutoNovaQ প্রতিটি প্রোডাক্টকে তার Facebook অ্যাডের সাথে যুক্ত রাখে। স্টক শূন্য হওয়া মাত্র সংশ্লিষ্ট অ্যাড অটো বন্ধ হয়। অ্যাড ম্যানেজমেন্ট ও অ্যাড অ্যানালিটিক্স একই অ্যাডমিন প্যানেলে।",
    },
    problem: {
      h: { en: "Ads do not know your stock", bn: "অ্যাড আপনার স্টক জানে না" },
      p: {
        en: "You are asleep at 3 AM. Customers buy the last pieces, stock hits zero, but the ad keeps running and keeps charging you for clicks you can never turn into orders.",
        bn: "রাত ৩টায় আপনি ঘুমিয়ে। কাস্টমাররা শেষ পিসগুলো কিনে স্টক শূন্য করে দিল, কিন্তু অ্যাড চলতেই থাকে—যে ক্লিক কখনো অর্ডার হবে না, তার জন্যও টাকা কাটে।",
      },
    },
    how: [
      { en: "Connect your Facebook ad account and link products to campaigns.", bn: "Facebook অ্যাড অ্যাকাউন্ট যুক্ত করে প্রোডাক্টকে ক্যাম্পেইনের সাথে লিংক করুন।" },
      { en: "When stock reaches zero, the linked ads pause within seconds.", bn: "স্টক শূন্য হলে সেকেন্ডের মধ্যে লিংক করা অ্যাড বন্ধ হয়।" },
      { en: "Restock, and resume with one click. Saved spend shows in your dashboard.", bn: "রিস্টক করুন, এক ক্লিকে আবার চালু করুন। বাঁচানো খরচ ড্যাশবোর্ডে দেখায়।" },
    ],
    sections: [
      {
        h: { en: "Ad analytics matched to real orders", bn: "আসল অর্ডারের সাথে মেলানো অ্যাড অ্যানালিটিক্স" },
        p: {
          en: "See spend, ROAS and cost per order for every product, measured against orders that were actually delivered, not just the numbers Facebook reports.",
          bn: "প্রতিটি প্রোডাক্টের খরচ, ROAS ও প্রতি অর্ডারের খরচ দেখুন—শুধু Facebook-এর দেখানো সংখ্যা নয়, আসলে ডেলিভারি হওয়া অর্ডারের সাথে মিলিয়ে।",
        },
      },
      {
        h: { en: "Manage campaigns without leaving the panel", bn: "প্যানেল না ছেড়েই ক্যাম্পেইন ম্যানেজ" },
        p: {
          en: "Create, watch and control campaigns next to your stock and profit numbers, so every budget decision is made with the full picture.",
          bn: "স্টক ও লাভের হিসাবের পাশেই ক্যাম্পেইন তৈরি, মনিটর ও কন্ট্রোল করুন, যাতে প্রতিটি বাজেট সিদ্ধান্ত হয় পুরো চিত্র দেখে।",
        },
      },
    ],
    benefits: [
      { en: "Automatic pause on zero stock", bn: "স্টক শূন্য হলে অটো বন্ধ" },
      { en: "One click resume after restock", bn: "রিস্টকে এক ক্লিকে চালু" },
      { en: "Spend, ROAS and cost per order", bn: "খরচ, ROAS ও প্রতি অর্ডারের খরচ" },
      { en: "Campaign management in one place", bn: "এক জায়গায় ক্যাম্পেইন ম্যানেজমেন্ট" },
      { en: "Saved spend reports", bn: "বাঁচানো খরচের রিপোর্ট" },
    ],
    related: ["inventory-that-never-lies", "tracking-and-growth", "ai-accountant"],
  },
  {
    slug: "tracking-and-growth",
    visual: "tracking",
    group: "grow",
    minutes: 3,
    title: { en: "Pixel, GTM, SEO and Clarity, wired in", bn: "Pixel, GTM, SEO আর Clarity—আগে থেকেই যুক্ত" },
    card: { en: "Every view, cart and purchase reaches Facebook, Google and Clarity, and Google ranks every product.", bn: "প্রতিটি ভিউ, কার্ট ও পারচেজ পৌঁছায় Facebook, Google ও Clarity-তে, আর Google প্রতিটি প্রোডাক্ট র‍্যাঙ্ক করে।" },
    lead: {
      en: "Facebook Pixel with the Conversions API, Google Tag Manager, GA4, Microsoft Clarity and technical SEO come set up. Your ads learn from every real purchase, and your products show up in search.",
      bn: "Conversions API সহ Facebook Pixel, Google Tag Manager, GA4, Microsoft Clarity আর টেকনিক্যাল SEO সেটআপ করা থাকে। অ্যাড শেখে প্রতিটি আসল পারচেজ থেকে, আর প্রোডাক্ট আসে সার্চে।",
    },
    problem: {
      h: { en: "Broken tracking makes ads expensive", bn: "ভুল ট্র্যাকিং অ্যাডকে দামি করে" },
      p: {
        en: "When the pixel misses purchases, Facebook optimises for the wrong people and your cost per order climbs. Most stores never notice because nobody checks.",
        bn: "পিক্সেল পারচেজ মিস করলে Facebook ভুল মানুষের জন্য অপটিমাইজ করে, প্রতি অর্ডারের খরচ বাড়ে। বেশিরভাগ স্টোর টেরই পায় না, কারণ কেউ চেক করে না।",
      },
    },
    how: [
      { en: "Browser and server side events are sent for every key step of the journey.", bn: "যাত্রার প্রতিটি গুরুত্বপূর্ণ ধাপে ব্রাউজার ও সার্ভার দুই দিক থেকে ইভেন্ট যায়।" },
      { en: "GTM lets you add GA4, Google Ads or any tag without a developer.", bn: "GTM দিয়ে ডেভেলপার ছাড়াই GA4, Google Ads বা যেকোনো ট্যাগ যোগ করুন।" },
      { en: "Clarity heatmaps and recordings show where shoppers hesitate.", bn: "Clarity-র হিটম্যাপ ও রেকর্ডিং দেখায় কাস্টমার কোথায় আটকে যায়।" },
    ],
    sections: [
      {
        h: { en: "SEO that ranks products, not just the homepage", bn: "শুধু হোমপেজ নয়, প্রোডাক্টও র‍্যাঙ্ক করে এমন SEO" },
        p: {
          en: "Clean URLs, product schema, sitemaps and fast pages give every product a real chance in Google, which means free traffic that grows over time.",
          bn: "ক্লিন URL, প্রোডাক্ট স্কিমা, সাইটম্যাপ আর দ্রুত পেজ প্রতিটি প্রোডাক্টকে Google-এ আসল সুযোগ দেয়—মানে সময়ের সাথে বাড়তে থাকা ফ্রি ট্রাফিক।",
        },
      },
      {
        h: { en: "Announcements in one step", bn: "এক ধাপে অ্যানাউন্সমেন্ট" },
        p: {
          en: "The announcement system pushes sale banners, delivery notices and holiday updates across the whole store instantly, then removes them on schedule.",
          bn: "অ্যানাউন্সমেন্ট সিস্টেম সেল ব্যানার, ডেলিভারি নোটিশ ও ছুটির আপডেট সাথে সাথে পুরো স্টোরে দেখায়, তারপর সময়মতো সরিয়ে দেয়।",
        },
      },
    ],
    benefits: [
      { en: "Facebook Pixel and Conversions API", bn: "Facebook Pixel ও Conversions API" },
      { en: "Google Tag Manager and GA4", bn: "Google Tag Manager ও GA4" },
      { en: "Microsoft Clarity setup", bn: "Microsoft Clarity সেটআপ" },
      { en: "Technical SEO and sitemaps", bn: "টেকনিক্যাল SEO ও সাইটম্যাপ" },
      { en: "Announcement system", bn: "অ্যানাউন্সমেন্ট সিস্টেম" },
    ],
    related: ["ads-that-pause-themselves", "fastest-website", "search-by-picture"],
  },
  {
    slug: "ai-accountant",
    visual: "profit",
    group: "run",
    minutes: 4,
    title: { en: "An accountant and analyst, built in", bn: "বিল্ট-ইন অ্যাকাউন্ট্যান্ট ও অ্যানালিস্ট" },
    card: { en: "True profit every day after cost, ads and delivery, plus an AI you can ask about your numbers.", bn: "খরচ, অ্যাড ও ডেলিভারি বাদে প্রতিদিনের আসল লাভ, আর হিসাব নিয়ে প্রশ্ন করার মতো AI।" },
    lead: {
      en: "The integrated accounting module has an accountant's knowledge. It books every sale, purchase, return, delivery fee and ad cost on its own, and the admin AI answers questions about your business in plain words.",
      bn: "ইন্টিগ্রেটেড অ্যাকাউন্টিং মডিউলে একজন অ্যাকাউন্ট্যান্টের জ্ঞান আছে। প্রতিটি বিক্রি, কেনা, রিটার্ন, ডেলিভারি চার্জ ও অ্যাড খরচ নিজেই হিসাবে তোলে, আর অ্যাডমিন AI সহজ ভাষায় ব্যবসার প্রশ্নের উত্তর দেয়।",
    },
    problem: {
      h: { en: "Most sellers learn their profit at month end", bn: "বেশিরভাগ সেলার লাভ জানেন মাস শেষে" },
      p: {
        en: "Buying price, selling price, returns and ad spend sit in different places. At the end of the day nobody is sure what the business actually earned.",
        bn: "কেনা দাম, বিক্রির দাম, রিটার্ন আর অ্যাড খরচ থাকে আলাদা আলাদা জায়গায়। দিন শেষে ব্যবসা আসলে কত আয় করল, কেউ নিশ্চিত না।",
      },
    },
    how: [
      { en: "Every order, return, purchase and expense posts to the books automatically.", bn: "প্রতিটি অর্ডার, রিটার্ন, কেনা ও খরচ অটো হিসাবে ওঠে।" },
      { en: "Profit is calculated per product, per brand and per day, live.", bn: "প্রতি প্রোডাক্ট, প্রতি ব্র্যান্ড, প্রতিদিনের লাভ লাইভ হিসাব হয়।" },
      { en: "Ask the admin AI “Why did profit drop on Tuesday?” and get the reasons with numbers.", bn: "অ্যাডমিন AI-কে জিজ্ঞেস করুন “মঙ্গলবার লাভ কমলো কেন?”—সংখ্যাসহ কারণ পান।" },
    ],
    sections: [
      {
        h: { en: "Every kind of analytics in one place", bn: "সব ধরনের অ্যানালিটিক্স এক জায়গায়" },
        p: {
          en: "Financial, marketing, product and customer analytics share one database, so revenue, ad spend, returns and repeat customers finally line up.",
          bn: "ফাইন্যান্সিয়াল, মার্কেটিং, প্রোডাক্ট ও কাস্টমার অ্যানালিটিক্স একই ডাটাবেসে, তাই আয়, অ্যাড খরচ, রিটার্ন আর রিপিট কাস্টমার অবশেষে মিলে যায়।",
        },
      },
      {
        h: { en: "Audit ready, Bangladesh ready", bn: "অডিট-রেডি, বাংলাদেশ-রেডি" },
        p: {
          en: "Double entry books, payables and receivables, supply tracking, VAT and Mushak ready invoices, profit and loss, balance sheet and cash flow, all generated for you.",
          bn: "ডাবল এন্ট্রি হিসাব, দেনা-পাওনা, সাপ্লাই ট্র্যাকিং, VAT ও মূসক-রেডি ইনভয়েস, লাভ-ক্ষতি, ব্যালান্স শিট ও ক্যাশ ফ্লো—সব আপনার জন্য তৈরি।",
        },
      },
    ],
    benefits: [
      { en: "Live daily profit", bn: "লাইভ দৈনিক লাভ" },
      { en: "Cost, supply, payables and receivables", bn: "খরচ, সাপ্লাই, দেনা ও পাওনা" },
      { en: "Financial and marketing analytics", bn: "ফাইন্যান্সিয়াল ও মার্কেটিং অ্যানালিটিক্স" },
      { en: "Admin AI that answers questions", bn: "প্রশ্নের উত্তর দেওয়া অ্যাডমিন AI" },
      { en: "VAT and Mushak ready", bn: "VAT ও মূসক-রেডি" },
    ],
    related: ["ads-that-pause-themselves", "teams-and-brands", "inventory-that-never-lies"],
  },
  {
    slug: "fraud-shield",
    visual: "fraud",
    group: "run",
    minutes: 3,
    title: { en: "Fraud check and IP block", bn: "ফ্রড চেক ও IP ব্লক" },
    card: { en: "Each order is scored against courier history, so fake orders are stopped before you ship.", bn: "কুরিয়ার হিস্ট্রি দেখে প্রতিটি অর্ডারের ঝুঁকি যাচাই—পাঠানোর আগেই ফেক অর্ডার আটকায়।" },
    lead: {
      en: "Fake and prank orders cost Bangladeshi sellers delivery fees both ways. AutoNovaQ scores every order against courier delivery history and lets you block repeat offenders by IP.",
      bn: "ফেক ও মজার ছলে করা অর্ডারে বাংলাদেশি সেলারদের দুই দিকের ডেলিভারি চার্জ যায়। AutoNovaQ কুরিয়ার ডেলিভারি হিস্ট্রি দেখে প্রতিটি অর্ডারের স্কোর দেয়, আর বারবার যারা করে তাদের IP দিয়ে ব্লক করতে দেয়।",
    },
    problem: {
      h: { en: "One bad customer can cost a week of profit", bn: "একজন খারাপ কাস্টমার এক সপ্তাহের লাভ খেয়ে ফেলতে পারে" },
      p: {
        en: "Some numbers order again and again and refuse every parcel. Without a history check, you only find out after paying the courier twice.",
        bn: "কিছু নম্বর বারবার অর্ডার করে আর প্রতিটি পার্সেল ফেরত দেয়। হিস্ট্রি চেক ছাড়া জানতে পারেন কুরিয়ারকে দুবার টাকা দেওয়ার পর।",
      },
    },
    how: [
      { en: "Each new order is checked against delivery and return history.", bn: "প্রতিটি নতুন অর্ডার ডেলিভারি ও রিটার্ন হিস্ট্রির সাথে যাচাই হয়।" },
      { en: "A clear risk score tells your team to ship, call first or ask for an advance.", bn: "স্পষ্ট ঝুঁকি স্কোর বলে দেয়—পাঠান, আগে কল করুন, নাকি অ্যাডভান্স নিন।" },
      { en: "Abusive numbers and IPs are blocked in one click.", bn: "ক্ষতিকর নম্বর ও IP এক ক্লিকে ব্লক।" },
    ],
    sections: [
      {
        h: { en: "Fewer returns, lower delivery bills", bn: "কম রিটার্ন, কম ডেলিভারি খরচ" },
        p: {
          en: "Stopping a handful of risky orders each week adds up to real savings on delivery fees and on stock that sits in transit instead of selling.",
          bn: "প্রতি সপ্তাহে অল্প কয়েকটি ঝুঁকিপূর্ণ অর্ডার আটকালেই ডেলিভারি চার্জে আর ট্রানজিটে আটকে থাকা স্টকে আসল সাশ্রয় হয়।",
        },
      },
      {
        h: { en: "Protection at the network edge too", bn: "নেটওয়ার্ক এজেও সুরক্ষা" },
        p: {
          en: "Bot traffic and attacks are filtered by Cloudflare before they reach your store, so fake sign ups and spam orders never even start.",
          bn: "বট ট্রাফিক ও আক্রমণ আপনার স্টোরে পৌঁছানোর আগেই Cloudflare আটকে দেয়, তাই ফেক সাইনআপ ও স্প্যাম অর্ডার শুরুই হয় না।",
        },
      },
    ],
    benefits: [
      { en: "Risk score on every order", bn: "প্রতিটি অর্ডারে ঝুঁকি স্কোর" },
      { en: "Courier history check", bn: "কুরিয়ার হিস্ট্রি চেক" },
      { en: "One click IP block", bn: "এক ক্লিকে IP ব্লক" },
      { en: "Advance payment rules", bn: "অ্যাডভান্স পেমেন্ট রুল" },
      { en: "Bot filtering at the edge", bn: "এজে বট ফিল্টারিং" },
    ],
    related: ["orders-on-autopilot", "live-delivery-tracking", "serverless-edge-security"],
  },
  {
    slug: "teams-and-brands",
    visual: "team",
    group: "run",
    minutes: 4,
    title: { en: "Teams, customers and every brand you own", bn: "টিম, কাস্টমার আর আপনার সব ব্র্যান্ড" },
    card: { en: "HRM, CRM, an activity record and a separate dashboard for each brand, under one login.", bn: "HRM, CRM, অ্যাক্টিভিটি রেকর্ড আর প্রতিটি ব্র্যান্ডের আলাদা ড্যাশবোর্ড—এক লগইনে।" },
    lead: {
      en: "Manage staff, attendance and payroll in the HRM panel, every customer in the CRM, and every change in the activity record. Launch new brands with their own dashboards, business email and installable app.",
      bn: "HRM প্যানেলে স্টাফ, হাজিরা ও বেতন, CRM-এ প্রতিটি কাস্টমার, আর অ্যাক্টিভিটি রেকর্ডে প্রতিটি পরিবর্তন সামলান। নিজস্ব ড্যাশবোর্ড, বিজনেস ইমেইল আর ইনস্টলযোগ্য অ্যাপসহ নতুন ব্র্যান্ড চালু করুন।",
    },
    problem: {
      h: { en: "Five tools that never talk to each other", bn: "পাঁচটা টুল, কেউ কারো সাথে কথা বলে না" },
      p: {
        en: "Staff records in one sheet, customers in another, a separate tool per brand and no idea who changed what. Growing means more chaos, not more control.",
        bn: "স্টাফের রেকর্ড এক শিটে, কাস্টমার আরেকটায়, প্রতিটি ব্র্যান্ডে আলাদা টুল, আর কে কী বদলালো জানা নেই। ব্যবসা বাড়া মানে বেশি বিশৃঙ্খলা, বেশি নিয়ন্ত্রণ নয়।",
      },
    },
    how: [
      { en: "HRM handles staff records, attendance, leave and payroll.", bn: "HRM সামলায় স্টাফ রেকর্ড, হাজিরা, ছুটি ও বেতন।" },
      { en: "CRM ranks customers automatically as VIP, Gold or Silver and keeps every order and message.", bn: "CRM কাস্টমারদের অটো VIP, Gold, Silver র‍্যাঙ্ক করে, প্রতিটি অর্ডার ও মেসেজ রাখে।" },
      { en: "The brand system creates new brands with separate dashboards and shared stock when you want it.", bn: "ব্র্যান্ড সিস্টেম আলাদা ড্যাশবোর্ডসহ নতুন ব্র্যান্ড তৈরি করে, চাইলে স্টক শেয়ারও করে।" },
    ],
    sections: [
      {
        h: { en: "Every change is on the record", bn: "প্রতিটি পরিবর্তন রেকর্ডে থাকে" },
        p: {
          en: "The activity record logs who changed a price, edited stock or cancelled an order, and when. Combine it with roles and permissions so each person sees only what they need.",
          bn: "অ্যাক্টিভিটি রেকর্ডে থাকে কে দাম বদলালো, স্টক এডিট করলো বা অর্ডার ক্যানসেল করলো, আর কখন। রোল ও পারমিশনের সাথে মিলিয়ে প্রত্যেকে শুধু যা দরকার তাই দেখে।",
        },
      },
      {
        h: { en: "Looks and feels like your brand", bn: "দেখতে ও অনুভবে আপনার ব্র্যান্ড" },
        p: {
          en: "Custom business email on your domain, a progressive web app for the store and admin panel, and any design you want. We shape it around your business.",
          bn: "নিজের ডোমেইনে কাস্টম বিজনেস ইমেইল, স্টোর ও অ্যাডমিন প্যানেলের জন্য প্রগ্রেসিভ ওয়েব অ্যাপ, আর আপনার পছন্দের যেকোনো ডিজাইন। আপনার ব্যবসা অনুযায়ী সাজিয়ে দিই।",
        },
      },
    ],
    benefits: [
      { en: "HRM and CRM panels", bn: "HRM ও CRM প্যানেল" },
      { en: "Activity record in the admin panel", bn: "অ্যাডমিন প্যানেলে অ্যাক্টিভিটি রেকর্ড" },
      { en: "Brand creation and management", bn: "ব্র্যান্ড তৈরি ও ম্যানেজমেন্ট" },
      { en: "A dashboard for every brand", bn: "প্রতিটি ব্র্যান্ডের ড্যাশবোর্ড" },
      { en: "Business email and PWA", bn: "বিজনেস ইমেইল ও PWA" },
    ],
    related: ["ai-accountant", "fraud-shield", "orders-on-autopilot"],
  },
  {
    slug: "database-time-travel",
    visual: "timetravel",
    group: "edge",
    minutes: 4,
    title: { en: "Database time travel", bn: "ডাটাবেস টাইম ট্রাভেল" },
    card: { en: "Restore your data to any day, hour, minute or second. Mistakes become reversible.", bn: "যেকোনো দিন, ঘণ্টা, মিনিট বা সেকেন্ডে ডাটা রিস্টোর। ভুল এখন ফেরানো যায়।" },
    lead: {
      en: "Point in time recovery keeps a continuous history of your database. Deleted an order, a product or a whole category by mistake? We restore everything to the exact second before it happened, whenever you need.",
      bn: "Point-in-Time Recovery (PITR) আপনার ডাটাবেসের একটানা ইতিহাস রাখে। ভুল করে অর্ডার, প্রোডাক্ট বা পুরো ক্যাটাগরি ডিলিট? ঘটনার ঠিক আগের সেকেন্ডে সব ফিরিয়ে আনি—যখন ইচ্ছা, তখনই।",
    },
    problem: {
      h: { en: "A backup only gives you last night", bn: "ব্যাকআপ দেয় শুধু গত রাতের কপি" },
      p: {
        en: "Traditional backups run once a day. If something breaks at 4 PM, restoring last night's copy wipes out every order since. That is not recovery, it is a second disaster.",
        bn: "সাধারণ ব্যাকআপ চলে দিনে একবার। বিকেল ৪টায় কিছু ভাঙলে গত রাতের কপি রিস্টোর করা মানে এর পরের সব অর্ডার মুছে ফেলা। এটা রিকভারি নয়, দ্বিতীয় দুর্ঘটনা।",
      },
    },
    how: [
      { en: "Every change to your database is recorded continuously.", bn: "ডাটাবেসের প্রতিটি পরিবর্তন একটানা রেকর্ড হয়।" },
      { en: "Pick the exact moment before the mistake, down to the second.", bn: "ভুলের ঠিক আগের মুহূর্ত বেছে নিন, সেকেন্ড পর্যন্ত।" },
      { en: "We restore the data to that state in minutes, nothing between backups is lost.", bn: "মিনিটেই ডাটা সেই অবস্থায় ফেরাই, দুই ব্যাকআপের মাঝে কিছুই হারায় না।" },
    ],
    sections: [
      {
        h: { en: "Far more powerful than a backup", bn: "ব্যাকআপের চেয়ে অনেক শক্তিশালী" },
        p: {
          en: "Instead of a few snapshots, you have every second of history inside your retention window. It turns accidents, bad bulk edits and staff mistakes into a quick undo.",
          bn: "কয়েকটা স্ন্যাপশটের বদলে রিটেনশন উইন্ডোর ভেতরে প্রতিটি সেকেন্ডের ইতিহাস থাকে। দুর্ঘটনা, ভুল বাল্ক এডিট আর স্টাফের ভুল—সব হয়ে যায় দ্রুত Undo।",
        },
      },
      {
        h: { en: "Paired with the activity record", bn: "অ্যাক্টিভিটি রেকর্ডের সাথে জুটি" },
        p: {
          en: "The activity record shows who changed what and when. Time travel brings it back. Together they make your data both accountable and recoverable.",
          bn: "অ্যাক্টিভিটি রেকর্ড দেখায় কে কী কখন বদলালো, টাইম ট্রাভেল তা ফিরিয়ে আনে। দুটো মিলে আপনার ডাটা দায়বদ্ধ ও পুনরুদ্ধারযোগ্য।",
        },
      },
    ],
    benefits: [
      { en: "Restore to any second", bn: "যেকোনো সেকেন্ডে রিস্টোর" },
      { en: "No lost orders between backups", bn: "দুই ব্যাকআপের মাঝে অর্ডার হারায় না" },
      { en: "Recovery in minutes", bn: "মিনিটেই রিকভারি" },
      { en: "Undo bad bulk edits", bn: "ভুল বাল্ক এডিট Undo" },
      { en: "Works with the activity record", bn: "অ্যাক্টিভিটি রেকর্ডের সাথে কাজ করে" },
    ],
    related: ["serverless-edge-security", "teams-and-brands", "zero-bandwidth-bill"],
  },
  {
    slug: "serverless-edge-security",
    visual: "scale",
    group: "edge",
    minutes: 4,
    title: { en: "Scales itself, and cannot be hacked like a VPS", bn: "নিজেই স্কেল করে, VPS-এর মতো হ্যাক হয় না" },
    card: { en: "No single server to overload or infect. Many edge CPUs scale up and down in milliseconds.", bn: "ওভারলোড বা আক্রান্ত হওয়ার মতো একক সার্ভার নেই। অনেক এজ CPU মিলিসেকেন্ডে স্কেল আপ-ডাউন।" },
    lead: {
      en: "AutoNovaQ does not use a traditional VPS. Your site runs on Cloudflare's serverless edge across many CPUs. However much traffic arrives, it scales up within milliseconds and scales back down when things calm.",
      bn: "AutoNovaQ প্রচলিত VPS ব্যবহার করে না। আপনার সাইট চলে Cloudflare-এর সার্ভারলেস এজে, অনেক CPU-তে। যত ট্রাফিকই আসুক, মিলিসেকেন্ডে স্কেল আপ, আর লোড কমলে আবার স্কেল ডাউন।",
    },
    problem: {
      h: { en: "A VPS is a single rented computer", bn: "VPS মানে একটা ভাড়া করা কম্পিউটার" },
      p: {
        en: "On a VPS you deal with malware, regular backups, hacking risk and constant monitoring. When a sale goes viral it slows down or crashes, right when you need it most.",
        bn: "VPS-এ থাকে ম্যালওয়্যার, নিয়মিত ব্যাকআপ, হ্যাক হওয়ার ঝুঁকি আর সারাক্ষণ মনিটরের ঝামেলা। সেল ভাইরাল হলে স্লো বা ক্র্যাশ—ঠিক যখন সবচেয়ে দরকার।",
      },
    },
    how: [
      { en: "Your store runs as serverless code on many edge machines at once.", bn: "আপনার স্টোর একসাথে অনেক এজ মেশিনে সার্ভারলেস কোড হিসেবে চলে।" },
      { en: "More visitors means more CPUs, added automatically in milliseconds.", bn: "ভিজিটর বাড়লে মিলিসেকেন্ডে আরও CPU অটো যুক্ত হয়।" },
      { en: "Frontend, backend and database run isolated, with DDoS filtering in front.", bn: "ফ্রন্টএন্ড, ব্যাকএন্ড ও ডাটাবেস আলাদা চলে, সামনে DDoS ফিল্টার।" },
    ],
    sections: [
      {
        h: { en: "The chance of a hack is near zero", bn: "হ্যাক হওয়ার সম্ভাবনা প্রায় শূন্য" },
        p: {
          en: "With no dedicated VPS, CPU or RAM to break into, there is no server for an attacker to take over. Keep your own laptop or PC safe and you are covered.",
          bn: "নির্দিষ্ট কোনো VPS, CPU বা RAM না থাকায় দখল করার মতো সার্ভারই নেই। শুধু আপনার নিজের ল্যাপটপ বা পিসি নিরাপদ রাখলেই হলো।",
        },
      },
      {
        h: { en: "Nothing to patch, nothing to babysit", bn: "প্যাচ বা দেখভালের কিছু নেই" },
        p: {
          en: "Security updates, scaling and uptime are handled by the platform, so your money goes into growth instead of server maintenance.",
          bn: "সিকিউরিটি আপডেট, স্কেলিং আর আপটাইম প্ল্যাটফর্মই সামলায়, তাই টাকা যায় গ্রোথে, সার্ভার রক্ষণাবেক্ষণে নয়।",
        },
      },
    ],
    benefits: [
      { en: "Auto scaling in milliseconds", bn: "মিলিসেকেন্ডে অটো স্কেলিং" },
      { en: "No VPS to hack or maintain", bn: "হ্যাক বা রক্ষণাবেক্ষণের VPS নেই" },
      { en: "DDoS and bot protection", bn: "DDoS ও বট সুরক্ষা" },
      { en: "Isolated layers", bn: "আলাদা লেয়ার" },
      { en: "No malware or backup chores", bn: "ম্যালওয়্যার বা ব্যাকআপের ঝামেলা নেই" },
    ],
    related: ["zero-bandwidth-bill", "nearest-edge", "database-time-travel"],
  },
  {
    slug: "zero-bandwidth-bill",
    visual: "bandwidth",
    group: "edge",
    minutes: 3,
    title: { en: "A bandwidth bill of zero", bn: "ব্যান্ডউইথ খরচ শূন্য" },
    card: { en: "“Unlimited” VPS bandwidth is really limited. On the edge, however many GB you use, it costs ৳0.", bn: "VPS-এর “আনলিমিটেড” আসলে লিমিটেড। এজে যত GB-ই খরচ হোক, খরচ ৳০।" },
    lead: {
      en: "Almost everything on your store is delivered through Cloudflare's edge. However many gigabytes your visitors use, your bandwidth cost stays at zero and performance never drops.",
      bn: "আপনার স্টোরের প্রায় সবকিছু ডেলিভারি হয় Cloudflare-এর এজ দিয়ে। ভিজিটররা যত GB-ই ব্যবহার করুক, ব্যান্ডউইথ খরচ থাকে শূন্য, আর পারফরম্যান্স কখনো কমে না।",
    },
    problem: {
      h: { en: "Unlimited works like your home wifi", bn: "আনলিমিটেড মানে বাসার ওয়াইফাইয়ের মতো" },
      p: {
        en: "Everyone calls home wifi unlimited, yet use a lot early in the month and the ISP slows you down later. VPS bandwidth is the same: a high traffic month means extra charges or a slow website.",
        bn: "সবাই বলে বাসার ওয়াইফাই আনলিমিটেড, অথচ মাসের শুরুতে বেশি চালালে মাসের শেষে ISP স্পিড কমিয়ে দেয়। VPS-এর ব্যান্ডউইথও তাই: হাই ট্রাফিকের মাসে বাড়তি চার্জ, নয়তো স্লো ওয়েবসাইট।",
      },
    },
    how: [
      { en: "Pages, images and files are served from Cloudflare's edge network.", bn: "পেজ, ছবি ও ফাইল সার্ভ হয় Cloudflare-এর এজ নেটওয়ার্ক থেকে।" },
      { en: "Traffic spikes are absorbed by the network, not by a single server.", bn: "ট্রাফিকের চাপ নেয় পুরো নেটওয়ার্ক, একক কোনো সার্ভার নয়।" },
      { en: "Your bill does not change with traffic. It stays at ৳0.", bn: "ট্রাফিক বাড়লেও বিল বদলায় না। থাকে ৳০।" },
    ],
    sections: [
      {
        h: { en: "Plan your growth without a meter running", bn: "মিটার না ঘুরিয়েই গ্রোথ প্ল্যান করুন" },
        p: {
          en: "Run that big campaign, go viral, launch the Eid collection. You never need to worry that success will arrive as an invoice.",
          bn: "বড় ক্যাম্পেইন চালান, ভাইরাল হোন, ঈদ কালেকশন লঞ্চ করুন। সাফল্য বিল হয়ে আসবে—এমন চিন্তা আর নেই।",
        },
      },
      {
        h: { en: "The same speed on your busiest day", bn: "সবচেয়ে ব্যস্ত দিনেও একই স্পিড" },
        p: {
          en: "Because nothing is throttled, the store loads just as fast on a 50,000 visitor sale day as on a quiet Tuesday.",
          bn: "কিছুই থ্রটল হয় না বলে ৫০,০০০ ভিজিটরের সেলের দিনেও স্টোর লোড হয় শান্ত মঙ্গলবারের মতোই দ্রুত।",
        },
      },
    ],
    benefits: [
      { en: "৳0 bandwidth cost", bn: "৳০ ব্যান্ডউইথ খরচ" },
      { en: "No overage charges", bn: "বাড়তি চার্জ নেই" },
      { en: "No throttling at month end", bn: "মাসের শেষে স্পিড কমে না" },
      { en: "Built for viral traffic", bn: "ভাইরাল ট্রাফিকের জন্য তৈরি" },
      { en: "Predictable costs", bn: "অনুমেয় খরচ" },
    ],
    related: ["serverless-edge-security", "nearest-edge", "fastest-website"],
  },
  {
    slug: "nearest-edge",
    visual: "edge",
    group: "edge",
    minutes: 3,
    title: { en: "Served from the city next door", bn: "পাশের শহর থেকেই সার্ভ" },
    card: { en: "Visitors near Dhaka load from Dhaka, near Chattogram from Chattogram. The shortest trip possible.", bn: "ঢাকার কাছের ভিজিটর ঢাকা থেকে, চট্টগ্রামের কাছের ভিজিটর চট্টগ্রাম থেকে সাইট পায়।" },
    lead: {
      en: "We use Cloudflare's edge servers. When visitors come from around Dhaka, your website is served from the Dhaka data centre. Around Chattogram, from Chattogram. Your store reaches every shopper in the quickest time.",
      bn: "আমরা Cloudflare-এর এজ সার্ভার ব্যবহার করি। ঢাকার আশেপাশে থেকে ভিজিটর এলে ওয়েবসাইট সার্ভ হয় ঢাকা ডেটা সেন্টার থেকে, চট্টগ্রামের আশেপাশে থেকে এলে চট্টগ্রাম থেকে। তাই সবচেয়ে কম সময়ে স্টোর পৌঁছায় কাস্টমারের কাছে।",
    },
    problem: {
      h: { en: "Distance is the hidden cause of slow sites", bn: "দূরত্বই স্লো সাইটের লুকানো কারণ" },
      p: {
        en: "Most Bangladeshi stores are hosted in Singapore, Europe or the US. Every click crosses an ocean and back, adding delay you cannot fix with a faster theme.",
        bn: "বেশিরভাগ বাংলাদেশি স্টোর হোস্ট করা সিঙ্গাপুর, ইউরোপ বা আমেরিকায়। প্রতিটি ক্লিক সাগর পেরিয়ে যায় আর ফেরে—যে দেরি দ্রুত থিম দিয়েও ঠিক করা যায় না।",
      },
    },
    how: [
      { en: "Cloudflare runs data centres inside Bangladesh, including Dhaka and Chattogram.", bn: "Cloudflare-এর ডেটা সেন্টার আছে বাংলাদেশের ভেতরেই, ঢাকা ও চট্টগ্রামে।" },
      { en: "Each visitor is routed to the nearest location automatically.", bn: "প্রতিটি ভিজিটর অটোমেটিক সবচেয়ে কাছের লোকেশনে যায়।" },
      { en: "Customers abroad are served from the closest point in the global network.", bn: "বিদেশের কাস্টমার পায় গ্লোবাল নেটওয়ার্কের সবচেয়ে কাছের পয়েন্ট থেকে।" },
    ],
    sections: [
      {
        h: { en: "Fast on mobile data too", bn: "মোবাইল ডাটাতেও দ্রুত" },
        p: {
          en: "Shorter distance matters most on 4G and patchy connections, which is how most of your customers shop.",
          bn: "কম দূরত্ব সবচেয়ে বেশি কাজে লাগে 4G আর দুর্বল কানেকশনে—যেভাবে আপনার বেশিরভাগ কাস্টমার কেনাকাটা করে।",
        },
      },
      {
        h: { en: "Ready for the diaspora", bn: "প্রবাসীদের জন্যও প্রস্তুত" },
        p: {
          en: "Customers ordering gifts from the Middle East, Europe or North America get the same fast experience from their nearest edge.",
          bn: "মধ্যপ্রাচ্য, ইউরোপ বা উত্তর আমেরিকা থেকে উপহার অর্ডার করা কাস্টমারও তাদের কাছের এজ থেকে একই দ্রুত অভিজ্ঞতা পায়।",
        },
      },
    ],
    benefits: [
      { en: "Dhaka and Chattogram edge locations", bn: "ঢাকা ও চট্টগ্রাম এজ লোকেশন" },
      { en: "Automatic smart routing", bn: "অটোমেটিক স্মার্ট রাউটিং" },
      { en: "Faster on mobile networks", bn: "মোবাইল নেটওয়ার্কে বেশি দ্রুত" },
      { en: "Global reach for customers abroad", bn: "বিদেশের কাস্টমারের জন্য গ্লোবাল রিচ" },
      { en: "No setup needed", bn: "কোনো সেটআপ লাগে না" },
    ],
    related: ["fastest-website", "zero-bandwidth-bill", "serverless-edge-security"],
  },
  {
    slug: "fastest-website",
    visual: "speed",
    group: "edge",
    minutes: 4,
    title: { en: "The fastest website, and we can prove it", bn: "সবচেয়ে দ্রুত ওয়েবসাইট, প্রমাণসহ" },
    card: { en: "A live client store loads in 284 ms, and edge caching makes every click after that feel instant.", bn: "লাইভ ক্লায়েন্ট স্টোর লোড হয় ২৮৪ ms-এ, আর এজ ক্যাশিংয়ে এর পরের প্রতিটি ক্লিক মুহূর্তেই।" },
    lead: {
      en: "We call AutoNovaQ stores the fastest because public speed testing platforms back it up. Our client store Jargon loads in 284 milliseconds, and CDN caching makes moving between products and pages faster than anywhere else.",
      bn: "AutoNovaQ স্টোরকে আমরা সবচেয়ে দ্রুত বলি কারণ একাধিক পাবলিক স্পিড টেস্ট প্ল্যাটফর্ম তা প্রমাণ করে। আমাদের ক্লায়েন্ট স্টোর Jargon লোড হয় ২৮৪ মিলিসেকেন্ডে, আর CDN ক্যাশিংয়ে এক প্রোডাক্ট থেকে আরেক প্রোডাক্টে, এক পেজ থেকে আরেক পেজে যাওয়া অন্য যেকোনো সাইটের চেয়ে দ্রুত।",
    },
    problem: {
      h: { en: "Every extra second loses customers", bn: "প্রতিটি বাড়তি সেকেন্ডে কাস্টমার হারায়" },
      p: {
        en: "53% of mobile visitors leave if a page takes more than 3 seconds. In our tests, popular Bangladeshi stores took between 1 and 6 seconds to load.",
        bn: "পেজ লোড হতে ৩ সেকেন্ডের বেশি লাগলে ৫৩% মোবাইল ভিজিটর চলে যায়। আমাদের টেস্টে জনপ্রিয় বাংলাদেশি স্টোরগুলো লোড হতে ১ থেকে ৬ সেকেন্ড নিয়েছে।",
      },
    },
    how: [
      { en: "Pages are pre built and cached on the edge near each visitor.", bn: "পেজ আগে থেকেই তৈরি হয়ে প্রতিটি ভিজিটরের কাছের এজে ক্যাশ থাকে।" },
      { en: "Images are optimised and served from the same nearby edge.", bn: "ছবি অপটিমাইজ হয়ে একই কাছের এজ থেকে সার্ভ হয়।" },
      { en: "When you edit a product, the cache refreshes instantly.", bn: "প্রোডাক্ট এডিট করলেই ক্যাশ সাথে সাথে রিফ্রেশ হয়।" },
    ],
    sections: [
      {
        h: { en: "Fast for the whole visit, not just the first page", bn: "শুধু প্রথম পেজ নয়, পুরো ভিজিটই দ্রুত" },
        p: {
          en: "Speed tests measure the first load, but customers feel every click. With edge caching, browsing products, opening the cart and checking out all feel instant.",
          bn: "স্পিড টেস্ট মাপে প্রথম লোড, কিন্তু কাস্টমার টের পায় প্রতিটি ক্লিক। এজ ক্যাশিংয়ে প্রোডাক্ট দেখা, কার্ট খোলা, চেকআউট—সবই মুহূর্তে।",
        },
      },
      {
        h: { en: "Test it yourself", bn: "নিজেই টেস্ট করুন" },
        p: {
          en: "Run any AutoNovaQ store through a public speed test and compare it with the sites you buy from. Our video guide walks through the test step by step.",
          bn: "যেকোনো AutoNovaQ স্টোর পাবলিক স্পিড টেস্টে চালান, আর যেসব সাইট থেকে কেনেন তাদের সাথে তুলনা করুন। আমাদের ভিডিও গাইডে ধাপে ধাপে দেখানো আছে।",
        },
      },
    ],
    benefits: [
      { en: "284 ms live store load", bn: "২৮৪ ms লাইভ স্টোর লোড" },
      { en: "Edge caching on every page", bn: "প্রতিটি পেজে এজ ক্যাশিং" },
      { en: "Optimised images", bn: "অপটিমাইজড ছবি" },
      { en: "Instant cache refresh on edits", bn: "এডিট করলেই ক্যাশ রিফ্রেশ" },
      { en: "Proven on public speed tests", bn: "পাবলিক স্পিড টেস্টে প্রমাণিত" },
    ],
    related: ["nearest-edge", "zero-bandwidth-bill", "tracking-and-growth"],
  },
];

export const storyBySlug = Object.fromEntries(stories.map((s) => [s.slug, s]));

/** Which story explains each feature on the /features/ page */
export const featureStory: Record<string, string> = {
  inventory: "inventory-that-never-lies", unlimited: "inventory-that-never-lies",
  reviews: "ai-sales-agent", "auto-reviews": "ai-sales-agent",
  "brand-create": "teams-and-brands", "brand-manage": "teams-and-brands", "brand-dash": "teams-and-brands", pwa: "teams-and-brands", design: "teams-and-brands",
  courier: "orders-on-autopilot", status: "orders-on-autopilot", "order-sms": "orders-on-autopilot", sms: "orders-on-autopilot", address: "orders-on-autopilot",
  tracking: "live-delivery-tracking",
  pixel: "tracking-and-growth", gtm: "tracking-and-growth", seo: "tracking-and-growth", clarity: "tracking-and-growth", announce: "tracking-and-growth",
  ads: "ads-that-pause-themselves", "ad-analytics": "ads-that-pause-themselves", autopause: "ads-that-pause-themselves",
  "ai-agent": "ai-sales-agent", "ai-vision": "ai-sales-agent", "ai-search": "search-by-picture", "ai-admin": "ai-accountant",
  accounting: "ai-accountant", analytics: "ai-accountant",
  hrm: "teams-and-brands", crm: "teams-and-brands", activity: "teams-and-brands", email: "teams-and-brands",
  fraud: "fraud-shield", "ip-block": "fraud-shield",
  "edge-hosting": "serverless-edge-security", speed: "fastest-website", pitr: "database-time-travel", bandwidth: "zero-bandwidth-bill", cdn: "fastest-website",
};
