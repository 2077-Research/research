import { getGhostArticleBySlug } from '#lib/services/article.service.js';
import { error, isHttpError } from '@sveltejs/kit';

export async function load({ params, setHeaders, url }) {
	try {
		const post = await getGhostArticleBySlug(params.slug);

		if (!post) {
			throw error(404, { message: 'Article not found' });
		}
		const markdownUrl = new URL(`/${encodeURIComponent(post.slug)}.md`, url.origin);
		setHeaders({
			Link: `<${markdownUrl.href}>; rel="alternate"; type="text/markdown"`
		});
		return { article: post };
	} catch (err) {
		if (isHttpError(err)) throw err;
		console.error('Error loading article:', err);
		throw error(500, { message: 'Failed to load article' });
	}
}
