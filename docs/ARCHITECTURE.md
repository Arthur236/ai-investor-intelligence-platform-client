# Architecture

_Last updated: 2026-08-05. This file is a snapshot of current reality, not a history — see `JOURNAL.md` for how things got this way. Update instructions are in `CLAUDE.md`._

## Purpose
AI Investor Intelligence Platform — client app. A company-research workspace: ingest a filing (10-K/10-Q/earnings PDF), compare KPIs across companies side by side, review AI-extracted growth drivers/risk factors per company, and ask an AI Analyst about what changed and why. Currently one dashboard view (`/`) with mock data — no live backend/ingestion wired up yet.

## Stack
- **React Router 8** in framework mode, SSR enabled (`react-router.config.ts`)
- **Vite 8** as dev server / bundler
- **antd 6** (Ant Design) for UI components, `@ant-design/icons` for icons
- **TypeScript**, **pnpm** as package manager
- Served via `@react-router/serve` (`package.json` → `start` script)

## Structure
- `app/root.tsx` — root layout; wraps the app in antd's `ConfigProvider`
- `app/routes.ts` — route table
- `app/routes/home.tsx` — index route, renders `Dashboard`
- `app/theme.ts` — antd `ThemeConfig`: dark "Signal" theme (`theme.darkAlgorithm` + token overrides), the approved dashboard concept
- `app/dashboard/` — the dashboard feature
  - `Dashboard.tsx` — composes the layout (sider + topbar + ticker + content + AI rail); bridges antd theme tokens to plain CSS via `--dash-*` custom properties (see `dashboard.css`)
  - `SideNav.tsx` — dark collapsible nav + report-ingestion dropzone (`Upload.Dragger`)
  - `DashboardTopBar.tsx` — search, notifications, avatar
  - `MarketTicker.tsx` — scrolling index ticker (CSS-animated, respects `prefers-reduced-motion`)
  - `KpiComparisonGrid.tsx` — per-metric cards comparing companies with proportional bars
  - `QualitativeDeepDive.tsx` — company-selectable growth-drivers/risk-factors panels
  - `AiAnalystRail.tsx` — persistent, collapsible chat panel (right-docked `Layout.Sider`)
  - `data.ts` — typed mock data (companies, metrics, qualitative content, ticker, chat thread)
  - `dashboard.css` — the styling antd tokens can't express (marquee keyframes, KPI bars, chat bubbles); reads `--dash-*` vars set by `Dashboard.tsx`
- `vite.config.ts` — has SSR-specific antd workarounds, see gotchas below
- `.agents/skills/react-router/` — local React Router reference skill

## Known gotchas

### antd + Vite 8 dev SSR module resolution
antd's ESM build (and its `rc-*` / `@rc-component/*` / `@ant-design/*` internals) uses extensionless relative imports (e.g. `from '../_util/is'`) — fine for bundler resolution, but Vite 8's dev SSR delegates resolution of *externalized* packages straight to Node's native ESM loader, which requires exact file extensions. Without a fix this crashes with `Cannot find module '.../antd/es/_util/is'` (and similarly for nested `rc-*`/`@rc-component/*`/`@ant-design/*` packages).

Fix, in `vite.config.ts`:
- `ssr.noExternal` matching antd's package family — routes it through Vite's own resolver instead of Node's.
- `ssr.optimizeDeps.include: ["antd"]` — esbuild-bundles it so CJS/ESM interop (e.g. `@ant-design/icons` → `@ant-design/icons-svg`, which is CJS-only) is normalized. `noExternal` alone transforms files individually and doesn't apply this interop.
- `ssr.optimizeDeps.exclude` for `react` / `react-dom` / their runtimes — without this, esbuild inlines a second copy of React into the antd bundle. Since react-dom's hook dispatcher lives on the *other* (externally-required) React instance, this produces "Invalid hook call: Cannot read properties of null (reading 'useContext')".

**Convention:** import antd components via the `antd` barrel (`import { X } from "antd"`), not deep subpaths (`antd/es/x`). A deep subpath becomes a *separate* esbuild optimize entry and reintroduces duplicate-React-instance bugs unless it's also added to `ssr.optimizeDeps.include`.

### `@ant-design/icons` resolves to a broken entry under SSR
`@ant-design/icons`'s `package.json` `exports["."]` has `{ "node": { "import": "./index.mjs" }, "import": "./es/index.js", ... }`. Because Vite's SSR resolution includes the `"node"` condition, `"node"` wins over the plain `"import"` key (first matching condition in file order), so any `import { XOutlined } from "@ant-design/icons"` resolves to `index.mjs` — which only re-exports `default`, not the named icons. esbuild's SSR pre-bundle then silently drops every named export, and every icon renders as `undefined` (`Element type is invalid`), not just one — that's the tell for this bug vs. a typo'd icon name.

Fix, in `vite.config.ts`:
- `resolve.alias`: `{ find: /^@ant-design\/icons$/, replacement: "@ant-design/icons/es" }` — the `/es` subpath export has no `"node"` branch, so it always resolves to the real ESM build.
- `ssr.optimizeDeps.include` must list `"@ant-design/icons/es"` (not the bare `"@ant-design/icons"`) — the alias doesn't retarget the optimizeDeps entry name itself, only normal import resolution within source files, so the two need to agree explicitly.
