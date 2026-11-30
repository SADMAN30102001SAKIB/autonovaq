import { integrations } from "@/lib/content";

export default function Marquee() {
  const row = [...integrations, ...integrations];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]" aria-label="Integrations">
        {row.map((name, i) => (
          <li
            key={i}
            aria-hidden={i >= integrations.length}
            className="inline-flex h-10 items-center rounded-full border border-line-soft px-4 text-[14px] font-medium text-fg-2"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
