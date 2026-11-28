import PageHero from "@/components/PageHero";
import VideoCard from "@/components/VideoCard";
import CTA from "@/components/CTA";
import { Button, Container } from "@/components/ui";
import { videos } from "@/lib/content";
import { site } from "@/lib/site";
import { tr, type Lang } from "@/lib/i18n";

export default function Guides({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <PageHero
        label={t("Video guides", "ভিডিও গাইড")}
        title={t("See the speed, security and savings for yourself", "স্পিড, সিকিউরিটি আর সাশ্রয় নিজের চোখে দেখুন")}
        sub={t(
          "Real speed tests, honest platform comparisons and a full walkthrough of the admin panel. Watch before you decide.",
          "আসল স্পিড টেস্ট, সৎ প্ল্যাটফর্ম তুলনা আর অ্যাডমিন প্যানেলের পুরো ওয়াকথ্রু। সিদ্ধান্ত নেওয়ার আগে দেখে নিন।",
        )}
      >
        <Button href={site.social.youtube} arrow>
          {t("Subscribe on YouTube", "YouTube-এ সাবস্ক্রাইব করুন")}
        </Button>
      </PageHero>
      <section className="pb-16 md:pb-24">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {videos.map((v, i) => (
              <VideoCard key={v.id} v={v} i={i} lang={lang} />
            ))}
          </div>
        </Container>
      </section>
      <CTA
        lang={lang}
        title={t("Prefer a live walkthrough?", "লাইভ দেখতে চান?")}
        sub={t("Book a demo and we will show you the admin panel running on real orders, in about 15 minutes.", "ডেমো বুক করুন, প্রায় ১৫ মিনিটে আসল অর্ডারে চলমান অ্যাডমিন প্যানেল দেখিয়ে দেব।")}
      />
    </>
  );
}
