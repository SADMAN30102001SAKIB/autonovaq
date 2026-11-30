"use client";

import { useState } from "react";
import { Play, Check, Queue } from "@phosphor-icons/react/dist/ssr";
import type { Video } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

export default function VideoCard({ v, i, lang }: { v: Video; i: number; lang: Lang }) {
  const [play, setPlay] = useState(false);
  const title = v.title[lang];
  const src = v.playlist
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${v.id}&autoplay=1`
    : `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;

  return (
    <article data-reveal style={{ ["--d" as string]: i % 2 }} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="relative aspect-video bg-ink">
        {play ? (
          <iframe
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 size-full" aria-label={`${lang === "bn" ? "ভিডিও চালান" : "Play video"}: ${title}`}>
            {v.playlist ? (
              <div className="dotgrid absolute inset-0 flex items-center justify-center">
                <Queue size={48} className="text-fg-3" />
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />
            )}
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 ease-out-expo group-hover:scale-105">
              <Play size={24} weight="fill" />
            </span>
            <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 font-mono text-[12px] text-white">
              {v.playlist && lang === "bn" ? "প্লেলিস্ট" : v.duration}
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="title-2 text-fg">{title}</h3>
        <p className="body-3 mt-2 text-fg-2">{v.summary[lang]}</p>
        <ul className="mt-6 flex flex-col gap-2 border-t border-line-soft pt-6">
          {v.points.map((p) => (
            <li key={p.en} className="flex gap-2 text-[14px] text-fg-2">
              <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-signal" /> {p[lang]}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
