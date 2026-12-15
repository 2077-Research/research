import { articleToMarkdown } from '#lib/server/publishing-formats';
import { getGhostArticleBySlug } from '#lib/services/article.service';
import { error, type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ params, url }) => {
	const article = await getGhostArticleBySlug(params.slug || '');
	if (!article) throw error(404, { message: 'Article not found' });

	return new Response(articleToMarkdown(article, url.origin), {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': 'public, max-age=300, s-maxage=300',
			Link: `<${new URL(`/${encodeURIComponent(article.slug)}`, url.origin).href}>; rel="canonical"; type="text/html"`
		}
	});
};
