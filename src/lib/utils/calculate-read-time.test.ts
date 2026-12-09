import { describe, expect, it } from 'vitest';
import { calculateReadingTime } from './calculate-read-time';

describe('calculateReadingTime', () => {
	it('counts the article body but not references or appendices', () => {
		const body = Array.from({ length: 201 }, (_, index) => `body-${index}`).join(' ');
		const references = Array.from({ length: 400 }, (_, index) => `reference-${index}`).join(' ');
		const html = `<p>${body}</p><h2><em>References</em></h2><p>${references}</p><h2>Appendix A</h2>`;

		expect(calculateReadingTime(html)).toBe(2);
	});

	it('stops at an appendix even when there is no references section', () => {
		const html = `<p>${'word '.repeat(199)}</p><h3>Appendices: Data</h3><p>${'ignored '.repeat(500)}</p>`;

		expect(calculateReadingTime(html)).toBe(1);
	});

	it('returns zero for empty content', () => {
		expect(calculateReadingTime('')).toBe(0);
	});
});
