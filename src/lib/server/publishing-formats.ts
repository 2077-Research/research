import type { Article, ArticleMetadata } from '#lib/types/article';

export function escapeXml(value = '') {
	return value.replace(/[<>&'"]/g, (character) => {
		return { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[character]!;
	});
}

function markdownText(value = '') {
	return [...value.replace(/\\/g, '\\\\')]
		.map((character) => ('`*_{}[]<>'.includes(character) ? `\\${character}` : character))
		.join('')
		.trim();
}

function canonicalArticleUrl(origin: string, slug: string) {
	return new URL(encodeURIComponent(slug), `${origin}/`).href;
}

export function articleToMarkdown(article: Article, origin: string) {
	const url = canonicalArticleUrl(origin, article.slug);
	const authors = (article.authors ?? [])
		.map((author) => author.full_name || author.username)
		.filter(Boolean)
		.join(', ');
	const details = [
		authors ? `By ${markdownText(authors)}` : '',
		article.created_at ? `Published ${article.created_at.slice(0, 10)}` : '',
		`Canonical: ${url}`
	].filter(Boolean);
	const featureImage = article.thumb_url
		? `![${markdownText(article.title)}](${new URL(article.thumb_url, origin).href})\n\n`
		: '';

	return [
		`# ${markdownText(article.title)}`,
		'',
		markdownText(article.summary),
		'',
		...details,
		'',
		featureImage + (article.plaintext || article.content.replace(/<[^>]+>/g, ' ')),
		''
	].join('\n');
}

export function renderRss(articles: ArticleMetadata[], origin: string) {
	const feedUrl = new URL('/rss.xml', origin).href;
	const items = articles
		.map((article) => {
			const url = canonicalArticleUrl(origin, article.slug);
			const published = new Date(article.created_at);
			const publishedDate = Number.isNaN(published.getTime()) ? '' : published.toUTCString();
			return `
		<item>
			<title>${escapeXml(article.title)}</title>
			<link>${escapeXml(url)}</link>
			<guid isPermaLink="true">${escapeXml(url)}</guid>
			<description>${escapeXml(article.summary)}</description>${
				publishedDate
					? `
			<pubDate>${publishedDate}</pubDate>`
					: ''
			}
		</item>`;
		})
		.join('');

	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>2077 Research</title>
		<link>${escapeXml(origin)}</link>
		<description>High-signal research on crypto protocols, infrastructure, markets, and applications.</description>
		<language>en</language>
		<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />${items}
	</channel>
</rss>`;
}

export function renderLlmsTxt(articles: ArticleMetadata[], origin: string) {
	const entries = articles.map((article) => {
		const canonical = canonicalArticleUrl(origin, article.slug);
		return `- [${article.title}](${canonical}.md): ${article.summary}`;
	});

	return [
		'# 2077 Research',
		'',
		'> High-signal research on crypto protocols, infrastructure, markets, and applications.',
		'',
		'This index improves retrieval and does not grant permission to train models. Respect robots.txt.',
		'',
		'## Articles',
		'',
		...entries,
		''
	].join('\n');
}
