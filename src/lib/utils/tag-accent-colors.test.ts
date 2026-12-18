import { describe, expect, it } from 'vitest';
import { articleTopics } from './tag-accent-colors';

const defi = {
	id: '1',
	slug: 'defi',
	name: 'DeFi',
	visibility: 'public' as const,
	accent_color: '#Ffffff'
};
const topic = { ...defi, id: '2', slug: 'eips', name: 'EIPs', accent_color: '#ff0000' };

describe('public article categories', () => {
	it('withholds untagged, topic-only and internal posts', () => {
		expect(articleTopics()).toBeNull();
		expect(articleTopics([topic])).toBeNull();
		expect(articleTopics([{ ...defi, visibility: 'internal' }])).toBeNull();
		expect(articleTopics([{ ...defi, name: ' ' }])).toBeNull();
	});

	it('accepts a mixed-case category even after secondary tags', () => {
		expect(articleTopics([topic, defi])).toEqual({
			categories: [{ name: 'DeFi', is_primary: true }],
			tags: [{ name: 'EIPs' }]
		});
	});
});
