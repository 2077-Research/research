import { fetchFeaturedArticles } from '#lib/services/ghost.service';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { articles: await fetchFeaturedArticles(1000) };
};
