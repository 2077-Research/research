import { parseFragment } from 'parse5';

type HtmlNode = {
	tagName?: string;
	value?: string;
	childNodes?: HtmlNode[];
};

const SUPPLEMENTARY_HEADING = /^(references?|append(?:ix|ices))(?:\b|\s|:)/i;

function textContent(node: HtmlNode): string {
	if (typeof node.value === 'string') return node.value;
	return (node.childNodes ?? []).map(textContent).join('');
}

function textBeforeSupplementarySections(root: HtmlNode) {
	const chunks: string[] = [];
	let reachedSupplementarySection = false;

	function visit(node: HtmlNode) {
		if (reachedSupplementarySection) return;
		if (
			node.tagName &&
			/^h[1-6]$/.test(node.tagName) &&
			SUPPLEMENTARY_HEADING.test(textContent(node).trim())
		) {
			reachedSupplementarySection = true;
			return;
		}

		if (typeof node.value === 'string') chunks.push(node.value);
		for (const child of node.childNodes ?? []) visit(child);
	}

	visit(root);
	return chunks.join(' ');
}

export function calculateReadingTime(content: string) {
	if (!content) return 0;

	const wordsPerMinute = 200;
	const fragment = parseFragment(content) as unknown as HtmlNode;
	const wordCount = textBeforeSupplementarySections(fragment).trim().match(/\S+/g)?.length ?? 0;
	const minutes = Math.ceil(wordCount / wordsPerMinute);

	return minutes;
}
