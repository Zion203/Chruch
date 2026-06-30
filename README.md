# CSI St. John's Church · Perungalathur — Parish Noticeboard

A mobile-first, bilingual (தமிழ் / English) parish noticeboard for **CSI St. John's
Church, Perungalathur**. Visitors open straight to a calm, reading-first feed of
**updates (with photos), Bible verses, service times, events, announcements and
notifications**.

Design direction — **calm, warm and photo-forward.** Ink on warm paper in the
Medium reading tradition, a single restrained accent, and one red kept only for
urgent notices. The church's own photograph carries the identity (avatar + home
hero), so the page feels like *this* parish rather than a template. Light and
dark themes, both warm. Posts can carry an uploaded photo.

## Run it

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
```

Build for production / deploy to any static-friendly host (e.g. Vercel):

```bash
npm run build
npm start
```

## Routes

| Path           | Screen                                            |
| -------------- | ------------------------------------------------- |
| `/`            | Feed — verse of the day, filter chips, post cards |
| `/schedule`    | Service times grouped by weekday                  |
| `/post/[id]`   | Full post detail (calendar / maps / share)        |
| `/admin`       | All posts — create / edit / delete (PIN-gated)     |
| `/admin/new`   | New post form                                     |
| `/admin/[id]`  | Edit post form                                     |

Language and theme toggles live in the top bar on every screen.

## Admin access (only you)

There is no public "Post" button — visitors only see **Feed** and **Schedule**.
Admin is reached by the small **lock icon** in the top bar (or the `/admin` URL)
and is protected by a **PIN**. This is light, client-side deterrence (the code
runs in the browser), not strong security — it simply keeps admin out of sight.

Set your own PIN in [`src/lib/config.ts`](src/lib/config.ts) (`ADMIN_PIN`,
default `1611`). Unlocking lasts for the browser-tab session; use **Lock admin**
at the bottom of the admin screen to lock again.

## Publishing content — two modes

The app runs in one of two modes depending on whether Supabase keys are set:

- **Remote mode (recommended for going live):** add your Supabase keys and the
  admin saves to the cloud — sign in once and every edit + photo is **live for
  everyone instantly**, no commits, from any device. Setup:
  [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md). Free tier.
- **Local mode (default, no setup):** the published posts live in a committed
  file and you publish by pushing. Described below.

Switching is just adding/removing two env vars (`.env.example`) — the whole UI,
bilingual content, images and admin form are identical in both modes.

### Local mode (git-as-CMS)

The published posts everyone sees live in one committed file:
[`src/data/posts.json`](src/data/posts.json). Because the public site reads that
file, the way you update the site is:

1. Open **admin** → add / edit / delete posts (you'll see a preview).
2. Click **Download posts.json** (bottom of the admin screen).
3. Replace `src/data/posts.json` in the project with the downloaded file.
4. **Commit & push.** Your host (e.g. Vercel) redeploys and everyone sees it.

While you're editing, changes are kept in **this browser only** (a local working
copy in `localStorage`) so you don't lose work — the admin shows a note when you
have unpublished changes. **Discard local changes** reverts to the published
file. Visitors never write anything; they always read the committed JSON.

> One-time setup: connect the repo to a host (Vercel + GitHub is free and works
> out of the box for Next.js) so that "push" triggers a redeploy.

### Photos on posts

Any post can carry one photo. Two ways:

- **Committed (recommended):** drop an image file into `public/posts/` and set
  the post's `image` to its path, e.g. `"/posts/family-day.jpg"`. The sample
  posts do this (currently all pointing at copies of `church.png` — replace the
  files in `public/posts/` with real photos and push; no JSON edit needed).
- **From the admin form:** **Add a photo** embeds the image directly (auto-
  downscaled to ~1280px). Convenient for drafting, but it makes `posts.json`
  large, so prefer file paths for committed posts.

Other keys in `localStorage`: `csi_stjohns_lang` (`en`|`ta`),
`csi_stjohns_theme` (`light`|`dark`|`system`), `csi_stjohns_posts_v2` (your local
working copy of posts).

### Want true multi-device editing later?

The data layer ([`src/lib/store.ts`](src/lib/store.ts)) is the single swap
point: replace the read/write functions with API calls to a database (Supabase,
Firebase, etc.) and the rest of the app is unchanged.

## The post data model

Each post (`src/lib/types.ts`) is one object:

```ts
{
  id: string;
  type: "update" | "verse" | "service" | "event" | "announcement" | "notification";
  title:     { en, ta };   // for `verse`, this holds the verse text
  body:      { en, ta };   // longer copy; empty for verse/service
  reference: { en, ta };   // verse only, e.g. "1 Corinthians 13:4"
  startDate: string | null;  // "YYYY-MM-DD"
  endDate:   string | null;
  startTime: string | null;  // "HH:MM" 24h; service may store "06:30,08:30"
  endTime:   string | null;
  location:  { en, ta };
  mapUrl:    string | null;  // Google Maps link
  image:     string | null;  // optional photo, stored as a downscaled data URL
  weekday:   number | null;  // service only: 0=Sun..6=Sat
  pinned:    boolean;        // floats to top of the feed
  notify:    boolean;        // urgent treatment (default on for notifications)
  createdAt: number;
  updatedAt: number;
}
```

Every post carries **both languages**; the reader chooses which to see, and the
admin form requires both before saving.

## Project map

- `src/app/` — routes (App Router)
- `src/components/` — UI (feed, cards, detail, schedule, admin, admin gate)
- `src/lib/` — `types`, `i18n` (string table), `store` (persistence), `seed`
  (sample data), `format` (dates/times/.ics), `image` (photo resize), `config`
  (admin PIN)
- `src/styles/` — `tokens.css` (theme variables), `base.css`, `components.css`
- `public/church.png`, `public/mark.svg` (favicon)
