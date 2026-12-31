# Design Guidelines

Which colour, text size, radius, shadow, duration, layer and spacing step to use where. Read this before changing UI.

## Sources of truth

- `src/app/globals.css` owns every value: colours, radii, fonts, keyframes. This file never repeats a value, only says what each token is for.
- `src/components/ui/*` owns the primitives (button, card, badge and so on). Edit them directly when a rule here changes.
- This file owns roles, rules and recipes.

Use Tailwind's own class names. Do not add custom utilities for sizes, shadows or layers.

## Principles

- The interface itself is monochrome: header, player bar, cards and controls. The station grid is a wall of radio station logos, each in its own brand colours, and that artwork carries the colour.
- Saturated colour means state: something is playing, something is a favourite, something is destructive, something has live song info, something has a rank, something went up or down, something is featured. It is never decoration.
- One scale per property. Use a listed value, and when none fits exactly, take the nearest one. A new step is a change to the scale, not to one component: add it here and to the lint rule in the same change, and only when an existing step cannot do the job.

## Colour

Surfaces and text use the semantic tokens: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `muted-foreground`, `accent`, `border`, `input`, `ring`. `primary` is the foreground colour, so a primary button is monochrome.

Colours that carry meaning:

| Token                        | Means                            | Used on                                                        |
| ---------------------------- | -------------------------------- | -------------------------------------------------------------- |
| `live`                       | audio is playing                 | live dot, "Now playing" label, `LiveBars`                      |
| `favourite`                  | station is a favourite           | filled heart, heart hover                                      |
| `metadata`                   | live song info                   | the music icon on station cards and the station page song line |
| `destructive`                | the action removes something     | destructive button and badge                                   |
| `increase`, `decrease`       | up or down since the last survey | arrows in the station ranking, lines in the change chart       |
| `rank-1`, `rank-2`, `rank-3` | first, second, third place       | survey rank badges, as `bg-rank-1/20 text-rank-1`              |
| `featured`                   | station is featured              | Featured badge, as `bg-featured text-featured-foreground`      |

`rank-1` is also the survey gold: the trophy beside a station's survey rank uses it at every rank.

Rules:

- No raw palette classes (`text-red-500`, `bg-zinc-900`) and no hex, `rgb()`, `hsl()` or `oklch()` literals in components.
- A resting, unselected control is `text-muted-foreground`, not a grey from the palette.
- Decorative icons are `text-muted-foreground` or inherit `currentColor`. Only the icons named in the table above are coloured.
- On top of artwork, black and white are allowed because they must not follow the theme. That covers the dark see-through layer that keeps a button or label readable over a logo: `bg-black/NN`, `from-black/NN`, `ring-black/10`, `text-white`, `fill-white`. Opaque `bg-black`, `bg-white` and `text-black` are not allowed anywhere.
- Charts use `--chart-1` to `--chart-8` for series and `--heatmap-1` to `--heatmap-5` for ordered ramps. Categorical colour identifies a series and a ramp shows quantity. To compare up to four things, use `--chart-6`, `--chart-7`, `--chart-8` and `--foreground`, which stay apart for colour-blind readers.

Exceptions:

- `src/components/illustrations/*` draws pictures and may use its own colours.
- `src/lib/og.tsx` mirrors the dark theme as hex, because the OG image renderer cannot read CSS variables. Update it when the dark `background`, `foreground`, `muted-foreground` or `border` tokens change.

## Typography

One family, `font-sans`. Numbers that line up in columns get `tabular-nums`.

| Class                   | Role                                                          |
| ----------------------- | ------------------------------------------------------------- |
| `text-xs`               | meta, badges, chips, tooltips, source lines. Nothing smaller. |
| `text-sm`               | secondary lines, controls, nav, card descriptions             |
| `text-base`             | body prose, primary line of a two-line block                  |
| `text-lg`               | section heading, card title, lead paragraph                   |
| `text-xl`               | prose subheading, now-playing title                           |
| `text-2xl`              | page-section `h2`, compact hero `h1`                          |
| `text-3xl` / `text-4xl` | page `h1` (phone / `md` and up), big stat value               |
| `text-5xl`              | station name at `lg` and up, and in the landscape player      |
| `text-6xl` and larger   | the 404 numerals only                                         |

