import { describe, expect, it } from 'vitest';
import { prepareArticleContent } from './prepare-article-content';

describe('prepareArticleContent', () => {
	it('sanitizes HTML and generates stable, unique section links', () => {
		const result = prepareArticleContent(`
			<script>alert('nope')</script>
			<a href="javascript:alert('nope')" onclick="alert('nope')">Unsafe link</a>
			<img src="https://example.com/image.png" onerror="alert('nope')">
			<h1>Execution Engines</h1>
			<h2 id="benchmarks">Benchmarks</h2>
			<h2>Benchmarks</h2>
		`);

		expect(result.content).not.toContain('<script');
		expect(result.content).not.toContain('javascript:');
		expect(result.content).not.toContain('onclick');
		expect(result.content).not.toContain('onerror');
		expect(result.content).toContain('src="https://example.com/image.png"');
		expect(result.content).toContain('<h2 id="execution-engines" class="shareable-block">');
		expect(result.content).toContain('<h3 id="benchmarks" class="shareable-block">');
		expect(result.content).toContain('<h3 id="benchmarks-2" class="shareable-block">');
		expect(result.tableOfContents).toEqual([
			{
				id: 'execution-engines',
				title: 'Execution Engines',
				children: [
					{ id: 'benchmarks', title: 'Benchmarks', children: [] },
					{ id: 'benchmarks-2', title: 'Benchmarks', children: [] }
				]
			}
		]);
	});

	it('adds stable block IDs without injecting permalink controls', () => {
		const first = prepareArticleContent(`
			<p>A paragraph that can move without losing its link.</p>
			<blockquote><p>A nested quotation.</p></blockquote>
		`);
		const reordered = prepareArticleContent(`
			<p>Something newly inserted.</p>
			<p>A paragraph that can move without losing its link.</p>
		`);

		const id = first.content.match(/<p id="([^"]+)" class="shareable-block">/)?.[1];
		expect(id).toMatch(/^block-/);
		expect(reordered.content).toContain(`<p id="${id}" class="shareable-block">`);
		expect(first.content).not.toContain('block-permalink');
	});

	it('builds a nested table of contents for semantic h2 and h3 article headings', () => {
		const result = prepareArticleContent(`
			<h2>Architecture</h2>
			<h3>Safety</h3>
			<h2>Evaluation</h2>
		`);

		expect(result.tableOfContents).toEqual([
			{
				id: 'architecture',
				title: 'Architecture',
				children: [{ id: 'safety', title: 'Safety', children: [] }]
			},
			{ id: 'evaluation', title: 'Evaluation', children: [] }
		]);
	});

	it('normalizes percent-encoded heading IDs into working fragment links', () => {
		const result = prepareArticleContent(`
			<h1 id="what%E2%80%99s-new%E2%80%93today">What’s New–Today</h1>
			<h3 id="engine%E2%80%99s-details">Engine’s Details</h3>
			<a href="#engine%E2%80%99s-details">Jump to details</a>
		`);

		expect(result.content).toContain('id="what-s-new-today"');
		expect(result.content).toContain('id="engine-s-details"');
		expect(result.content).toContain('href="#engine-s-details"');
		expect(result.tableOfContents[0]?.id).toBe('what-s-new-today');
	});

	it('preserves accessible forward and return links for footnotes', () => {
		const result = prepareArticleContent(`
			<p>Research note<sup id="fnref:1"><a class="footnote-ref" href="#fn:1">1</a></sup>.</p>
			<section class="footnotes"><ol>
				<li id="fn:1">The note. <a class="footnote-backref" href="#fnref:1">↩</a></li>
			</ol></section>
		`);

		expect(result.content).toContain('role="doc-noteref"');
		expect(result.content).toContain('role="doc-footnote"');
		expect(result.content).toContain('role="doc-backlink"');
		expect(result.content).toContain('aria-label="Return to footnote reference"');
	});

	it('reconstructs footnote targets stripped by Ghost HTML conversion', () => {
		const result = prepareArticleContent(`
			<p>Research note<a href="#fn1"><sup>1</sup></a>.</p>
			<h2 id="footnotes">Footnotes</h2><hr><ol>
				<li>The note. <a href="#fnref1">↩</a></li>
			</ol>
		`);

		expect(result.content).toContain('href="#fn1" id="fnref1" role="doc-noteref"');
		expect(result.content).toContain('<li id="fn1"');
		expect(result.content).toContain('role="doc-footnote"');
		expect(result.content).toContain('href="#fnref1" role="doc-backlink"');
	});

	it('keeps images natural by default and adapts only explicitly marked images', () => {
		const result = prepareArticleContent(`
			<img src="https://example.com/chart.png" alt="Benchmark chart">
			<img src="https://example.com/meme.jpg" alt="">
			<img src="https://example.com/reaction.webp" alt="A protocol meme">
			<a href="https://x.com/example/status/123">
				<img src="https://example.com/tweet.png" alt="image.png">
			</a>
			<img src="https://example.com/dark-diagram.png" class="theme-invert">
		`);

		expect(result.content).toContain('src="https://example.com/chart.png" alt="Benchmark chart"');
		expect(result.content).not.toContain('data-theme-image="natural"');
		expect(result.content.match(/data-theme-image="adaptive"/g)).toHaveLength(1);
		expect(result.content).toMatch(
			/dark-diagram\.png" class="theme-invert"[^>]*data-theme-image="adaptive"/
		);
	});

	it('preserves safe native image loading hints', () => {
		const result = prepareArticleContent(`
			<img src="https://example.com/chart.png" loading="lazy" decoding="async" fetchpriority="low">
			<img src="https://example.com/photo.png" loading="instant" decoding="later" fetchpriority="urgent">
		`);

		expect(result.content).toContain('loading="lazy"');
		expect(result.content).toContain('decoding="async"');
		expect(result.content).toContain('fetchpriority="low"');
		expect(result.content).not.toContain('loading="instant"');
		expect(result.content).not.toContain('decoding="later"');
		expect(result.content).not.toContain('fetchpriority="urgent"');
	});

	it('lets the browser progressively schedule article body images', () => {
		const result = prepareArticleContent(`
			<img src="https://example.com/first.png">
			<img src="https://example.com/second.png">
		`);

		expect(result.content.match(/loading="lazy"/g)).toHaveLength(2);
		expect(result.content.match(/decoding="async"/g)).toHaveLength(2);
		expect(result.content.match(/fetchpriority="low"/g)).toHaveLength(2);
	});

	it('proxies Ghost images while preserving intrinsic dimensions', () => {
		const result = prepareArticleContent(`
			<img src="https://ghost.2077.xyz/content/images/2026/12/chart.png" width="1200" height="675">
		`);

		expect(result.content).toContain('src="/article-media/2026/12/chart.png"');
		expect(result.content).toContain('width="1200" height="675"');
		expect(result.content).toContain(
			'srcset="/article-media/size/w320/format/webp/2026/12/chart.png 320w'
		);
		expect(result.content).toContain(
			'/article-media/size/w1280/format/webp/2026/12/chart.png 1280w'
		);
	});

	it('resolves Ghost export placeholders through the article media proxy', () => {
		const result = prepareArticleContent(`
			<img src="__GHOST_URL__/content/images/2025/03/starknet.webp" alt="Starknet diagram">
		`);

		expect(result.content).toContain('src="/article-media/2025/03/starknet.webp"');
		expect(result.content).not.toContain('__GHOST_URL__');
	});
});
