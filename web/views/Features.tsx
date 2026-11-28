import PageHero from "@/components/PageHero";
import FeatureExplorer from "@/components/FeatureExplorer";
import CTA from "@/components/CTA";
import { Button, Container } from "@/components/ui";
import { featureCount, features } from "@/lib/features";
import { L, tr, type Lang } from "@/lib/i18n";

export default function Features({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const unique = features.filter((f) => f.unique).length;
  return (
    <>
      <PageHero
        label={t(`${featureCount} capabilities · ${unique} you will not find elsewhere`, `${featureCount}টি সুবিধা · ${unique}টি অন্য কোথাও পাবেন না`)}
        title={t("Every feature, one platform", "সব ফিচার, এক প্ল্যাটফর্মে")}
        sub={t(
          "From inventory to AI accounting. Everything below is connected to the same orders, stock and customers, so nothing needs to be typed twice.",
          "ইনভেন্টরি থেকে AI অ্যাকাউন্টিং পর্যন্ত। নিচের সবকিছু একই অর্ডার, স্টক আর কাস্টমার ডাটার সাথে যুক্ত—কিছুই দুইবার টাইপ করতে হয় না।",
        )}
      >
        <Button href={L(lang, "/contact/")} arrow>
          {t("Book a free demo", "ফ্রি ডেমো বুক করুন")}
        </Button>
        <Button href={L(lang, "/custom-development/")} variant="secondary">
          {t("Need something else?", "অন্য কিছু লাগবে?")}
        </Button>
      </PageHero>
      <section className="pb-16 md:pb-24">
        <Container>
          <FeatureExplorer lang={lang} />
        </Container>
      </section>
      <CTA lang={lang} title={t("See every feature working on your own products", "আপনার নিজের প্রোডাক্টে সব ফিচার চালিয়ে দেখুন")} />
    </>
  );
}
