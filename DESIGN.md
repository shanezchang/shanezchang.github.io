# Personal Website Design System (`DESIGN.md`)

Visual identity, semantic tokens, and engineering contract for Shane Chang's personal website (`shanezchang.github.io`, `/` English and `/cn/` Chinese, plus legacy-compatible bilingual résumé routes under `/resume/`).

## Visual World — Warm Archive Sheet × Precision Developer Instrument

Extends the Swiss precision sheet language established across Shane's own open-source tools (`Osko`, `Plotip`, `Sideword`, `Paper Lab`) into an editorial personal site: **a calibrated archival notebook printed on warm uncoated stock, ruled with `1px` architectural hairlines, set in self-hosted Maple Mono, and anchored by deep blueprint pine-teal ink**.

It intentionally parts ways with generic black-and-white `#0070f3` developer templates and both generations of AI clichés:
- Light ground reads like matte archival paper (`#f4f2ec`), never stark `#ffffff` glare.
- Dark ground reads like calibrated dark slate-carbon (`#111312`), never pure `#000000`, using stepped surface lightness and a `1px` top inner specular hairline instead of heavy drop shadows.
- One signature focal anchor per viewport (Chanel rule): in the hero fold, an interactive **4-build Preview** pairing real product screenshots (`Osko` with automatic Light/Dark plate switching, `Unshill`, `Lessie AI`, `hiCreator`) with brand-icon tabs and click-to-live scaled desktop `<iframe>` previews for web products; below it, a hairline-ruled **Affiliation Strip** (`Superlinear`, `EMNLP 2026`, `Tencent`, `GitHub`).
- Zero repetition across bands: the homepage stays strictly to 4 compact sections (`Hero + Preview`, `Projects` split cleanly into `At Superlinear` 2-col + `Open source` 3-col + collapsed `<details>` archive, `Research` 2-paper ledger, `Experience` compact résumé ledger with education and 1-page / full résumé links).

### What This System Refuses
- Indigo-purple neon gradients, glowing radial blobs, and decorative glassmorphism over reading text.
- Equal-width 3-column rounded icon+heading+text feature card grids.
- Blindly slapping tracked-out `ALL-CAPS` eyebrows above every heading or arbitrary `01 / 02 / 03` section numbers on non-sequential content.
- Highlighting or italicizing random decorative words inside headlines, or appending `→` to every link and button.
- Claude-terracotta defaults (`#D97757`) or Vercel bright blue (`#0070f3`).
- `transition: all`, `ease-in` UI entrances, and hiding SSR above-the-fold content behind JS-gated `opacity: 0`.
- External Google Fonts requests, third-party analytics scripts, mock screenshots, or fabricated numbers.

## Palette & Color Roles (WCAG 2.2 AA Calibrated)

| Token | Light (`#f4f2ec` base) | Dark (`#111312` base) | Role |
|---|---|---|---|
| `--bg` | `#f4f2ec` | `#111312` | Primary page canvas (warm uncoated stock / slate-carbon) |
| `--surface` | `#ebe7dd` | `#181b19` | Recessed frame ground, plate beds, subtle fills |
| `--surface-elev` | `#fbfaf7` | `#202421` | Elevated cards, active tab housing, ledger panel |
| `--ink` | `#141615` | `#f1efe9` | Primary display type, headings, active controls (`> 14:1`) |
| `--ink-soft` | `#404441` | `#b8b5ab` | Body prose, summaries, table cells (`> 8:1`) |
| `--ink-mute` | `#5a5f5b` | `#8f8c82` | Dates, metadata, readouts, footer captions (`> 5.2:1`) |
| `--rule` | `#d4cfc3` | `#282d29` | Primary `1px` architectural hairlines |
| `--rule-strong` | `#b4aea0` | `#3d443e` | Control outlines, hover rules, active borders |
| `--accent` | `#0c6252` | `#52c4aa` | Blueprint pine-teal primary accent (`> 6.5:1` on `--bg`) |
| `--accent-hover` | `#084b3e` | `#74d4be` | Hover state for primary accent links & CTA |
| `--accent-ink` | `#fbfaf7` | `#0d1512` | High-contrast label ink seated on `--accent` fill |
| `--accent-tint` | `rgba(12, 98, 82, 0.08)` | `rgba(82, 196, 170, 0.12)` | Soft active tint, selection highlight, active chip fill |
| `--signal` | `#964710` | `#e3a264` | Reserved strictly for live-status dots & archival badges |
| `--plate-edge` | `rgba(20, 22, 21, 0.10)` | `rgba(241, 239, 233, 0.10)` | `1px` inner outline around screenshots (`outline-offset: -1px`) |
| `--code-bg` | `#181b19` | `#0c0e0d` | Fenced code blocks & terminal snippets |
| `--code-ink` | `#ebe8df` | `#ebe8df` | Code block text |

Both themes set `color-scheme: light` / `dark` on `<html>` and synchronize `<meta name="theme-color">`.

## Typography & Self-Hosting

