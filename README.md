# ModifyPDF

Free, browser-based PDF tools — merge, split, compress, convert, rotate,
watermark, lock and unlock PDF files. No sign-up, no watermarks, no limits.

Built with **Next.js 15 (App Router)**, **Tailwind CSS v4** and self-hosted
fonts. Most tools run fully client-side (`pdf-lib`, `pdfjs-dist`), so files
never have to leave the device.

---

## Design system — Modern Neo-Brutalist

The UI uses a playful editorial/brutalist language: warm cream paper, chunky
ink-black borders, hard offset shadows, bright yellow + coral accents and
oversized display type.

### Colour tokens

Defined once in `src/app/globals.css` under `@theme`, so they are available as
Tailwind utilities (`bg-nb-cream`, `text-nb-ink`, `border-nb-lemon`, …).

| Token | Value | Use |
| --- | --- | --- |
| `nb-cream` | `#fdf6e3` | page background |
| `nb-cream-deep` | `#f4e7cc` | alternating sections, hover fills |
| `nb-paper` | `#fffdf7` | cards & panels |
| `nb-ink` | `#0b0b0b` | borders, text, dark bands |
| `nb-lemon` | `#ffd43b` | primary accent (CTAs, highlights) |
| `nb-coral` / `nb-coral-deep` | `#ff5b4a` / `#d93a2b` | secondary accent, alerts |
| `nb-sky` `nb-lime` `nb-lilac` `nb-mint` `nb-tangerine` `nb-berry` | — | playful per-tool icon tiles |

Hard shadows come from `--shadow-nb-xs … --shadow-nb-xl` → `shadow-nb-xs`,
`shadow-nb-sm`, `shadow-nb`, `shadow-nb-lg`.

### Typography

Self-hosted (no external font requests, no layout shift) in `src/app/fonts/`
and wired up with `next/font/local` in `src/app/layout.js`:

- **Archivo Black** (`font-display`) — headlines, tool names, numerals
- **Space Grotesk** (`font-sans`) — body + UI
- **JetBrains Mono** (`font-mono`) — kickers, labels, badges, meta rows
- **Instrument Serif italic** (`.nb-serif`) — editorial accent words

All four are SIL Open Font License — see `src/app/fonts/LICENSE.md`.

### Component classes

Reusable primitives live in the `@layer components` block of
`src/app/globals.css`:

| Class | What it does |
| --- | --- |
| `.nb-card` / `.nb-card-sm` / `.nb-panel` | 3px black border + hard offset shadow surfaces |
| `.nb-btn` + `.nb-btn-yellow` `.nb-btn-coral` `.nb-btn-ink` `.nb-btn-cream` `.nb-btn-sm` `.nb-btn-lg` | pill-free buttons that lift on hover and press down on click |
| `.nb-chip` (+ `-cream` `-coral` `-ink` `-sky` `-lime`) | mono uppercase badges |
| `.nb-sticker` / `.nb-sticker-r` | a chip with a cheeky tilt |
| `.nb-kicker` | section eyebrow with a yellow square marker |
| `.nb-mark` | yellow highlighter swipe behind inline text |
| `.nb-serif` | italic serif accent word |
| `.nb-lift` | hover translate + deeper shadow for interactive cards |
| `.nb-input` | chunky form field |
| `.nb-marquee` / `.nb-marquee-track` / `.nb-marquee-item` | infinite ticker bands |
| `.nb-dots` `.nb-grid-lines` `.nb-stripes` `.nb-noise` | texture utilities |
| `.nb-prose` | blog/MDX typography with brutalist quotes, code and tables |

House rules: 3px black borders, zero border radius, hard (never blurred)
shadows, uppercase mono for labels, press-down instead of scale for taps.

---

## Getting started

```bash
npm install          # requires build tools only if you rebuild native deps
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint         # eslint
```

> `muhammara` is a native addon used for server-side PDF work. If your platform
> has no toolchain available, `npm install --ignore-scripts` installs everything
> the app renders with.

## Project structure

```
src/
  app/                 route segments (one folder per tool) + metadata/JSON-LD
    fonts/             self-hosted woff2 files + license
    globals.css        design tokens, component primitives, prose styles
  components/          UI: shell, header, sidebar, footer, tool clients
    seo/               long-form SEO content blocks per tool
  lib/                 pdf-lib / pdfjs / docx processing helpers
content/blogs/         MDX articles rendered by /blog/[slug]
```

## Accessibility & performance notes

- Chunky, always-visible keyboard focus ring (`3px` ink, `2px` offset).
- Every animation (marquee, reveal, float) is disabled under
  `prefers-reduced-motion`.
- Scroll-reveal effects are progressive enhancement: content is visible without
  JavaScript.
- Fonts are self-hosted and preloaded; no third-party font request on load.
