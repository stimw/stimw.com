# Usage Notes

Personal cheat sheet for working on this blog.

## Writing a new post

English posts go in `src/content/post/en/<slug>.md`, Chinese in
`src/content/post/zh/<slug>.md`.

### Frontmatter

```yaml
---
title: "Post title" # required, max 60 chars
lang: en # required, "en" or "zh"; must match the folder
description: "..." # required, used for SEO meta (50-160 chars)
publishDate: "12 May 2026"
tags: ["rust", "tutorial"] # optional
updatedDate: "20 May 2026" # optional
coverImage: # optional, shown at the top of the post
  src: "./cover.png"
  alt: "..."
ogImage: "/custom-og.png" # optional; auto-generated via Satori if omitted
draft: true # optional, prod build skips it
pinned: true # optional, surfaced in the home + listing "Pinned" section
---
```

### Bilingual pairs

To have an English + Chinese version of the same post, **use the same slug
in both folders**:

```
src/content/post/en/learning-rust.md
src/content/post/zh/learning-rust.md
```

The language switcher in the header jumps to the counterpart automatically.
If only one language exists, the switcher falls back to that language's home
page.

## URL structure

```
/                      English home
/posts/                English post list (paginated)
/posts/<slug>/         English post detail
/tags/                 English tag index
/tags/<tag>/           English tag filter
/rss.xml               English RSS
/about/                English About

/zh/                   Chinese home
/zh/posts/             Chinese post list
/zh/posts/<slug>/      Chinese post detail
/zh/tags/              Chinese tag index
/zh/tags/<tag>/        Chinese tag filter
/zh/rss.xml            Chinese RSS
/zh/about/             Chinese About
```

## Tag system

- Tag slugs are always **English** (e.g. `tutorial`, `rust`).
- Both English and Chinese posts use the same slugs.
- Display titles are localized via `title_zh` / `description_zh` in
  `src/content/tag/<tag>.md`:

```yaml
---
title: Rust # heading on the English tag page
title_zh: Rust 笔记 # heading on the Chinese tag page
description: ...
description_zh: ...
---
```

## Site metadata

Mostly `src/site.config.ts`:

- `url` / `title` / `author` / `description`
- `lang` / `ogLocale` / `date.locale` — keep them in sync (e.g. `en-US` /
  `en_US` / `en-US`)
- `menuLinks` — top nav (the header prefixes paths per language automatically)

`astro.config.ts` also has the `i18n` block, `webmanifest`, and Markdown
plugin wiring.

## Dino logo animation

CSS variables at the bottom of `src/components/layout/Header.astro`:

| Variable     | Meaning                              |
| ------------ | ------------------------------------ |
| `--start`    | First frame of the animation         |
| `--count`    | Number of frames                     |
| `--rest`     | Frame shown while idle (not hovered) |
| `--duration` | One loop's duration                  |
| `--scale`    | Logo size (mobile 2, desktop 3)      |

DinoSprites frame ranges (from `.ase` tags):

| Animation      | start | count |
| -------------- | ----- | ----- |
| idle           | 0     | 4     |
| move (default) | 4     | 6     |
| kick           | 10    | 3     |
| hurt           | 13    | 4     |
| crouch         | 17    | 1     |
| sneak          | 18    | 6     |

## Commands

| Command           | What it does                                                      |
| ----------------- | ----------------------------------------------------------------- |
| `bun dev`         | Dev server with hot reload                                        |
| `bun run build`   | Build to `dist/` and generate the pagefind search index           |
| `bun run preview` | Preview the production build locally                              |
| `bunx astro sync` | Regenerate content collection types (run if the editor complains) |
| `bun run lint`    | Biome auto-fix for ts/js/json                                     |
| `bun run format`  | Prettier for astro/md/css                                         |

## Deploy

`dist/` is a fully static site — drop it on Vercel / Netlify / Cloudflare
Pages, no config required.

## Gotchas

- After changing `content.config.ts`, run `bunx astro sync` to refresh types.
- Astro's glob loader **strips dots from filenames** when generating IDs, so
  bilingual posts use folders (`en/` / `zh/`) — not a filename suffix like
  `.en.md`.
- Pagefind only works on production builds; search is disabled in `bun dev`.
- Tabs vs spaces: Biome handles `.ts`/`.json` and Prettier handles
  `.astro`/`.md`/`.css`. To change indent style, both configs need to be
  updated.

## Key files

| File                                    | Purpose                                                              |
| --------------------------------------- | -------------------------------------------------------------------- |
| `src/site.config.ts`                    | Site metadata, nav menu, code-block themes                           |
| `src/content.config.ts`                 | Content collection schemas (post, tag)                               |
| `astro.config.ts`                       | Astro integrations, i18n, webmanifest, Markdown plugins              |
| `src/data/post.ts`                      | Helpers: `getAllPosts(lang)`, `postUrl()`, `stripLangPrefix()`, etc. |
| `src/components/layout/Header.astro`    | Top nav + dino logo + language switcher                              |
| `src/components/LanguageSwitcher.astro` | EN / 中文 toggle button                                              |
| `src/layouts/BlogPost.astro`            | Single-post layout (TOC, masthead, webmentions)                      |
| `src/plugins/remark-admonitions.ts`     | `:::note ... :::` style callouts                                     |
| `public/dino-vita.png`                  | Logo sprite sheet (DinoSprites by @ArksDigital)                      |
