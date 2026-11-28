import type { Metadata } from "next";
import { Button, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pb-16 pt-32">
      <Container>
        <div className="mx-auto max-w-[560px] text-center">
          <div className="scanlines mx-auto w-fit opacity-80">
            <LogoMark size={96} className="h-24 w-auto" />
          </div>
          <p className="label mt-10 text-fg-3">Error 404</p>
          <h1 className="heading-1 text-sheen mt-4">This page took a wrong turn</h1>
          <p className="body-1 mt-4 text-fg-2">
            The link may be old or mistyped. Unlike a deleted order, we cannot time travel this one back, but everything else is a click away.
          </p>
          <p className="body-2 mt-4 text-fg-3" lang="bn">
            পেজটি খুঁজে পাওয়া যায়নি। লিংকটি পুরোনো বা ভুল হতে পারে।
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" arrow>
              Back to home
            </Button>
            <Button href="/bn/" variant="secondary">
              বাংলা হোমপেজ
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
