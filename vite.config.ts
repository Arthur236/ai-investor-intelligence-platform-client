import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter()],
  resolve: {
    tsconfigPaths: true,
    alias: [
      // @ant-design/icons' package.json routes bare imports through a
      // `node`-conditional `index.mjs` that only re-exports `default`,
      // silently dropping every named icon export when esbuild pre-bundles
      // it for SSR. The `/es` subpath has no such branch and resolves to
      // the real ESM build (`export * from "./icons"`).
      { find: /^@ant-design\/icons$/, replacement: "@ant-design/icons/es" },
      // lottie-react has no "exports" map, so Vite's client dep optimizer
      // falls back to its "browser" field (a UMD build). The UMD wrapper's
      // module.exports (an object with `default`/named exports) ends up as
      // the import's default binding verbatim, so `import Lottie from
      // "lottie-react"` resolves to that object instead of the component —
      // same failure shape as the @ant-design/icons case above. Aliasing to
      // the "module" field's real ESM build sidesteps the UMD fallback.
      { find: /^lottie-react$/, replacement: "lottie-react/build/index.es.js" },
    ],
  },
  ssr: {
    // lottie-react has no "exports" map and isn't type:module, so Node's
    // native SSR loader binds a default import to the whole CJS `exports`
    // object (not `exports.default`) — same failure shape as the
    // @ant-design/icons case above. Routing it through Vite's own resolver
    // picks up its real ESM build instead, which exports `Lottie` correctly.
    noExternal: [/^antd$/, /^@ant-design\//, /^@rc-component\//, /^rc-/, /^lottie-react$/],
    optimizeDeps: {
      include: ["antd", "@ant-design/icons/es", "lottie-react/build/index.es.js"],
      exclude: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
    },
  },
});
