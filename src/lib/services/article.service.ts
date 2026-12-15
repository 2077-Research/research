import { cache, isCacheValid } from '#lib/utils/cache';
import { ghostAPI } from '#lib/utils/ghost';
import { transformToFullArticle as transformToFullArticleGhost } from '#lib/server/transform-full-article';
import type { Article } from '#lib/types/article';

export const getGhostArticleBySlug = async (slug: string) => {
	if (!slug?.trim()) {
		return null;
	}

	if (!ghostAPI) {
		return null;
	}

	const cacheKey = slug;

	if (cache.has(cacheKey)) {
		const cached = cache.get<Article | null>(cacheKey);
		if (cached && isCacheValid(cached.timestamp)) {
			return cached.data;
		}
	}

	let post;
	try {
		post = await ghostAPI.posts.read(
			{ slug },
			{ formats: ['html', 'plaintext'], include: ['authors', 'tags'] }
		);
	} catch (error) {
		if (
			typeof error === 'object' &&
			error !== null &&
			'response' in error &&
			typeof error.response === 'object' &&
			error.response !== null &&
			'status' in error.response &&
			error.response.status === 404
		) {
			cache.set(cacheKey, { data: null, timestamp: Date.now() });
			return null;
		}
		throw error;
	}

	const transformedArticle = transformToFullArticleGhost(post);

	cache.set(cacheKey, { data: transformedArticle, timestamp: Date.now() });

	return transformedArticle;
};
