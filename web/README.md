# AutoNovaQ website (v2)

A full rewrite of the AutoNovaQ marketing site: multi page, bilingual (English at `/`, Bangla at `/bn/`), dark and light themes, statically exported and served from Cloudflare Workers.

## Run

```bash
cd web
npm install
npm run dev        # http://localhost:3100
npm run build      # static export to web/out
npm run deploy     # build + wrangler deploy (worker name: autonovaq-web)
```

## Structure

| Path | What lives there |
| --- | --- |
| `app/` | Thin route files. Each English route has a twin under `app/bn/`. |
| `views/` | One component per page, rendered with `lang="en"` or `lang="bn"`. |
| `components/` | Shared UI: nav (language switch and theme toggle), footer, demos, pricing. |
| `lib/i18n.ts` | `tr()`, `L()` for localised links, hreflang metadata helper. |
| `lib/meta.ts` | Titles and descriptions for every page in both languages. |
| `lib/features.ts`, `lib/content.ts`, `lib/modulesData.ts` | All copy, each string as `{ en, bn }`. |
| `app/globals.css` | Design tokens. Dark is default, `[data-theme="light"]` flips them. |
| `_worker.js` | Serves `out/` and handles `POST /api/contact` (needs `DATABASE_URL`). |
| `scripts/brand.py` | Regenerates favicon, app icons and `og.png` from the logo mark. |

## Editing copy

Change the `{ en, bn }` pair in `lib/` or the `t("English", "বাংলা")` call in the matching `views/` file. Both languages build from the same component, so layout stays in sync.
