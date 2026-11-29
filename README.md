# the-other-shore

The Other Shore — personal website and blog, maintained with Astro.
Simple homepage, five sections, no future reorg.

## Homepage — for now, just this book

`src/pages/index.astro` — simple, no tabs, nothing else. Just the Interactive Linux Book, v0.1.0 Skeleton Edition, and its table of contents (chapters 0–10 in 4 parts).

The other sections — blog, diary, thoughts, notes, future books — stay in the repo as drafts, invisible, until Ning chooses to publish them. Then they can appear on the homepage.

## Content — all in src/content/

- `books/<slug>/` — one folder per book. Linux is `books/linux/` with `index.md` + chapters in the same folder. A new book is a new folder, no code change, no move.
- `blog/` — one file per post, `YYYY-MM-DD-slug.md`
- `diary/` — one file per entry, `YYYY-MM-DD-slug.md`
- `thoughts/` — one file per random thought, edited in place. Bump `updated:` in the frontmatter, don't make a copy. Git is the version history.
- `notes/` — reading notes, same file-per-note shape.

## Publish — you choose, per item

Default is private. Nothing is visible unless you set BOTH:

```yaml
published: true
draft: false
```

Every item uses the same frontmatter:

```yaml
title: ...
date: 2026-11-29
updated: 2026-11-29
draft: true
published: false
tags: []
```

- Homepage lists only published items. A section appears only if it has at least one published item — so an unpublished diary never shows a Diary link at all.
- Section pages use the same filter. Drafts get no page, no link, and no listing.
- A book is visible only when its `index.md` is published, and a chapter only when the book AND that chapter are published.
- To unpublish, flip it back to `draft: true` / `published: false`. It disappears from the homepage on the next build.

Warning: `public/` is always public. Never put a draft's image or audio in `public/`. A draft's assets stay next to that draft file, so they stay invisible with it.

## Assets

Two places only:

- Shared: `public/images/`, `public/audio/`, `public/files/` — served as-is at `/images/...`, `/audio/...`
- Per-item: next to that item, e.g. `src/content/blog/2026-11-29-hello/cover.jpg` — so a post never loses its images.

Code assets:

- `src/assets/` — images Astro optimizes
- `src/styles/global.css` — all global CSS, only here
- `src/components/`, `src/layouts/` — reusable UI

Never put CSS in `public/` or next to a post.

## Develop

```sh
npm install
npm run dev
npm run build
```

## Linux book

See `src/content/books/linux/index.md` — v0.1.0 Skeleton Edition. The full interactive book lives in Muse as `interactive-linux-book`; updates stay in place with version history.

