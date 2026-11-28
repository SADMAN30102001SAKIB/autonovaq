"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "./ui";

/** Large type statement. Words light up in reading order as they cross the trigger line. */
export default function TaglineReveal({ text, label }: { text: string; label?: string }) {
  const words = text.split(" ");
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(words.length);
      return;
    }
    let raf = 0;
    let active = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress 0 when the block top hits 85% of the viewport, 1 when its bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = r.height + (start - end);
      const p = Math.min(1, Math.max(0, (start - r.top) / total));
      setLit(Math.round(p * words.length));
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      if (active) update();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [words.length]);

  return (
    <section className="border-t border-line-soft py-24 md:py-32" aria-label={label ?? "Our promise"}>
      <Container>
        <div ref={ref}>
          {label && <p className="label mb-8 text-fg-3">{label}</p>}
          <p className="heading-1 max-w-[1080px]" aria-label={text}>
            {words.map((w, i) => (
              <span
                key={i}
                aria-hidden
                className="transition-[opacity,color] duration-300"
                style={{ opacity: i < lit ? 1 : 0.28 }}
              >
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </Container>
    </section>
  );
}