- **Screen family (`--font-screen`)**: Self-hosted **`Maple Mono`** variable WOFF2 (`/fonts/maple-latin.woff2`, preloaded) paired with audited **`Maple Mono CN`** subsets (`/fonts/maple-cn-*.woff2`) and calibrated CJK fallbacks (`PingFang SC`, `Hiragino Sans GB`, `Noto Sans CJK SC`, `Microsoft YaHei`). Zero network font calls.
- **Print family (`@media print`)**: Existing `/resume/*` routes preserve self-hosted `Geist` + `Geist Mono` and exact 1-page / 4-page A4 PDF layout metrics untouched.
- **Scale & measure**:
  - Hero display (`h1`): `clamp(2.4rem, 5.2vw, 4.4rem)`, line-height `1.04`, tracking `-0.04em` (`-0.02em` on `zh`), `text-wrap: balance`.
  - Page title (`h1` on inner pages): `clamp(1.9rem, 3.6vw, 3rem)`, line-height `1.12`, tracking `-0.03em`.
  - Section heading (`h2`): `clamp(1.25rem, 2vw, 1.6rem)`, line-height `1.2`, tracking `-0.02em`.
  - Long-form prose (`.prose`): `max-width: 66ch`, `font-size: 0.96rem`, `line-height: 1.88`, `text-wrap: pretty`.
  - All numbers, metrics, dates, counts, and table columns enforce `font-variant-numeric: tabular-nums`.
  - Never mutate `font-weight` on `:hover` or active tabs (prevents horizontal jitter).

## Layout Topology & Radii

- **Container**: Centered `max-width: 1120px` architectural sheet (`padding-inline: clamp(18px, 4vw, 40px)`), bounded top/bottom by `1px` `--rule` hairlines and subtle section dividers.
- **Sticky Masthead (`58px`)**: Opaque surface (`var(--bg)` with bottom `1px` `--rule`, optional subtle `color-mix` translucency strictly limited to the masthead), left brand wordmark (`shane-chang`), right flat navigation (`Projects`, `Now`, `About`, `Resume`, language toggle `中文`/`EN`, theme toggle). On narrow viewports (`<= 760px`), links collapse cleanly into a crisp `<details>` / toggle drawer without clipping or horizontal overflow at `320px`.
- **Asymmetric Hero (`56% / 44%`)**: Left column holds location/domain line, display name, concise two-line bio, two primary actions (`Projects`, `Resume`), and compact social/contact icon buttons (`GitHub`, `X`, `LinkedIn`, `Email`). Right column holds the interactive **4-build Preview** panel.
- **Affiliation Strip**: 4 hairline-divided brand cells anchoring the fold (`Superlinear · Lessie`, `EMNLP 2026`, `Tencent`, `GitHub`).
- **Editorial Restraint**: Keep copy direct, human, and free of AI-manifesto clichés or encyclopedic self-explanations; keep granular statistical metrics (such as `κ = 0.84` or raw row counts) inside project detail pages and essays.
- **Concentric Radii**: Outer panels use `10px`, padding `8px` → inner elements/screenshots use `max(0, 10 - 8) = 2px` or `6px` for standalone controls. Screenshots carry `outline: 1px solid var(--plate-edge); outline-offset: -1px`.

## Motion Discipline

- **Explicit transitions only** (zero `transition: all`): `color`, `background-color`, `border-color`, `transform`, `opacity`, `filter`.
- **Duration & easing**: `160ms–220ms cubic-bezier(0.23, 1, 0.32, 1)` for entrances and pointer responses; asymmetric exit ~30% faster (`145ms`); `:active { transform: scale(0.98); }` on buttons.
- **Native CSS motion primitives (zero runtime dependencies)**:
  - `animation-timeline: scroll(root)` 2px masthead scroll progress bar;
  - Sliding pill indicator (`translate3d`) behind showcase tabs and project category filters with locked font-weight;
  - `190ms` subtle blur bridge (`scale(0.988) + blur(3px)`) on preview panel switches and footer email copy confirmation;
  - `interpolate-size: allow-keywords` smooth `<details>` disclosure expansion;
  - MPA `@view-transition { navigation: auto }` cross-route transitions with anchored masthead;
  - Native `<dialog>` screenshot lightbox with `@starting-style` + `allow-discrete` asymmetric enter/exit.
- **SSR safety**: Every element renders at `opacity: 1` on initial HTML paint.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` hides scroll progress, disables view transitions, and collapses all transitions and animations to `0.01ms` / `none`.

## Bilingual & Route Contract

- Legacy redirects `/en/` → `/resume/en/`, `/zh/` → `/resume/zh/`, `/resume/` → `/resume/en/` remain intact and `noindex`.
- English formal routes live at `/`, `/projects/`, `/projects/[slug]/`, `/now/`, `/about/`, `/resume/en/`.
- Chinese formal routes live at `/cn/`, `/cn/projects/`, `/cn/projects/[slug]/`, `/cn/now/`, `/cn/about/`, `/resume/zh/`.
- Machine-readable outputs: `/sitemap.xml`, `/robots.txt`, `/llms.txt`.
