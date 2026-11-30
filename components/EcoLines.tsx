"use client";

import { useEffect, useRef, useState } from "react";

type Line = { d: string; len: number };

/**
 * Hairline connectors from every module card to the edge of the core, measured from the
 * real layout so each line meets its card and the ring exactly. Small packets travel
 * along them towards the core. Desktop only.
 */
export default function EcoLines() {
  const ref = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const root = ref.current?.parentElement;
    if (!root) return;
    const calc = () => {
      if (window.innerWidth < 1024) {
        setLines([]);
        return;
      }
      const rb = root.getBoundingClientRect();
      const core = root.querySelector<HTMLElement>("[data-eco-core]");
      if (!core) return;
      const cb = core.getBoundingClientRect();
      const cx = cb.left + cb.width / 2 - rb.left;
      const cy = cb.top + cb.height / 2 - rb.top;
      const r = cb.width / 2;
      const out = Array.from(root.querySelectorAll<HTMLElement>("[data-eco-card]")).map((el) => {
        const b = el.getBoundingClientRect();
        const left = el.dataset.side === "left";
        const sx = (left ? b.right : b.left) - rb.left;
        const sy = b.top + b.height / 2 - rb.top;
        const a = Math.atan2(sy - cy, sx - cx);
        const ex = cx + Math.cos(a) * r;
        const ey = cy + Math.sin(a) * r;
        const mx = sx + (ex - sx) * 0.55;
        return { d: `M${sx.toFixed(1)},${sy.toFixed(1)} C${mx.toFixed(1)},${sy.toFixed(1)} ${mx.toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`, len: Math.hypot(ex - sx, ey - sy) };
      });
      setBox({ w: rb.width, h: rb.height });
      setLines(out);
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(root);
    window.addEventListener("resize", calc);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", calc);
    };
  }, []);

  return (
    <svg ref={ref} aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block" width={box.w} height={box.h} viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}>
      <defs>
        <radialGradient id="eco-packet">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.35" stopColor="var(--signal)" />
          <stop offset="1" stopColor="var(--signal)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {lines.map((l, i) => (
        <g key={i}>
          <path id={`eco-path-${i}`} d={l.d} fill="none" stroke="var(--line-strong)" strokeOpacity="0.7" strokeWidth="1" />
          <path d={l.d} fill="none" stroke="var(--signal)" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 10" className="eco-flow" />
          {motion && (
            <circle r="5" fill="url(#eco-packet)">
              <animateMotion dur={`${2.6 + (i % 4) * 0.5}s`} begin={`${(i * 0.43) % 3}s`} repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1">
                <mpath href={`#eco-path-${i}`} />
              </animateMotion>
            </circle>
          )}
        </g>
      ))}
    </svg>
  );
}
