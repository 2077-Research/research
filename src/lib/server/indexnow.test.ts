import { describe, expect, it, vi } from 'vitest';
import { buildIndexNowPayload, INDEXNOW_ENDPOINT, INDEXNOW_KEY, submitIndexNow } from './indexnow';

describe('IndexNow', () => {
	it('deduplicates same-origin URLs and ignores foreign origins', () => {
		expect(
			buildIndexNowPayload('https://research.2077.xyz', [
				'/article',
				'https://research.2077.xyz/article',
				'https://example.com/article'
			])
		).toEqual({
			host: 'research.2077.xyz',
			key: INDEXNOW_KEY,
			keyLocation: `https://research.2077.xyz/${INDEXNOW_KEY}.txt`,
			urlList: ['https://research.2077.xyz/article']
		});
	});

	it('posts accepted URLs to the shared IndexNow endpoint', async () => {
		const request = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 202 }));

		await expect(submitIndexNow('https://research.2077.xyz', ['/article'], request)).resolves.toBe(
			1
		);
		expect(request).toHaveBeenCalledWith(
			INDEXNOW_ENDPOINT,
			expect.objectContaining({ method: 'POST' })
		);
	});

	it('surfaces rejected submissions without exposing their body', async () => {
		const request = vi
			.fn<typeof fetch>()
			.mockResolvedValue(new Response('details', { status: 403 }));

		await expect(
			submitIndexNow('https://research.2077.xyz', ['/article'], request)
		).rejects.toThrow('HTTP 403');
	});
});
