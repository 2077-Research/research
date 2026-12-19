import { expect, it, vi } from 'vitest';
import { fetchFeaturedArticles } from './ghost.service';

const browse = vi.hoisted(() => vi.fn());
vi.mock('#lib/utils/ghost', () => ({ ghostAPI: { posts: { browse } } }));

it('uses the featured card once, without its body, even outside the first page', async () => {
	const other = {
		id: '1',
		slug: 'other',
		tags: [{ name: 'DeFi', visibility: 'public', accent_color: '#ffffff' }]
	};
	const featured = {
		...other,
		id: '2',
		slug: 'collision-the-architecture-that-creates-onchain-nasdaq',
		reading_time: 22,
		html: '<p>Intro</p><h2>References</h2><p>Source</p>'
	};
	browse.mockResolvedValueOnce([other, featured]);
	const cards = await fetchFeaturedArticles(2);
	expect(browse).toHaveBeenCalledTimes(1);
	expect(cards.map((card) => card.slug)).toEqual([featured.slug, other.slug]);
	expect(cards[0].min_read).toBe(1);
	expect(JSON.stringify(cards)).not.toContain('References');

	browse.mockResolvedValueOnce([other]).mockResolvedValueOnce([featured]);
	expect(await fetchFeaturedArticles(1)).toMatchObject([
		{ slug: featured.slug },
		{ slug: other.slug }
	]);
	expect(browse).toHaveBeenLastCalledWith(
		expect.objectContaining({ filter: `slug:[${featured.slug}]` })
	);
});
