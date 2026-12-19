import { cache, isCacheValid } from '#lib/utils/cache';
import { ghostAPI } from '#lib/utils/ghost';
import { calculateReadingTime } from '#lib/utils/calculate-read-time';
import { transformArticle } from '#lib/utils/transform-article';
import type { PostOrPage } from '@tryghost/content-api';
import type { ArticleMetadata } from '#lib/types/article';

const FEATURED_SLUG = 'collision-the-architecture-that-creates-onchain-nasdaq';

function toCard(post: PostOrPage) {
	const article = transformArticle(post);
	if (article && post.slug === FEATURED_SLUG && post.html) {
		article.min_read = calculateReadingTime(post.html);
	}
	return article;
}

export const fetchGhostArticles = async (
	category?: string,
	page = 1,
	limit: number | 'all' = 15,
	slugs?: string[]
) => {
	if (!ghostAPI) {
		return [];
	}

	const cacheKey = `${category || 'all'}-${page || 1}-${limit}-${slugs?.join(',') ?? ''}`;

	if (cache.has(cacheKey)) {
		const cached = cache.get<ArticleMetadata[]>(cacheKey);
		if (cached && isCacheValid(cached.timestamp)) {
			return cached.data;
		}
	}

	try {
		const posts = await ghostAPI.posts.browse({
			limit,
			include: ['authors', 'tags'],
			page,
			...(category && { filter: `tag:${category}` }),
			...(slugs?.length && { filter: `slug:[${slugs}]` })
		});

		if (!posts) {
			return [];
		}

		const articles = posts.map(toCard).filter((article) => article !== null);

		cache.set(cacheKey, { data: articles, timestamp: Date.now() });

		return articles;
	} catch (error) {
		console.error('Error in fetchArticles:', error);
		throw error;
	}
};

// Reuse the listing instead of fetching and serializing a full article for a card.
export async function fetchFeaturedArticles(limit = 15) {
	const articles = await fetchGhostArticles(undefined, 1, limit);
	const featured =
		articles.find((article) => article.slug === FEATURED_SLUG) ??
		(await fetchGhostArticles(undefined, 1, 1, [FEATURED_SLUG]))[0];
	return featured
		? [featured, ...articles.filter((article) => article.slug !== FEATURED_SLUG)]
		: articles;
}

async function fetchPostByTag(tagSlug: string) {
	if (!ghostAPI) {
		return null;
	}

	const posts = await ghostAPI.posts.browse({
		filter: `tag:${tagSlug.toLowerCase().split(' ').join('-')}`,
		limit: 1,
		include: ['authors', 'tags']
	});

	return posts.length ? posts[0] : null;
}

export const fetchGhostArticlesFilters = async (categories: string[], page = 1, limit = 6) => {
	const cacheKey = `${categories.join(',') || 'all'}-${page || 1}-${limit}`;

	if (cache.has(cacheKey)) {
		const cached = cache.get<ArticleMetadata[]>(cacheKey);
		if (cached && isCacheValid(cached.timestamp)) {
			return cached.data;
		}
	}

	try {
		const result = await Promise.all(
			categories.map(async (cat) => {
				const post = fetchPostByTag(cat);

				return post;
			})
		);

		const posts = result.filter((r) => r !== null);

		if (!posts) {
			return [];
		}

		const articles = posts
			.map((article) => transformArticle(article))
			.filter((article) => article !== null);

		cache.set(cacheKey, { data: articles, timestamp: Date.now() });

		return articles;
	} catch (error) {
		console.error('Error in fetchArticles:', error);
		throw error;
	}
};
