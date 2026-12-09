import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  dts: true,
  entry: ["src/index.ts", "src/types.ts", "src/presets/*.ts"],
  format: ["esm"],
  target: "esnext",
  outDir: "dist",
});
