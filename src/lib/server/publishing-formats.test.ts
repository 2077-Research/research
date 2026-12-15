import type { Article, ArticleMetadata } from '#lib/types/article';
import { describe, expect, it } from 'vitest';
import { articleToMarkdown, renderLlmsTxt, renderRss } from './publishing-formats';

const metadata: ArticleMetadata = {
	id: '1',
	slug: 'systems-and-markets',
	title: 'Systems & Markets',
	summary: 'Research on <systems> & markets.',
	created_at: '2026-12-15T12:00:00.000Z',
	updated_at: '2026-12-15T12:00:00.000Z',
	categories: [],
	tags: [],
	views: 0,
	authors: [{ username: 'fikunmi', full_name: 'Fikunmi' }]
};

describe('publishing formats', () => {
	it('publishes complete plaintext in the Markdown alternate', () => {
		const markdown = articleToMarkdown(
			{
				...metadata,
				content: '<p>Fallback</p>',
				plaintext: 'Complete article body.',
				table_of_contents: []
			} as Article,
			'https://research.2077.xyz'
		);
		expect(markdown).toContain('# Systems & Markets');
		expect(markdown).toContain('Complete article body.');
		expect(markdown).toContain('Canonical: https://research.2077.xyz/systems-and-markets');
	});

	it('escapes RSS XML and emits canonical item URLs', () => {
		const rss = renderRss([metadata], 'https://research.2077.xyz');
		expect(rss).toContain('<title>Systems &amp; Markets</title>');
		expect(rss).toContain('<description>Research on &lt;systems&gt; &amp; markets.</description>');
		expect(rss).toContain('https://research.2077.xyz/systems-and-markets');
	});

	it('states the training restriction in the generated agent index', () => {
		const index = renderLlmsTxt([metadata], 'https://research.2077.xyz');
		expect(index).toContain('does not grant permission to train models');
		expect(index).toContain('/systems-and-markets.md');
	});
});
