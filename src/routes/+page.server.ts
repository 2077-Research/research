import { fetchFeaturedArticles, fetchGhostArticlesFilters } from '#lib/services/ghost.service';

export async function load() {
	try {
		const [articles, recentPosts] = await Promise.all([
			fetchFeaturedArticles(),
			fetchGhostArticlesFilters([
				'Layer 1',
				'Layer 2',
				'Interoperability',
				'DeFi',
				'Privacy',
				'DePIN'
			])
		]);

		return { articles, recentPosts, contentUnavailable: false };
	} catch (err) {
		console.error('Error loading articles:', err);
		return { articles: [], recentPosts: [], contentUnavailable: true };
	}
}
