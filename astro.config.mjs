import { defineConfig } from "astro/config";

// Static output: the built `dist/` folder can go on any static host.
export default defineConfig({
  // Set this to the live address once the site is hosted (e.g. "https://qatc.example.org").
  // Link previews on WhatsApp and LinkedIn need it to find the preview card.
  site: "https://qatc-iitd.github.io",
  server: { port: 4321 },
});
