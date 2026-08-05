# Architecture

_Last updated: 2026-08-05. This file is a snapshot of current reality, not a history — see `JOURNAL.md` for how things got this way. Update instructions are in `CLAUDE.md`._

## Purpose
AI Investor Intelligence Platform — client app. A company-research workspace: ingest a filing (10-K/10-Q/earnings PDF), compare KPIs across companies side by side, review AI-extracted growth drivers/risk factors per company, and ask an AI Analyst about what changed and why. One dashboard view (`/`); the KPI grid, qualitative deep-dive, and AI Analyst chat are all backed by the live `ai-investor-intelligence-platform-server` app (`/api/metrics`, `/api/chat` — see "Data flow" below). The market ticker is still mock data — no live market-data feed wired up.

## Stack
- **React Router 8** in framework mode, SSR enabled (`react-router.config.ts`)
- **Vite 8** as dev server / bundler
- **antd 6** (Ant Design) for UI components, `@ant-design/icons` for icons
- **lottie-react** (wraps `lottie-web`) for the animated theme-toggle icons
- **react-markdown** + **remark-gfm** to render AI Analyst chat replies (tables, lists, bold/code, etc.)
- **TypeScript**, **pnpm** as package manager
- Served via `@react-router/serve` (`package.json` → `start` script)

## Structure
- `app/root.tsx` — root layout; wraps the app in `ThemeModeProvider` then antd's `ConfigProvider` (picks `themes[mode]` from `theme.ts`)
- `app/theme.ts` — antd `ThemeConfig`s: dark "Signal" (`darkTheme`, the approved dashboard concept) and light "Horizon" (`lightTheme`), exported together as `themes: Record<ThemeMode, ThemeConfig>`
- `app/theme-mode.tsx` — `ThemeModeProvider`/`useThemeMode`: holds the current `"dark" | "light"` mode, persists it to `localStorage`, and mirrors it onto `<html data-theme>` for the plain-CSS parts of the page (see gotcha below on the SSR default)
- `app/routes.ts` — route table: `home.tsx` (index) and `chat.ts` (resource route at `api/chat`, action-only, no UI)
- `app/routes/home.tsx` — index route; its `loader` calls `fetchDashboardData()` (server-only) and hands the result to `Dashboard` via `loaderData`
- `app/routes/chat.ts` — resource route (no default export/component); its `action` reads `{ message, company?, year? }` from the request body, calls `sendChatMessage()`, and returns the `{ answer }` JSON (or a 400/502 JSON error). This is what the browser actually calls (`fetch("/api/chat")`), *not* the server app directly — see "Data flow".
- `app/lib/api-url.server.ts` — the one-line shared `API_URL` constant (`process.env.API_URL || ""`) both `metrics.server.ts` and `chat.server.ts` import, so the upstream base URL is defined in exactly one place
- `app/lib/metrics-types.ts` — shared domain types for the dashboard's live data (`Company`, `MetricRow`, `QualitativeInsights`, `DashboardData`); plain `.ts` so components can import the types too
- `app/lib/metrics.server.ts` — fetches `${API_URL}/api/metrics` and reshapes the raw rows into `DashboardData`: parses `"$716,924"`-style strings to numbers (`parseMoney`, tolerant of stray unit suffixes), splits the `growth_drivers`/`risk_factors` bullet strings into arrays, and assigns each company a color from a fixed palette by ingestion order. `.server.ts` suffix keeps it out of the client bundle (React Router convention).
- `app/lib/chat.server.ts` — `sendChatMessage()` POSTs `{ message, company, year }` to `${API_URL}/api/chat` and returns `{ answer }`; throws on a non-OK response (caught by the `chat.ts` route action and turned into a 502).
- `app/components/` — the dashboard feature, one subfolder per component
  - `Dashboard/Dashboard.tsx` — composes the layout (sider + ticker + content + AI rail); takes the loader's `DashboardData` as a `data` prop and threads it into `KpiComparisonGrid`/`QualitativeDeepDive`; bridges antd theme tokens to plain CSS via `--dash-*` custom properties (see `dashboard.css`)
  - `SideNav/SideNav.tsx` — collapsible nav (brand, ingest dropzone, single "Overview" item, theme toggle pinned to the bottom); `theme={mode}` on its `Sider`/`Menu` so it follows the active theme
  - `ThemeToggle/ThemeToggle.tsx` — the pinned sun/moon switch; renders two `lottie-react` `<Lottie>` icons (`app/assets/lottie/sun.json`, `moon.json`, both hand-authored) absolutely stacked and cross-faded via CSS opacity/transform based on `useThemeMode()`
  - `app/assets/lottie/sun.json`, `moon.json` — small hand-built Lottie animations (detached, slowly rotating rays that pulse in size + breathing core; a crescent drawn as a single custom bezier path + twinkling stars). No external asset fetch — see JOURNAL for why, and for a lottie-web keyframe gotcha hit while authoring these (missing `i`/`o` easing on a keyframe throws and silently blanks the whole animation, not just that property).
  - `MarketTicker/MarketTicker.tsx` — scrolling index ticker (CSS-animated, respects `prefers-reduced-motion`); still mock data (`app/mocks/data.ts`) — no live market-data feed
  - `KpiComparisonGrid/KpiComparisonGrid.tsx` — per-metric cards comparing companies with proportional bars; takes `companies`/`metrics` props (live data), filters out companies with a `null` value for that metric rather than showing a zero bar
  - `QualitativeDeepDive/QualitativeDeepDive.tsx` — company-selectable growth-drivers/risk-factors panels; takes `companies`/`qualitative` props (live data), company keys are the plain company name strings from the API (no fixed ticker union anymore)
  - `AiAnalystRail/AiAnalystRail.tsx` — persistent, collapsible chat panel (right-docked `Layout.Sider`, always `theme="light"` by design — an intentional accent panel, independent of the app-wide mode); seeds the thread from the mock `chatThread` but new messages go through the live `/api/chat` proxy — see "Data flow". Tracks a `pending` boolean: shows a "Thinking…" bubble and disables the composer while a request is in flight; on any failure (non-OK response, network error) it appends a fixed "Sorry, I couldn't reach the analyst service" assistant message rather than throwing. Each bubble renders `message.text` through `<ReactMarkdown remarkPlugins={[remarkGfm]}>` (tables/strikethrough/task lists), styled in `dashboard.css`. The rail's width is user-resizable: an absolutely-positioned drag handle (`.ai-rail__resize-handle`) on the panel's left edge tracks `window.innerWidth - e.clientX` on `mousemove` (valid because the rail is flush against the right edge of the viewport) and clamps to `MIN_WIDTH`/`MAX_WIDTH` (280–560px); a `resizing` boolean disables antd's Sider width transition mid-drag (`.is-resizing` class) so the panel tracks the cursor immediately instead of chasing it. Width isn't persisted — resets to `DEFAULT_WIDTH` (320) on reload.
  - `Dashboard/dashboard.css` — the styling antd tokens can't express (marquee keyframes, KPI bars, chat bubbles, theme-toggle track/thumb); reads `--dash-*` vars set by `Dashboard.tsx`