No arbitrary sizes (`text-[13px]`). Headings are `font-semibold`, page `h1` is `font-bold`, labels inside tiles are `font-medium`. Prose paragraphs get `leading-relaxed`.

## Radius

Every step derives from `--radius`.

| Class          | Role                                                                    |
| -------------- | ----------------------------------------------------------------------- |
| `rounded-xs`   | marks of 10px or less: legend swatch, tooltip arrow                     |
| `rounded-sm`   | `Kbd`, menu items, table swatches                                       |
| `rounded-md`   | controls: buttons, inputs, select, badges, tooltips, plus small artwork |
| `rounded-lg`   | tracks, tiles and panels inside a page, plus medium artwork             |
| `rounded-xl`   | `Card`, hero band, large artwork                                        |
| `rounded-full` | dots, icon discs, round icon buttons                                    |

Not in use: bare `rounded`, `rounded-2xl` and larger, arbitrary lengths (`rounded-[6px]`). A percentage radius is fine where the shape must scale with its parent, as on the `StationArtwork` corner badge.

## Elevation

| Class       | Role                                                           |
| ----------- | -------------------------------------------------------------- |
| `shadow-xs` | controls                                                       |
| `shadow-sm` | resting surface (`Card`), raised segment in a track            |
| `shadow-md` | floating: menus, tooltips, badge over artwork, card hover lift |
| `shadow-xl` | lifted artwork, hover preview                                  |

Not in use: bare `shadow`, `shadow-lg`, `shadow-2xl`, `shadow-inner`, arbitrary shadows. A `Card` needs no shadow or radius class of its own.

## Motion

| Class                                                           | Role                                                  |
| --------------------------------------------------------------- | ----------------------------------------------------- |
| `transition-colors`, `-opacity`, `-shadow`, `-transform` (bare) | hover, focus and press feedback, at the default 150ms |
| `duration-200`                                                  | a reveal on a surface                                 |
| `duration-300`                                                  | the cap, for overlays and card hover                  |

When to animate:

- An animation needs a reason: feedback for an action, a change of state, or showing where something came from. If it only looks nice and is seen often, leave it out.
- Things used many times a session (play, favourite, filter chips) get feedback only, not an entrance.
- An entrance starts at 95% scale with opacity, never from nothing, and grows from its trigger, as the select and tooltip do.
- A button, chip, segment or tile shrinks slightly while pressed, so a tap gets an answer at once: `active:scale-[0.97]`, or `0.98` on something as large as a station card.
- A tooltip waits 200ms before it opens, long enough that passing over a control does not flash one. While one is open, the next opens at once with no animation.

How to write it:

- Name the properties. No `transition-all` and no bare `transition`. Use `transition-[color,box-shadow]` when the named utilities do not fit.
- Animate `transform`, `opacity`, colour, shadow and filter. Not layout properties such as width, height, padding, margin or gap.
- `scale-*`, `translate-*` and `rotate-*` set their own properties. `transition-transform` covers them. In a custom list name `scale`, `translate` or `rotate`, not `transform`.
- Durations are `100`, `150`, `200` or `300`, and nothing runs longer. `duration-0` switches a transition off, as under `motion-reduce:`.
- Hover and colour changes keep the default curve. Something that enters or leaves uses `ease-out`, something that moves back and forth uses `ease-in-out`, as `LiveBars` does, and constant motion such as the scrolling text is `linear`. Never `ease-in`, which starts slowly and makes the interface feel late. No arbitrary easing.
- Use a transition for anything that can be triggered again before it finishes. Keyframes are for loops and one-off entrances.
- Hover styles go through `hover:`, which only applies on devices that can hover. Do not write `:hover` in CSS.
- Loops stop under `motion-reduce:`. Colour and opacity changes can stay.

Exempt: ambient loops (`LiveBars`, `ScrollingText`, spinners, skeleton pulse), and the drawer and toasts, which keep their libraries' own timing.

## Layering

| Class  | Layer                                           |
| ------ | ----------------------------------------------- |
| `z-10` | raised within a component: sticky cells, badges |
| `z-40` | always on screen: header, player bar, toasts    |
| `z-50` | overlays: drawer, menus, tooltips               |

No other z-index values, apart from `z-0` and `-z-10` to order layers inside one component.

## Layout and spacing

