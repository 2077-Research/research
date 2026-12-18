import { prepareArticleContent, sanitizeArticleHtml } from '#lib/server/prepare-article-content';
import { calculateReadingTime } from '#lib/utils/calculate-read-time';
import { articleTopics } from '#lib/utils/tag-accent-colors';
import type { PostOrPage } from '@tryghost/content-api';

export function transformToFullArticle(articleData: PostOrPage) {
	if (!articleData.id) return null;
	const topics = articleTopics(articleData.tags);
	if (!topics) return null;

	try {
		const preparedArticle = prepareArticleContent(articleData.html || '');
		const sanitizedSummary = articleData.custom_excerpt
			? sanitizeArticleHtml(articleData.custom_excerpt)
			: undefined;

		return {
			id: articleData.id || '',
			slug: articleData.slug || '',
			title: articleData.title || '',
			thumb_url: articleData.feature_image || '',
			thumb: {
				data: {
					attributes: {
						url: articleData.feature_image || ''
					}
				}
			},
			summary: articleData.excerpt || '',
			...topics,
			authors: (articleData.authors || []).map((author) => ({
				username: author.slug || '',
				id: author.id || '',
				full_name: author.name || '',
				twitter_username: author.twitter || null
			})),
			created_at: articleData.published_at || new Date().toISOString(),
			updated_at: articleData.updated_at || new Date().toISOString(),
			min_read: calculateReadingTime(articleData.html || ''),
			views: 0,
			isSponsored: false,
			sponsorColor: '',
			sponsorTextColor: '',
			content: preparedArticle.content,
			plaintext: articleData.plaintext || '',
			gpt_summary: sanitizedSummary,
			table_of_contents: preparedArticle.tableOfContents
		};
	} catch (error) {
		console.error('Error transforming to full article:', { error, id: articleData.id });
		return null;
	}
}
