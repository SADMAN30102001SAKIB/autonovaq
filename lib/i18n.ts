import type { Metadata } from "next";

export type Lang = "en" | "bn";
export type T = { en: string; bn: string };

export const langs: Lang[] = ["en", "bn"];

/** Pick a translation: tr(lang)("English", "বাংলা") */
export const tr = (lang: Lang) => (en: string, bn: string) => (lang === "bn" ? bn : en);

/** Localise an internal path. Paths always start and end with "/" (or carry a hash/query). */
export function L(lang: Lang, path: string) {
  if (lang === "en" || /^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return path === "/" ? "/bn/" : `/bn${path}`;
}

export function langFromPath(pathname: string): Lang {
  return pathname === "/bn" || pathname.startsWith("/bn/") ? "bn" : "en";
}

export function swapLangPath(pathname: string, to: Lang) {
  const base = langFromPath(pathname) === "bn" ? pathname.replace(/^\/bn/, "") || "/" : pathname;
  return L(to, base.endsWith("/") ? base : base + "/");
}

/** Shared per page metadata with hreflang alternates. `path` is the English path, e.g. "/pricing/". */
export function pageMeta(lang: Lang, path: string, title: T | null, description: T): Metadata {
  const url = L(lang, path);
  return {
    ...(title ? { title: title[lang] } : {}),
    description: description[lang],
    alternates: {
      canonical: url,
      languages: { en: path, bn: L("bn", path), "x-default": path },
    },
    openGraph: {
      title: title ? `${title[lang]} · AutoNovaQ` : undefined,
      description: description[lang],
      url,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "AutoNovaQ" }],
    },
  };
}