- `app/mocks/data.ts` — remaining mock data not yet backed by a live endpoint: `tickerItems`, plus the initial `chatThread` seed
- `vite.config.ts` — has SSR-specific antd and lottie-react workarounds, see gotchas below
- `.agents/skills/react-router/` — local React Router reference skill

## Data flow
`app/routes/home.tsx`'s `loader` runs server-side only (standard React Router behavior) and calls `fetchDashboardData()` in `app/lib/metrics.server.ts`, which does a plain `fetch` to the server app's `/api/metrics` (base URL is the shared `API_URL` constant in `app/lib/api-url.server.ts`). Because this only ever runs in Node (initial SSR render and server-side loader re-execution on client navigation), there's no CORS concern and no client-side fetch code for metrics — the browser never talks to the server app's port directly for the dashboard data. The server app must be running for the dashboard to load; there's no fallback/mock path if it's down, so a stopped server surfaces as a route-level error boundary.

Chat is different: it's a live user-triggered interaction, not something a route loader can serve, so `AiAnalystRail` does call `fetch("/api/chat")` from the browser — but that's *our own* app's resource route (`app/routes/chat.ts`), not the upstream server app. The route's `action` does the actual server-to-server `fetch` to `${API_URL}/api/chat` (via `sendChatMessage()` in `chat.server.ts`) and relays the result. This keeps `API_URL` server-only and consistent with the metrics path, even though the upstream API does have permissive CORS enabled (confirmed via an `OPTIONS` preflight) and a direct browser-to-8000 call would technically work.

Confirmed working end-to-end: the upstream `POST /api/chat` had briefly been returning a bare `500` for every request during initial wiring (a server-side issue, since fixed) — real answers now come back correctly, including markdown tables/lists that render through `AiAnalystRail`'s `react-markdown` pipeline.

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

### `lottie-react` default import resolves to the whole module object (both SSR and client)
`lottie-react` has no `"exports"` map and isn't `"type": "module"` — just `main`/`module`/`browser` fields, all CJS-ish. Two different failures result, both "Element type is invalid... but got: object" (same symptom class as the icons bug above, different cause):
- **SSR**: Node's native loader (via `ssr.noExternal` *not* including it) binds a default import to the raw CJS `module.exports` object (`{ default, useLottie, useLottieInteractivity, LottiePlayer, __esModule }`), not `module.exports.default` — Node doesn't do Babel-style `__esModule` interop on its own.
- **Client dev**: without an alias, Vite's dep optimizer resolves the bare specifier to the `"browser"` field (a UMD build). The UMD wrapper's return value is the same whole-module object, and it ends up as the import's default binding verbatim.

Fix, in `vite.config.ts`:
- `resolve.alias`: `{ find: /^lottie-react$/, replacement: "lottie-react/build/index.es.js" }` — forces both client and SSR resolution to the package's real ESM build (the `"module"` field target), which does `export { Lottie as default, ... }` correctly.
- `ssr.noExternal` and `ssr.optimizeDeps.include` both need the package too (same reasoning as antd above) — use the aliased path (`"lottie-react/build/index.es.js"`) in `optimizeDeps.include`, not the bare name, for the same reason the icons fix uses `/es` explicitly.
