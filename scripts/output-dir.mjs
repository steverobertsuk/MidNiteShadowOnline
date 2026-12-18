/**
 * Where @astrojs/cloudflare writes the built site's static files.
 *
 * The adapter uses the Cloudflare Vite plugin's build output layout, which
 * can't be configured. wrangler.toml's pages_build_output_dir must match.
 */
export const defaultOutputDir = '.cloudflare/output/v1/workers/default/assets';
