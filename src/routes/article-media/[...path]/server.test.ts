import { describe, expect, it, vi } from 'vitest';
import { GET } from './+server';

const original = '2026/12/chart.png';
const sized = 'size/w640/format/webp/' + original;

function request(path: string, fetch: typeof globalThis.fetch) {
	return GET({ params: { path }, fetch } as Parameters<typeof GET>[0]);
}

describe('article media', () => {
	it('caches the WebP returned by Ghost under the requested size', async () => {
		const fetch = vi.fn(
			async () => new Response('resized', { headers: { 'content-type': 'image/webp' } })
		);
		const response = await request(sized, fetch);
		expect(fetch).toHaveBeenCalledWith(
			'https://ghost.2077.xyz/content/images/' + sized,
			expect.anything()
		);
		expect(response.headers.get('content-type')).toBe('image/webp');
		expect(response.headers.get('cdn-cache-control')).toContain('s-maxage=31536000');
		expect(await response.text()).toBe('resized');
	});

	it.each([
		async () => new Response(null, { status: 404 }),
		async () => new Response('HTML error page', { headers: { 'content-type': 'text/html' } }),
		async () => {
			throw new Error('timeout');
		}
	])('falls back to the original without caching a failed resize', async (fetch) => {
		const response = await request(sized, fetch);
		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('/article-media/' + original);
		expect(response.headers.get('cache-control')).toBe('no-store');
	});

	it('does not redirect a missing original', async () => {
		await expect(
			request(original, async () => new Response(null, { status: 404 }))
		).rejects.toMatchObject({ status: 404 });
	});

	it.each(['size/w999/format/webp/' + original, 'size/w640/format/webp/' + sized])(
		'rejects %s before contacting Ghost',
		async (path) => {
			const fetch = vi.fn();
			await expect(request(path, fetch)).rejects.toMatchObject({ status: 400 });
			expect(fetch).not.toHaveBeenCalled();
		}
	);
});
