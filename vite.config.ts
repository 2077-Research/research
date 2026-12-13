import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		cssMinify: true,
		minify: 'esbuild',
		// The optional, lazy-loaded PDF renderer is intentionally a large standalone chunk.
		chunkSizeWarningLimit: 750
	},
	plugins: [
		enhancedImages(),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter({
				maxDuration: 300,
				images: {
					sizes: [320, 480, 640, 960, 1280],
					formats: ['image/avif', 'image/webp'],
					minimumCacheTTL: 86400,
					domains: []
				}
			}),
			csp: {
				mode: 'auto',
				directives: {
					'object-src': ['none'],
					'form-action': ['self'],
					'script-src': [
						'self',
						'https://www.googletagmanager.com',
						'https://vercel.live',
						'https://va.vercel-scripts.com'
					],
					'img-src': ['self', 'data:', 'https:'],
					'style-src': ['self', 'unsafe-inline', 'https://fonts.googleapis.com'],
					'font-src': ['self', 'https://fonts.gstatic.com'],
					'connect-src': ['self', 'https:'],
					'default-src': ['self'],
					'media-src': ['self'],
					'frame-ancestors': ['self'],
					'base-uri': ['self'],
					'frame-src': ['self']
				}
			}
		})
	]
});
