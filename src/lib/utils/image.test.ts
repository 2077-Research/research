import { describe, expect, it } from 'vitest';
import { articleImageUrl, responsiveImageSrcset } from './image';

describe('article image helpers', () => {
	it('routes Ghost images through the cached same-origin proxy', () => {
		expect(articleImageUrl('https://ghost.2077.xyz/content/images/2026/12/benchmark.png')).toBe(
			'/article-media/2026/12/benchmark.png'
		);
	});

	it('uses the original as the fallback for an already sized Ghost URL', () => {
		expect(
			articleImageUrl('__GHOST_URL__/content/images/size/w600/format/webp/2025/02/figure.jpg')
		).toBe('/article-media/2025/02/figure.jpg');
	});

	it('builds deterministic Ghost WebP candidates for supported widths', () => {
		const srcset = responsiveImageSrcset(
			'https://ghost.2077.xyz/content/images/2026/12/benchmark.png',
			[640, 320, 640, 999]
		);

		expect(srcset).toBe(
			'/article-media/size/w320/format/webp/2026/12/benchmark.png 320w, ' +
				'/article-media/size/w640/format/webp/2026/12/benchmark.png 640w'
		);
	});

	it.each([
		'https://example.com/image.png',
		'/logo.png',
		'/article-media/animated.gif',
		'/article-media/diagram.svg',
		'/article-media/size/w600/diagram.png'
	])('leaves %s alone', (src) => {
		expect(responsiveImageSrcset(src)).toBeUndefined();
	});
});
