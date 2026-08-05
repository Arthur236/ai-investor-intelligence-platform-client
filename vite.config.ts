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
    ],
  },
  ssr: {
    noExternal: [/^antd$/, /^@ant-design\//, /^@rc-component\//, /^rc-/],
    optimizeDeps: {
      include: ["antd", "@ant-design/icons/es"],
      exclude: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
    },
  },
});
