import type { ReactNode } from "react";
import { Container, Label } from "./ui";

export default function PageHero({
  label,
  title,
  sub,
  children,
  aside,
}: {
  label: string;
  title: ReactNode;
  sub: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      <Container>
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[1fr_1fr]" : ""}>
          <div className="max-w-[760px]">
            <Label className="type-in mb-6">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden />
              {label}
            </Label>
            <h1 className="heading-1 type-in text-sheen [animation-delay:80ms]">{title}</h1>
            <p className="body-1 type-in mt-6 max-w-[640px] text-fg-2 [animation-delay:160ms]">{sub}</p>
            {children && <div className="type-in mt-10 flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">{children}</div>}
          </div>
          {aside && <div className="type-in [animation-delay:200ms]">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
