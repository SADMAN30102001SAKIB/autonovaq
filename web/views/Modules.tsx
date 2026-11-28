import PageHero from "@/components/PageHero";
import ModuleExplorer from "@/components/ModuleExplorer";
import AdminMap, { adminMenuCount } from "@/components/AdminMap";
import TaglineReveal from "@/components/TaglineReveal";
import CTA from "@/components/CTA";
import { Button, Section, SectionHead } from "@/components/ui";
import { businessModules, moduleCapabilityCount } from "@/lib/modules";
import { L, tr, type Lang } from "@/lib/i18n";

export default function Modules({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <PageHero
        label={t(`${businessModules.length} modules · ${moduleCapabilityCount} capabilities`, `${businessModules.length}টি মডিউল · ${moduleCapabilityCount}টি সুবিধা`)}
        title={t("CRM, HRM, ERP and accounting, finally speaking to each other", "CRM, HRM, ERP আর অ্যাকাউন্টিং—অবশেষে একসাথে")}
        sub={t(
          "Stop stitching five tools together. One system, one database and one login, where sales, stock, money, people and payroll update each other automatically.",
          "পাঁচটা আলাদা সফটওয়্যার জোড়া লাগানো বন্ধ করুন। একটাই সিস্টেম, একটাই ডাটাবেস, একটাই লগইন—যেখানে সেলস, স্টক, হিসাব, কর্মী আর বেতন একে অপরকে অটো আপডেট করে।",
        )}
      >
        <Button href={L(lang, "/contact/")} arrow>
          {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
        </Button>
        <Button href={L(lang, "/pricing/")} variant="secondary">
          {t("See pricing", "মূল্য দেখুন")}
        </Button>
      </PageHero>

      <Section>
        <SectionHead
          label={t("Explore", "দেখুন")}
          title={t("Pick a module to see what is inside", "একটি মডিউল বেছে নিন, ভেতরে কী আছে দেখুন")}
          sub={t("Every module can be switched on when you need it. Pay for what you actually use.", "প্রতিটি মডিউল আলাদাভাবে চালু করা যায়। যেটা লাগবে, সেটাই নিন।")}
        />
        <ModuleExplorer lang={lang} />
      </Section>

      <Section id="admin-panel">
        <SectionHead
          label={t(`${adminMenuCount} menus`, `${adminMenuCount}টি মেনু`)}
          title={t("Your admin panel, menu by menu", "আপনার অ্যাডমিন প্যানেল, প্রতিটি মেনু")}
          sub={t(
            "This is the actual sidebar your team works in every day. Commerce, growth, operations and system tools, all in one place.",
            "এটাই সেই সাইডবার যেখানে আপনার টিম প্রতিদিন কাজ করে। কমার্স, গ্রোথ, অপারেশন আর সিস্টেম টুল—সব এক জায়গায়।",
          )}
        />
        <AdminMap lang={lang} />
      </Section>

      <TaglineReveal
        label={t("One database", "একটাই ডাটাবেস")}
        text={t(
          "An order deducts stock, books the courier, posts the revenue, pays the commission and updates the customer profile, all in the same second.",
          "একটি অর্ডার একই সেকেন্ডে স্টক কাটে, কুরিয়ার বুক করে, আয় হিসাবে তোলে, কমিশন যোগ করে আর কাস্টমার প্রোফাইল আপডেট করে।",
        )}
      />

      <CTA lang={lang} title={t("Replace five subscriptions with one system", "পাঁচটা সাবস্ক্রিপশনের জায়গায় একটাই সিস্টেম")} />
    </>
  );
}
