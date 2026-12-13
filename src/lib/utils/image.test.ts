import { describe, expect, it } from 'vitest';
import { articleImageUrl, responsiveImageSrcset } from './image';

describe('article image helpers', () => {
	it('routes Ghost images through the cached same-origin proxy', () => {
		expect(articleImageUrl('https://ghost.2077.xyz/content/images/2026/12/benchmark.png')).toBe(
			'/article-media/2026/12/benchmark.png'
		);
	});

	it('builds deterministic Vercel image candidates', () => {
		const srcset = responsiveImageSrcset(
			'https://ghost.2077.xyz/content/images/2026/12/benchmark.png',
			[640, 320, 640],
			82,
			true
		);

		expect(srcset).toBe(
			'/_vercel/image?url=%2Farticle-media%2F2026%2F12%2Fbenchmark.png&w=320&q=82 320w, ' +
				'/_vercel/image?url=%2Farticle-media%2F2026%2F12%2Fbenchmark.png&w=640&q=82 640w'
		);
	});

	it('leaves unconfigured third-party images to the browser', () => {
		expect(responsiveImageSrcset('https://example.com/image.png', [320], 82, true)).toBeUndefined();
	});
});
