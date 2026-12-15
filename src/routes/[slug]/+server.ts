import { articleToMarkdown } from '#lib/server/publishing-formats';
import { getGhostArticleBySlug } from '#lib/services/article.service';
import { escapeHtml } from '#lib/utils/html';
import { error, type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ params, request, url }) => {
	const post = await getGhostArticleBySlug(params.slug || '');
	if (!post) throw error(404, { message: 'Article not found' });

	const origin = url.origin;
	const canonicalUrl = new URL(`/${encodeURIComponent(post.slug)}`, origin).href;
	const markdownUrl = new URL(`/${encodeURIComponent(post.slug)}.md`, origin);
	const alternateLinks = [
		`<${markdownUrl.href}>; rel="alternate"; type="text/markdown"`,
		`<${new URL('/rss.xml', origin).href}>; rel="alternate"; type="application/rss+xml"`
	].join(', ');
	const headers = {
		Vary: 'Accept',
		Link: alternateLinks,
		'Cache-Control': 'public, max-age=300, s-maxage=300'
	};

	if (
		url.searchParams.get('format') === 'markdown' ||
		request.headers.get('accept')?.includes('text/markdown')
	) {
		return new Response(articleToMarkdown(post, origin), {
			headers: { ...headers, 'Content-Type': 'text/markdown; charset=utf-8' }
		});
	}

	const title = escapeHtml(post.title || 'Untitled Article');
	const summary = escapeHtml(post.summary || 'Read more on our website.');
	const image = escapeHtml(new URL(post.thumb_url || '/preview-image.jpg', origin).href);
	const canonical = escapeHtml(canonicalUrl);

	return new Response(
		`<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8">
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<title>${title}</title>
		<link rel="canonical" href="${canonical}">
		<link rel="alternate" type="text/markdown" href="${escapeHtml(markdownUrl.href)}">
		<link rel="alternate" type="application/rss+xml" title="2077 Research" href="${escapeHtml(new URL('/rss.xml', origin).href)}">
		<meta name="description" content="${summary}">
		<meta property="og:type" content="article">
		<meta property="og:title" content="${title}">
		<meta property="og:description" content="${summary}">
		<meta property="og:image" content="${image}">
		<meta property="og:url" content="${canonical}">
		<meta property="og:site_name" content="2077 Research">
		<meta name="twitter:card" content="summary_large_image">
		<meta name="twitter:title" content="${title}">
		<meta name="twitter:description" content="${summary}">
		<meta name="twitter:image" content="${image}">
	</head>
	<body>
		<main>
			<h1>${title}</h1>
			<p>${summary}</p>
			${post.content}
		</main>
	</body>
</html>`,
		{ headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } }
	);
};
