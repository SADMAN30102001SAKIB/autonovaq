import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { Container, Label } from "./ui";

export default function Legal({ title, updated, lang, children }: { title: string; updated: string; lang: Lang; children: ReactNode }) {
  return (
    <section className="pb-16 pt-32 md:pb-24 md:pt-40">
      <Container>
        <div className="mx-auto max-w-[720px]">
          <Label className="mb-6">
            {lang === "bn" ? "আইনি" : "Legal"} · {lang === "bn" ? "হালনাগাদ" : "Updated"} {updated}
          </Label>
          <h1 className="heading-1 text-sheen">{title}</h1>
          <div className="mt-12 flex flex-col gap-8 text-fg-2 [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4 [&_h2]:title-1 [&_h2]:text-fg [&_li]:body-2 [&_p]:body-2 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
