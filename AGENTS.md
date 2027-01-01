# Agents Guidelines

## Project overview

- Next.js 16 + App Router static export (`output: "export"`), React 19, TypeScript (strict), Tailwind CSS v4.
- UI is built with shadcn/ui + Radix primitives (`src/components/ui/*`) and icons via `lucide-react`. Theming via `next-themes`, toasts via `sonner`, charts via `recharts`.
- The app ships to GitHub Pages as pure static files (no Node runtime). This means:
    - All routes must be pre-rendered at build time via `generateStaticParams()` for dynamic routes.
    - No server-side runtime features (API routes, ISR, middleware).
        - Images require `unoptimized: true` in `next.config.ts`.
        - `sitemap.ts`, `robots.ts` and `manifest.ts` use `export const dynamic = "force-static"`.

## Repo layout

- `src/app/*`: routes and layouts. `src/app/layout.tsx` wires global providers (`ThemeProvider`, `StationFiltersProvider`, `AudioPlayerProvider`), always-on UI (Header/Footer/PlayerBar/Toaster) and `PostHogAnalytics`.
    - Static pages: `/about`, `/privacy`, `/terms`, `/survey-results` (index), plus `not-found.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`.
    - Dynamic routes: `/station/[id]` (`layout.tsx` holds `generateStaticParams`, `generateMetadata` and JSON-LD, `page.tsx` renders), `/survey-results/[year]`.
