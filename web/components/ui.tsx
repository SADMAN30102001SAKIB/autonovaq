import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
  bordered = true,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  bordered?: boolean;
}) {
  return (
    <section id={id} className={cx("relative py-16 md:py-24", bordered && "border-t border-line-soft", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("label inline-flex items-center gap-2 text-fg-3", className)}>{children}</span>;
}

export function SectionHead({
  label,
  title,
  sub,
  align = "left",
  className,
  action,
}: {
  label?: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div
      data-reveal
      className={cx(
        "mb-10 md:mb-16",
        align === "center" ? "mx-auto max-w-[760px] text-center" : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cx(align === "left" && "max-w-[720px]")}>
        {label && (
          <Label className={cx("mb-4", align === "center" && "justify-center")}>
            <span className="size-1.5 rounded-full bg-signal" aria-hidden />
            {label}
          </Label>
        )}
        <h2 className="heading-2 text-fg">{title}</h2>
        {sub && <p className={cx("body-1 mt-4 text-fg-2", align === "center" && "mx-auto max-w-[640px]")}>{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

type BtnProps = {
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "signal";
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href">;

export function Button({ href, variant = "primary", size = "md", arrow, className, children, ...rest }: BtnProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:scale-[0.98] select-none";
  const sizes = size === "md" ? "h-12 px-6 text-[16px]" : "h-10 px-4 text-[14px]";
  const variants = {
    primary: "bg-fg text-ink hover:bg-fg/85",
    signal: "bg-signal text-signal-ink hover:bg-signal/85",
    secondary: "border border-line bg-surface text-fg hover:border-line-strong hover:bg-raised",
    ghost: "text-fg-2 hover:text-fg",
  }[variant];
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          size={size === "md" ? 18 : 16}
          weight="bold"
          className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cx(base, sizes, variants, className)} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cx(base, sizes, variants, className)} {...rest}>
      {content}
    </Link>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("rounded-2xl border border-line bg-surface", className)}>{children}</div>;
}

export function Dot({ className }: { className?: string }) {
  return <span aria-hidden className={cx("pulse-dot inline-block size-2 rounded-full bg-signal text-signal", className)} />;
}
