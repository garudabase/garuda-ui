# Garuda UI (`@garudabase/ui`)

Enterprise, accessible, **Merah-Gold-Putih** Design System and **15 Vue 3 + Reka UI** primitives for the **GarudaBase** ecosystem (`garudabase/garuda-ui`), complete with an SEO-optimized **Astro SSG** documentation, sample blocks, and live showcase site.

---

## What's Included

- **Framework-Agnostic Tokens (WCAG AA)**:
  - `src/styles/tokens.css` (`@garudabase/ui/tokens.css`) — Light & Dark CSS variables (Crimson `#DC2626`, Garuda Gold `#D97706`/`#F59E0B`, Obsidian `#09090B`, White `#FAFAFA`) + Tailwind v4 `@theme` mapping + `prefers-reduced-motion`-safe smooth scroll & pop/fade animations.
  - `src/tokens.json` (`@garudabase/ui/tokens.json`) — JSON token palette for React/Next, Nuxt, Svelte, Angular, or Figma.
  - Brand Assets: `src/assets/logo.svg`, `src/assets/favicon.svg`, `src/assets/favicon.ico` (`16×16`, `32×32`, `48×48`).
- **15 Accessible Vue 3 Primitives** (`src/vue/`):
  - **Primitives & Brand**: `Button` (`GbButton`, includes `gold` variant), `Card`, `Tabs`, `Logo`
  - **Forms**: `Input`, `OtpInput` (6-digit TOTP/MFA), `Select`, `Switch`
  - **Data Display**: `Avatar`, `Badge` (includes `gold` variant), `Table`
  - **Feedback & Overlay**: `Alert`, `Toast`, `Skeleton`, `Dialog`
- **Astro SSG Documentation Website (`docs/`)**:
  - `/` — Landing page with interactive `HeroConsolePreview`
  - `/components/[slug]` — 15 static SEO component pages with `Preview | Code` tabs and Props tables
  - `/blocks` — 4 interactive enterprise sample blocks (2-Step MFA Login, RBAC User Management, Active Sessions + Toast, Profile & Storage Settings)
  - `/showcase` — Interactive GarudaBase Enterprise Console showcase
  - `/tokens` — Light & Dark color swatches with click-to-copy hex
  - `/sitemap.xml` & `/robots.txt` — Built automatically for SEO

---

## Development & Verification

```bash
# 1. Library (@garudabase/ui)
npm install
npm run check       # vue-tsc --noEmit
npm test            # Vitest + happy-dom component tests
npm run build       # Generates dist/garuda-ui.js + .d.ts declarations

# 2. Astro SSG Documentation Site (docs/)
npm --prefix docs install
npm run docs:check  # astro check (0 errors)
npm run docs:build  # Builds 19 static HTML pages + sitemap.xml
npm run docs:dev    # Runs local docs server on http://127.0.0.1:4322
```
