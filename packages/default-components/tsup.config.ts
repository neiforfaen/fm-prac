import { defineConfig } from "tsup"

export default defineConfig((options) => ({
  dts: true,
  entryPoints: ["src/footer.tsx"],
  external: ["react"],
  format: ["cjs", "esm"],
  ...options,
}))