- `src/config/site.ts`: deployment target (`USE_CUSTOM_DOMAIN`, `CUSTOM_DOMAIN_URL`, `GITHUB_PAGES_URL`, `REPO_NAME`).
- `src/components/*`: app components (`radio`, `survey-results`, `layout`, `ui`, `icons`, `illustrations`) plus root-level `theme-provider`, `theme-toggle`, `survey-toast`, `posthog-analytics`, `breakpoint-indicator`, `scrolling-text`.
- `src/lib/*`: shared code.
    - `src/lib/config.ts`: `siteUrl` (absolute URLs for metadata, sitemap, robots) and `basePath` (asset prefix), both derived from `src/config/site.ts`.
    - `src/lib/data/*`: static data sources (stations + surveys).
    - `src/lib/hooks/*`: client hooks (`audio-player`, `station-filters`, `use-back-to-close`, `use-debounce`, `use-favourites`, `use-listen-tracking`, `use-media-query`, `use-media-session`, `use-search-tracking`, `use-station-metadata`, `use-track-cover`, `use-wake-lock`).
    - `src/lib/types/*`: shared TS types (`radio.ts`, `survey.ts`, `survey-report.ts`, `survey-report-with-districts.ts`).
    - `src/lib/posthog.ts`, `src/lib/utils.ts` (`cn`, date/number formatters), `src/lib/survey-format.ts` (what changed between survey years: age brackets and what "most followed" is a share of), `src/lib/survey-tables.ts` (table columns and the helpers that build a survey's tables), `src/lib/survey-from-report.ts` (tables to page shape).
- `scripts/analyze-station-loudness.ts`: stream loudness analysis (`npm run loudness`).
- `scripts/check-surveys.ts`: checks survey tables against each other (`npm run check:surveys`).
- Installing: `src/app/manifest.ts` lets phones and desktop browsers install the site as an app. There is no service worker, so nothing works offline. Every PostHog event carries `is_installed_app`, set in `initPostHog`, which tells those visits apart without an event of its own. Its icons in `public/images/icons/` are drawn from `brand-identity/svg/icon.svg`. The maskable one fills the square and has a smaller mark, so Android can crop it to any shape. `ThemeColor` (`src/components/theme-color.tsx`) matches the phone's status bar to the theme.
- OG images: `src/lib/og.tsx` holds the templates as JSX for `next/og`. The build renders them through `src/app/og.png/route.tsx` (site) and `src/app/og/[file]/route.tsx` (one per enabled station), so nothing generated is committed. `.github/assets/og.png` is a copy for the README. Refresh it from `out/og.png` after changing the site image.
- `brand-identity/*`: the logo. `src/app/favicon.ico`, `icon.svg` and `apple-icon.png` are copies of its icon files, and `SiteLogo` (`src/components/icons/site-logo.tsx`) draws the mark in the footer and about page. The header and OG images show the name only. The about page also explains the logo with `LogoCross` (`src/components/illustrations/logo-cross.tsx`). `svg/` and `png/` hold the exported files and `README.md` shows them. Its three colours are site tokens (dark and light page backgrounds, muted grey). `brand-identity/archive/` holds explored directions and the steps to rebuild the files (`make-logo/final/rebuild.md`), and is not committed.
- `docs/*`: design and audit notes.
- `DESIGN.md`: design guidelines. Which colour, text size, radius, shadow, duration, layer and spacing step to use where. Read it before changing UI.

## Core flows & patterns

### Audio playback architecture

- Audio playback is centralized in `src/lib/hooks/audio-player.tsx` (context provider + `useAudioPlayer`).
    - A single `<audio>` element lives in the provider, shared across the entire app.
    - UI controls live in `src/components/layout/player-bar.tsx` and station list/cards.
    - The now-playing drawer (`src/components/layout/now-playing-drawer.tsx`) has three layouts: phone, desktop and landscape phone (`now-playing-landscape.tsx`, matched by `LANDSCAPE_PHONE_QUERY` on height and touch, since a phone on its side can be wider than `md`). Turning a phone sideways while a station plays opens it, turning it back closes it. While open it has a history entry of its own, so the Back button closes it (`use-back-to-close.ts`).
    - The bars in the phone and desktop drawers (`SoundBars`) follow the real sound, read from the side in `src/lib/audio-tap.ts` so playback never depends on it. Where the sound cannot be read they fall back to the decorative `LiveBars` animation:
        - Every browser on iPhone and iPad, and Safari on Mac: no `captureStream()`. Do not route playback through Web Audio to get around it, since Safari can go silent in the background.
        - Firefox before version 149, for the same reason.
        - Stations marked `corsBlocked`, in every browser.
    - The lock screen, notification and car controls come from the Media Session API in `src/lib/hooks/use-media-session.ts`, called by `PlayerBar`. They follow the same station order as the skip buttons.
    - Station ordering mechanism: Pages (like `src/app/page.tsx`) call `setStationsOrder([...])` to define next/prev navigation order. PlayerBar reads this to enable skip controls.
    - State coordination: `currentStation` + `isPlaying` are global. All play buttons trigger `setStation(station)`, which auto-plays and updates `recentlyPlayed` in localStorage.
    - Volume persistence: Volume is debounced and saved to localStorage (`playerVolume` key).

### Analytics events

- Custom PostHog events go through `captureEvent` in `src/lib/posthog.ts`, which types each event's properties. Outside production it logs `[analytics] <name>` to the console instead of sending.
- PostHog is on the free plan: add an event only if it informs a decision, one per user action, never per keystroke, poll or timer. Check what autocapture already records first.
- Listening events come from `src/lib/hooks/use-listen-tracking.ts`, driven by the audio element's events in `audio-player.tsx`, and are keyed by station `id`:
    - `station_played`: audio became audible (the element's `playing` event, not the click). `resumed` is true when the same station was paused just before.
    - `listen_ended`: the listen stopped, with `seconds` and a `reason` of `pause`, `switch`, `ended`, `error` or `page_hide`. A tab killed without `pagehide` sends none.
    - `stream_error`: the element's `error` event, with `media_error_code` (`MediaError.code`) and `was_playing`.
- `station_searched` comes from `src/lib/hooks/use-search-tracking.ts`, called on the homepage: one event per search, with the `query` and the number of `results` shown. It is sent when the search ends (field cleared, a different search started or the page left), not while typing. A term counts once it stays unchanged for 1.5 seconds, and shorter or longer versions of the same word are one search, reported as the longest.

### Live metadata polling

- Live "now playing" metadata is implemented in `src/lib/hooks/use-station-metadata.ts`.
    - Why disabled in dev? Streaming endpoints often have CORS restrictions and polling adds dev noise. A `process.env.NODE_ENV === "development"` guard skips fetching.
    - Only runs when `station.metadata.isEnabled === true` and `currentSongUrl` is set in `src/lib/data/stations.ts`.
    - Supported `currentSongMethod` values: `shoutcast`, `shoutcast-jsonp`, `icecast`, `voscast`, `radioco`, `radioking`, `radiojar`, `zeno` (each parses the response differently, see `RadioStationMetadata` in `src/lib/types/radio.ts`).
    - `shoutcast-jsonp` loads Shoutcast v2 `stats?sid=1&json=1` via a `<script>` tag with a `callback` param. Use it when a Shoutcast server has no CORS headers.
    - `zeno` subscribes to a server-sent events stream instead of polling.
    - `radioking` also returns the track's album `cover` (skipped when `default_cover` is true), shown via `StationArtwork`'s `cover` prop in the player bar and now-playing views, with the station image as a corner badge.
    - Other methods poll every 60 seconds while `isPlaying === true`, skipping fetches while the tab is hidden.
    - Stations without their own cover get one from the iTunes Search API via `src/lib/hooks/use-track-cover.ts`: one lookup per new title, cached for the visit, used only when both artist and track match (in either order, since Bay sends `Title - Artist`). Titles containing the station's own name (slogans between songs) are never searched. Lookups stop for the visit if Apple answers 403 or 429.

### Station detail pages

- Individual station pages live at `src/app/station/[id]/`.
    - `layout.tsx` uses `generateStaticParams()` to pre-render a page for each station at build time, and emits per-station metadata and `RadioStation` JSON-LD.
    - `page.tsx` displays station info (genres, location, FM frequency), survey rank and history, social links, network stations, similar stations and an embedded player.
    - Network stations come from `NetworkStations` (`src/components/radio/network-stations.tsx`), which lists every other station with the same `network` under "More from <network>". Disabled ones are greyed out and still link to their page. Similar Stations leaves the network out on this page, so no station appears twice.
    - Station `id` from `src/lib/data/stations.ts` becomes the route param (ex. `"bay"` -> `/station/bay`).

### Survey data flow

- Surveys are static, typed datasets in `src/lib/data/surveys/*`, accessed through helpers in `src/lib/data/surveys/index.ts` (`getSurveyById`, `getAllSurveys`, `getLatestSurvey`, `getRankedStations`, `getStationSurveyRank`, `getStationSurveyHistory`, `getSurveyStationLabel`).
    - `src/components/survey-results/` has one folder per tab of the new survey page (`overview`, `stations`, `audience`, `programmes`, `reception`) plus `shared` for the chart pieces they use. `survey-edition.tsx` puts them together. 2021 to 2025 use it so far, listed in `EDITIONS` in `src/app/survey-results/[year]/page.tsx`. `old/` draws the other years with Recharts, and `station-page/` holds what station pages show.
    - The dynamic route `src/app/survey-results/[year]/page.tsx` uses `generateStaticParams()` because the app is statically exported.
    - Every survey is stored as the report's own tables, and `src/lib/survey-from-report.ts` turns them into the `Survey` shape the pages read. 2021 onwards use `SurveyReport` (`src/lib/types/survey-report.ts`) and `toSurvey`. 2015 to 2020 use `SurveyReportWithDistricts` (`src/lib/types/survey-report-with-districts.ts`) and `toSurveyFromDistrictReport`, because those reports print shares and population estimates, wider age groups and districts.
    - Reports up to 2020 name only the month, so show `weekOfAssessment`, never `periodStart`.
    - Store what the report prints and work out the rest, such as rank and leader. A blank or "-" is `null`, which means too few to show, not zero.
    - `reach` is who named the station among up to three heard the day before, not a favourite station. `averageAudience` is listeners per half-hour, not listeners that day.
    - Half-hour audiences are in `half-hours/<year>.ts`. Import those files only from the page that shows them, since `surveys/index.ts` ships to every visitor.
    - To add a new survey: 1. Put the PDF in `public/reports/` and create `src/lib/data/surveys/<year>.ts` like `2025.ts`, one table for each table in the report, with its page number. Many tables are images, and copied text can slip out of line with its row, so read the numbers off the rendered page. Do the same for `half-hours/<year>.ts`. 2. Add new station ids to `survey-stations.ts`, with a label if the station isn't in `stations.ts`. 3. Register it in `src/lib/data/surveys/index.ts` with `toSurvey`. 4. Add it and its half-hours to `EDITIONS` in `scripts/check-surveys.ts` and run `npm run check:surveys`. 5. Add it to `EDITIONS` in `src/app/survey-results/[year]/page.tsx`, with the year before as `previous`. The report's `id` becomes the route param (ex. `"2025"` -> `/survey-results/2025`).
    - If the new report's format differs: a table added or dropped is an optional field on `SurveyReport`. If most tables change their units or columns, `SurveyReport` becomes the new format, and the old one is renamed after what sets it apart, like `SurveyReportWithDistricts`, with its own `toSurvey` and checks. Update `survey-format.ts` too, since it treats every year from 2021 as the same format.

## Conventions

### Import & component patterns

- Prefer path aliases from `tsconfig.json` (`@/*`, `@/components/*`, `@/ui/*`, `@/lib/*`, `@/utils/*`, `@/hooks/*`) over relative imports.
- Client boundaries: Add `"use client"` only when needed (hooks, state, effects). `src/app/layout.tsx` wraps providers at the root, so most page/component files can stay server components.
- Use `cn()` from `src/lib/utils.ts` for conditional Tailwind classes (combines `clsx` + `tailwind-merge`).
- shadcn/ui customization: Components in `src/components/ui/*` are meant to be edited directly (not treated as locked library code). Modify them to fit design needs.

### Code style

- Formatting is opinionated (`prettier.config.mjs`):
    - Tabs (width 4), double quotes, semicolons, ES5 trailing commas.
    - Sorted imports via `@ianvs/prettier-plugin-sort-imports`. Order: React -> Next -> third-party -> blank line -> types -> `@/config` -> `@/lib` -> `@/components/ui` -> `@/components` -> `@/styles` -> `@/app` -> blank line -> relative.
    - Tailwind classes sorted via `prettier-plugin-tailwindcss`.
- Tailwind v4:
    - `src/app/globals.css` uses `@import "tailwindcss"` and `@import "tw-animate-css"` (no `tailwind.config.js`).
    - Dark mode via `@custom-variant dark (&:is(.dark *))`. Theme tokens are defined inline via `@theme inline`.
    - No JIT mode config needed (always on in v4).

### Data conventions

- Station images: Use `basePath` from `@/lib/config` for image URLs (ex. `${basePath}/images/stations/bay.jpg`).
- Station metadata: Only enable (`metadata.isEnabled: true`) if the endpoint is verified working from a browser on another origin. Metadata is disabled in dev, so test with curl:
    - Stream and metadata URLs must be `https://`. The site is served over HTTPS, so browsers block `http://` requests as mixed content (including JSONP scripts).
    - Check CORS with `curl -i -H "Origin: https://example.com" <url>` and look for `Access-Control-Allow-Origin`.
    - No CORS on Shoutcast: try `<server>/stats?sid=1&json=1&callback=cb`. If it returns `cb({...})`, use `shoutcast-jsonp`.
    - Check the server type before picking a method: some stations labelled Shoutcast are actually Icecast/AzuraCast (`status-json.xsl`), and the metadata host may differ from the one in `streamUrl`.
    - An empty title or a station slogan instead of a song means the station doesn't send song info. Leave metadata disabled with a `// No song metadata provided by station.` comment.
- Station `corsBlocked`: Set it on stations whose stream does not send CORS headers for the site. They play without `crossOrigin` and keep the decorative bars in the now-playing drawer. A station missing the flag still plays, after one failed attempt.
- Station networks: Optional `network` on stations that share a public brand with other stations (ex. `"Bay"`, `"Radio 105"`). The value is printed as the section heading, so it is the brand name, not the company that owns the stations. Set it only where the stations' own websites show the shared brand, and add a new brand to `StationNetwork` in `src/lib/types/radio.ts`. Code, data and docs say "network". "Sister station" is for description prose only.
- Station socials: Optional `socials` object on stations with `facebook`, `instagram`, `tiktok`, `youtube` URLs. Displayed on station detail pages.
- Station descriptions: Optional `description` on stations, shown as the about paragraph on the station page and used as its meta description and JSON-LD `description`. Without one, the meta description falls back to a generic line and the page shows nothing. Write one to three sentences covering owner, launch year, format and platforms, following these rules:
    - Only facts confirmed by a citable source. Leave out anything uncertain, inferred or conflicting rather than softening it.
    - No programmes, presenters, ratings or people's names. They change often and would need upkeep.
    - Dates to the year only.
    - Nothing true of every station, such as being licensed or live around the clock.
    - No other outlets of the same owner that aren't radio stations, such as TV channels or newspapers. The owner's other radio stations are fine.
    - No language claims, since presenters and shows vary.
    - Frequency and location come from the station's own data.
- Survey years: The `id` must match the filename (ex. `2025.ts` -> `id: "2025"`) and becomes the URL param.

## Dev workflows

- `npm run dev` - local dev
- `npm run build` - builds + exports static site into `out/`
- `npm run build:preview` - serves `out/` for a static preview
- `npm run lint` - ESLint on `src`, including the `DESIGN.md` rules
- `npm run format` / `npm run format:check` - Prettier
- `npm run check:surveys` - check survey tables, after changing one
- `npm run loudness` - analyse stream loudness (`scripts/analyze-station-loudness.ts`)
- `npm run clean` - clears `.next/`, `out/`, and `node_modules/`

There are no automated tests. Before calling a change done, run `npm run format:check` and `npm run build`, which also lints and type-checks. For a UI change, also check the page in a browser at phone and desktop widths, in light and dark.

## Deployment / environment

- GitHub Pages deploy is via `.github/workflows/deploy-gh-pages.yml` (Node 24, on push to `main`) and uploads `./out`.
- Deployment target: `src/config/site.ts` toggles between the custom domain (`USE_CUSTOM_DOMAIN: true`, current) and the GitHub Pages subpath. The `basePath` formula (`/${REPO_NAME}` in production when not on the custom domain, else empty) is duplicated in `next.config.ts` and `src/lib/config.ts`. Keep both identical.
- PostHog analytics is intentionally production-only (`process.env.NODE_ENV === "production"` check in `src/lib/posthog.ts`) and requires env vars, passed as repository secrets in the workflow:
    - `NEXT_PUBLIC_POSTHOG_KEY`
    - `NEXT_PUBLIC_POSTHOG_HOST` (defaults to `https://eu.i.posthog.com`)
    - See `src/lib/posthog.ts` and `src/components/posthog-analytics.tsx` for implementation.
- Build outputs: The `out/` directory is the static export target. It must contain a `.nojekyll` file (added by workflow) to prevent GitHub Pages from treating underscored files as Jekyll partials.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
