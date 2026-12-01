import { defineConfig } from "astro/config";
import site from "./src/content/site.json" with { type: "json" };

export default defineConfig({
  site: site.siteUrl,
  output: "static",
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
