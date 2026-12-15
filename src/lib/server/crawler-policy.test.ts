import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('crawler policy', () => {
	it('keeps model-training crawlers blocked while allowing search retrieval', () => {
		const robots = readFileSync(resolve('static/robots.txt'), 'utf8');
		expect(robots).toMatch(/User-agent: OAI-SearchBot\s+Allow: \//);
		for (const crawler of ['GPTBot', 'Google-Extended', 'ClaudeBot', 'CCBot']) {
			expect(robots).toMatch(new RegExp(`User-agent: ${crawler}\\s+Disallow: /`));
		}
	});
});
