import { renderLlmsTxt } from '#lib/server/publishing-formats';
import { fetchGhostArticles } from '#lib/services/ghost.service';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ url }) => {
	const articles = await fetchGhostArticles(undefined, 1, 'all');
	return new Response(renderLlmsTxt(articles, url.origin), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=900, s-maxage=900'
		}
	});
};
