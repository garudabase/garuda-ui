# Garuda UI (`@garudabase/ui`)

Enterprise, accessible, framework-agnostic **Design Tokens** and **Vue 3 + Reka UI** primitive kit for the **GarudaBase** ecosystem (`garudabase/garuda-ui`).

---

## What's Included

- **Framework-Agnostic Tokens**:
  - `src/styles/tokens.css` (`@garudabase/ui/tokens.css`) — Light & Dark CSS variables + Tailwind CSS v4 `@theme` mapping.
  - `src/tokens.json` (`@garudabase/ui/tokens.json`) — JSON token palette for React/Next, Nuxt, Svelte, Angular, or Figma.
- **Accessible Vue 3 Primitives** (`src/vue/`):
  - `Button` (`GbButton`), `Input` (`GbInput`), `Card` (`GbCard`), `Badge` (`GbBadge`), `Alert` (`GbAlert`), `Dialog` (`GbDialog`, powered by `reka-ui`), and `Skeleton` (`GbSkeleton`).
- **Interactive Showcase**: Run `npm run dev` to preview all tokens and components in Light & Dark modes.

---

## Development & Verification

```bash
npm install
npm run check   # vue-tsc --noEmit
npm test        # Vitest + happy-dom component tests
npm run build   # Generates dist/garuda-ui.js + .d.ts declarations
npm run dev     # Launches interactive component showcase
```
