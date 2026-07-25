import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://Free-Palestine-4EVER.github.io",
  base: "/quick-mobile-site/",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
  image: {
    // photos live at the project root, outside src/ — allow the pipeline to read them
    service: { entrypoint: "astro/assets/services/sharp" },
  },
  devToolbar: { enabled: false },
});
