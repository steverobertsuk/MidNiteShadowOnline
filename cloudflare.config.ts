import { defineConfig } from 'cf/config';

// Read by @astrojs/cloudflare for the build and local dev. Cloudflare Pages
// still reads wrangler.toml for pages_build_output_dir, which this config
// cannot hold.
export default defineConfig({
  worker: {
    name: 'midniteshadow-online',
    compatibilityDate: '2026-05-23',
  },
});
