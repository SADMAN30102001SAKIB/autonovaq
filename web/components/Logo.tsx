import Link from "next/link";
import { cx } from "./ui";

export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/mark-96.png"
      width={Math.round(size * 0.93)}
      height={size}
      alt=""
      aria-hidden
      className={cx("mark block select-none", className)}
      draggable={false}
    />
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} aria-label="AutoNovaQ home" className={cx("inline-flex items-center gap-2", className)}>
      <LogoMark size={24} />
      <span className="text-[16px] font-semibold tracking-[-0.02em] text-fg">AutoNovaQ</span>
    </Link>
  );
}