- Pages sit in `container mx-auto px-4`. Vertical padding is `py-8 md:py-12` for a standalone page and `py-6 md:py-8` for the band that opens a longer page. Each section stacked under that band takes `py-4 md:py-6`.
- Reading-width content adds an inner `mx-auto max-w-3xl`.
- Breakpoints are Tailwind's defaults.
- Anything that must clear the player bar reads `--player-bar-height`. The fixed header and player bar pad with `env(safe-area-inset-*)`.
- Arbitrary sizes and positions are fine where the layout needs them: `w-[…]`, `h-[…]`, `calc()`, `clamp()`, percentages.
- Padding, margin and gap use eight steps: `0`, `1`, `2`, `3`, `4`, `6`, `8`, `12` (0, 4, 8, 12, 16, 24, 32, 48px). Nothing between them and nothing larger.
- Half-steps `0.5` and `1.5` are for inside a control, badge or chip, between an icon and its label, and between the lines of one text block. `2.5` is for `ui/` primitives only.
- Arbitrary lengths are for `env()` and `calc()` safe-area paddings and the 3px track padding in `Tabs` and `SegmentedControl`, nothing else.

## Icons

Icons come from `lucide-react`. Standalone icons are 20px (`h-5 w-5`), icons inside controls or next to `text-sm` are 16px (`h-4 w-4`), icons inside badges are 12px (`h-3 w-3`). The landscape player is the exception: its icons are 32-40px so they read at a glance from a car mount.

Place an icon by its drawn shape, not its box. A 16px lucide icon is drawn about 1px inside its box, so the header search icon sits 10px in to look as far from the left edge as from the top and bottom.

## Shared components

Use these before writing a new one:

- `FavouriteButton`, `StationArtwork`, `LiveBars`, `SegmentedControl` in `src/components/radio/`
- `ScrollingText` in `src/components/scrolling-text.tsx`
- `SiteLogo` in `src/components/icons/site-logo.tsx`
- `Kbd` and the shadcn primitives in `src/components/ui/`

## Recipes

| Pattern             | Classes                                                                         |
| ------------------- | ------------------------------------------------------------------------------- |
| Page `h1`           | `text-3xl font-bold md:text-4xl`                                                |
| Page-section `h2`   | `text-2xl font-semibold`                                                        |
| Prose subheading    | `text-xl font-semibold`                                                         |
| Prose paragraph     | `text-muted-foreground text-base leading-relaxed`                               |
| Panel inside a page | `bg-card rounded-lg border p-4`                                                 |
| Chart card          | plain `Card`, with the title as `flex items-center gap-2 text-lg font-semibold` |

The home hero, the station name and the 404 heading are deliberate variants of the page `h1`.

## Survey pages

The redesign covers 2023 to 2025 so far. `src/components/survey-results/old/*` draws every other year and goes away once they move over, so only swap classes and tokens there. Do not change its layout or charts.

## Checks

`npm run lint` enforces these rules through `no-restricted-syntax` in `eslint.config.mjs`. Each message names the section above to read. `npm run build` runs the same lint first, so a violation stops the deploy.

Checked: colour literals, palette classes, opaque black and white, type sizes, radius, shadow, transitions and durations, z-index, and spacing steps.

Exempt:

- `src/components/illustrations/*` and the OG image routes, from every rule.
- `src/components/ui/chart.tsx`, from the colour rule: it matches the stroke colours Recharts writes inline.
- `src/components/ui/drawer.tsx`, from the spacing rule: the offsets are the library's own.
- `src/app/not-found.tsx`, from the display-size rule.

Not caught by lint:

- class names built at runtime, named colours in props (`fill="white"`), numeric `zIndex` in style objects, and anything inside `globals.css`
- arbitrary spacing, a bare `transition`, and opaque black or white on borders, rings and fills
- where a half-step is used, icon sizes, font weights and the recipes
- which properties animate, the easing curve, and whether an animation has a reason

Lint reads every quoted string in `src/app` and `src/components`, not only class names. An `alt` or `aria-label` that contains the bare word "rounded" or "shadow", or a `#` followed by three hex digits, fails. Reword the string. Text written directly in JSX is not read.

Adding a token: define it in `:root`, and in `.dark` when the dark value differs, map it in `@theme inline`, add its role here, and update `src/lib/og.tsx` if it is one of the mirrored tokens.
