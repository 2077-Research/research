<script lang="ts">
	import type { Article } from '#lib/types/article';
	import { serializeJsonLd } from '#lib/utils/html';

	const { article }: { article: Article } = $props();

	const siteUrl = 'https://research.2077.xyz';
	const organizationId = `${siteUrl}/#organization`;
	const jsonLd = () => {
		const articleUrl = `${siteUrl}/${encodeURIComponent(article.slug)}`;
		return {
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'Organization',
					'@id': organizationId,
					name: '2077 Research',
					url: siteUrl,
					logo: {
						'@type': 'ImageObject',
						url: `${siteUrl}/favicon.svg`
					}
				},
				{
					'@type': 'BreadcrumbList',
					itemListElement: [
						{
							'@type': 'ListItem',
							position: 1,
							name: 'Research',
							item: `${siteUrl}/reports`
						},
						{ '@type': 'ListItem', position: 2, name: article.title, item: articleUrl }
					]
				},
				{
					'@type': 'Article',
					'@id': `${articleUrl}#article`,
					mainEntityOfPage: articleUrl,
					headline: article.title,
					image: article.thumb_url,
					datePublished: article.created_at,
					dateModified: article.updated_at,
					author: (article.authors || []).map((author) => ({
						'@type': 'Person',
						name: author.full_name || author.username,
						url: `${siteUrl}/authors/${encodeURIComponent(author.username)}`
					})),
					publisher: { '@id': organizationId },
					description: article.summary
				}
			]
		};
	};

	const serializedJsonLd = $derived(serializeJsonLd(jsonLd()));
</script>

<!-- The serializer escapes script-closing sequences before this trusted JSON-LD is emitted. -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
{@html '<script type="application/ld+json">' + serializedJsonLd + '</' + 'script>'}
