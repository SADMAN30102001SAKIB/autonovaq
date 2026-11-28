import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { Lang } from "@/lib/i18n";
import type { QA } from "@/lib/content";

export default function FAQ({ items, lang }: { items: QA[]; lang: Lang }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q[lang], acceptedAnswer: { "@type": "Answer", text: i.a[lang] } })),
  };
  return (
    <div className="divide-y divide-line-soft border-y border-line-soft">
      {items.map((item, i) => (
        <details key={item.q.en} className="group" data-reveal style={{ ["--d" as string]: Math.min(i, 5) }}>
          <summary className="flex items-center justify-between gap-6 py-6 text-left">
            <span className="title-2 text-fg">{item.q[lang]}</span>
            <span className="faq-icon inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-fg-2 transition-transform duration-300 ease-out-expo">
              <Plus size={14} weight="bold" />
            </span>
          </summary>
          <p className="body-2 -mt-2 max-w-[720px] pb-6 text-fg-2">{item.a[lang]}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
