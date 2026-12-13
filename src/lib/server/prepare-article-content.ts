import { parseFragment, serialize } from 'parse5';
import { ARTICLE_IMAGE_SIZES, articleImageUrl, responsiveImageSrcset } from '#lib/utils/image';

type HtmlNode = {
	nodeName?: string;
	tagName?: string;
	value?: string;
	attrs?: Array<{ name: string; value: string }>;
	childNodes?: HtmlNode[];
	parentNode?: HtmlNode;
	namespaceURI?: string;
};

type TableOfContentsItem = {
	id: string;
	title: string;
	children: TableOfContentsItem[];
};

const ALLOWED_TAGS = new Set([
	'h1',
	'h2',
	'h3',
	'h4',
	'h5',
	'h6',
	'p',
	'a',
	'strong',
	'em',
	'ul',
	'ol',
	'li',
	'img',
	'pre',
	'code',
	'blockquote',
	'table',
	'tbody',
	'thead',
	'tr',
	'td',
	'th',
	'figure',
	'figcaption',
	'article',
	'div',
	'span',
	'sup',
	'section',
	'br',
	'hr'
]);

const ALLOWED_ATTRIBUTES = new Set([
	'href',
	'src',
	'alt',
	'class',
	'id',
	'target',
	'rel',
	'role',
	'aria-label',
	'aria-describedby',
	'width',
	'height',
	'srcset',
	'sizes',
	'loading',
	'decoding',
	'fetchpriority'
]);

const DROP_WITH_CONTENT = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template']);
const SAFE_LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);
const SAFE_MEDIA_PROTOCOLS = new Set(['http:', 'https:']);

const ANCHORABLE_TAGS = new Set([
	'h1',
	'h2',
	'h3',
	'h4',
	'h5',
	'h6',
	'p',
	'blockquote',
	'figure',
	'pre',
	'li'
]);

function textContent(node: HtmlNode): string {
	if (typeof node.value === 'string') return node.value;
	return (node.childNodes ?? []).map(textContent).join('');
}

function slugifyHeading(title: string): string {
	return title
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
}

function normalizeFragmentId(id: string, fallback: string) {
	if (!id.includes('%')) return id;
	try {
		return slugifyHeading(decodeURIComponent(id)) || slugifyHeading(fallback);
	} catch {
		return slugifyHeading(fallback);
	}
}

function attribute(node: HtmlNode, name: string) {
	return node.attrs?.find((item) => item.name === name)?.value;
}

function setAttribute(node: HtmlNode, name: string, value: string) {
	node.attrs ??= [];
	const existing = node.attrs.find((item) => item.name === name);
	if (existing) existing.value = value;
	else node.attrs.push({ name, value });
}

function footnoteBacklinkTarget(node: HtmlNode): string | undefined {
	for (const child of node.childNodes ?? []) {
		const target =
			child.tagName === 'a' ? attribute(child, 'href')?.match(/^#fnref(\d+)$/)?.[1] : undefined;
		if (target) return target;
		const nestedTarget = footnoteBacklinkTarget(child);
		if (nestedTarget) return nestedTarget;
	}
}

function shouldPreserveImageColors(node: HtmlNode) {
	const src = attribute(node, 'src') ?? '';
	const metadata = `${attribute(node, 'alt') ?? ''} ${attribute(node, 'title') ?? ''}`;
	const classNames = (attribute(node, 'class') ?? '').split(/\s+/);
	let ancestor = node.parentNode;
	let linksToSocialPost = false;
	while (ancestor) {
		if (
			ancestor.tagName === 'a' &&
			/^https?:\/\/(?:www\.)?(?:x|twitter)\.com\//i.test(attribute(ancestor, 'href') ?? '')
		) {
			linksToSocialPost = true;
			break;
		}
		ancestor = ancestor.parentNode;
	}
	return (
		linksToSocialPost ||
		/\.(?:jpe?g|gif)(?:[?#]|$)/i.test(src) ||
		/\b(?:meme|photo|photograph|screenshot|tweet)\b/i.test(metadata) ||
		classNames.includes('no-theme-invert')
	);
}

function hasSafeUrl(value: string, attributeName: string) {
	const compact = [...value.trim()]
		.filter((character) => {
			const code = character.charCodeAt(0);
			return code > 0x20 && (code < 0x7f || code > 0x9f);
		})
		.join('');
	const protocol = compact.match(/^([a-z][a-z\d+.-]*):/i)?.[1]?.toLowerCase();
	if (!protocol) return true;
	return (attributeName === 'src' ? SAFE_MEDIA_PROTOCOLS : SAFE_LINK_PROTOCOLS).has(`${protocol}:`);
}

function hasSafeSrcset(value: string) {
	return value.split(',').every((candidate) => {
		const url = candidate.trim().split(/\s+/)[0];
		return Boolean(url && hasSafeUrl(url, 'src'));
	});
}

function sanitizeChildren(parent: HtmlNode) {
	const children: HtmlNode[] = [];

	for (const node of parent.childNodes ?? []) {
		if (!node.tagName) {
			children.push(node);
			continue;
		}

		if (DROP_WITH_CONTENT.has(node.tagName)) continue;

		sanitizeChildren(node);
		if (!ALLOWED_TAGS.has(node.tagName)) {
			for (const child of node.childNodes ?? []) {
				child.parentNode = parent;
				children.push(child);
			}
			continue;
		}

		node.attrs = (node.attrs ?? []).filter(({ name, value }) => {
			const normalizedName = name.toLowerCase();
			if (normalizedName === 'loading') return ['eager', 'lazy'].includes(value.toLowerCase());
			if (normalizedName === 'decoding')
				return ['async', 'sync', 'auto'].includes(value.toLowerCase());
			if (normalizedName === 'fetchpriority')
				return ['high', 'low', 'auto'].includes(value.toLowerCase());
			if (normalizedName === 'srcset') return hasSafeSrcset(value);
			return (
				ALLOWED_ATTRIBUTES.has(normalizedName) &&
				!normalizedName.startsWith('on') &&
				(!['href', 'src'].includes(normalizedName) || hasSafeUrl(value, normalizedName))
			);
		});
		node.parentNode = parent;
		children.push(node);
	}

	parent.childNodes = children;
}

function stableHash(value: string) {
	let hash = 0x811c9dc5;
	for (let index = 0; index < value.length; index += 1) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(36);
}

function blockFingerprint(node: HtmlNode) {
	const text = textContent(node).replace(/\s+/g, ' ').trim();
	const media = (node.attrs ?? [])
		.filter(({ name }) => name === 'src' || name === 'alt' || name === 'href')
		.map(({ name, value }) => `${name}:${value}`)
		.join('|');
	return `${node.tagName}:${text || media}`;
}

export function sanitizeArticleHtml(html: string) {
	const fragment = parseFragment(html);
	sanitizeChildren(fragment as unknown as HtmlNode);
	return serialize(fragment);
}

export function prepareArticleContent(html: string) {
	const fragment = parseFragment(sanitizeArticleHtml(html));
	const tableOfContents: TableOfContentsItem[] = [];
	const usedIds = new Set<string>();
	let currentHeading: TableOfContentsItem | null = null;
	let fallbackIndex = 0;
	let hasLevelOneHeading = false;

	function detectLevelOneHeading(node: HtmlNode) {
		if (node.tagName === 'h1') hasLevelOneHeading = true;
		for (const child of node.childNodes ?? []) detectLevelOneHeading(child);
	}

	detectLevelOneHeading(fragment as unknown as HtmlNode);
	const topHeading = hasLevelOneHeading ? 'h1' : 'h2';
	const nestedHeading = hasLevelOneHeading ? 'h2' : 'h3';

	function uniqueId(preferred: string) {
		const base = preferred || `section-${++fallbackIndex}`;
		let id = base;
		let suffix = 2;
		while (usedIds.has(id)) id = `${base}-${suffix++}`;
		usedIds.add(id);
		return id;
	}

	function visit(node: HtmlNode, shareableAncestor = false) {
		if (node.tagName === 'img') {
			const source = attribute(node, 'src') ?? '';
			const proxiedSource = articleImageUrl(source);
			if (proxiedSource !== source) {
				setAttribute(node, 'src', proxiedSource);
				const srcset = responsiveImageSrcset(source);
				if (srcset) {
					setAttribute(node, 'srcset', srcset);
					setAttribute(node, 'sizes', ARTICLE_IMAGE_SIZES);
				}
			}
			if (!attribute(node, 'loading')) setAttribute(node, 'loading', 'lazy');
			if (!attribute(node, 'decoding')) setAttribute(node, 'decoding', 'async');
			if (!attribute(node, 'fetchpriority')) setAttribute(node, 'fetchpriority', 'low');
			if (shouldPreserveImageColors(node)) setAttribute(node, 'data-theme-image', 'natural');
		}

		const rawId = attribute(node, 'id');
		if (rawId?.includes('%')) {
			setAttribute(node, 'id', normalizeFragmentId(rawId, textContent(node)));
		}
		const rawHref = attribute(node, 'href');
		if (rawHref?.startsWith('#') && rawHref.includes('%')) {
			setAttribute(node, 'href', `#${normalizeFragmentId(rawHref.slice(1), rawHref.slice(1))}`);
		}

		if (node.tagName === 'li' && !attribute(node, 'id')) {
			const target = footnoteBacklinkTarget(node);
			if (target) setAttribute(node, 'id', `fn${target}`);
		}

		const classNames = (attribute(node, 'class') ?? '').split(/\s+/);
		const footnoteTarget = attribute(node, 'href')?.match(/^#fn(\d+)$/)?.[1];
		const footnoteReturnTarget = attribute(node, 'href')?.match(/^#fnref(\d+)$/)?.[1];
		if (node.tagName === 'a' && footnoteTarget && !attribute(node, 'id')) {
			setAttribute(node, 'id', `fnref${footnoteTarget}`);
		}
		if (
			node.tagName === 'a' &&
			footnoteReturnTarget &&
			node.parentNode?.tagName === 'li' &&
			!attribute(node.parentNode, 'id')
		) {
			setAttribute(node.parentNode, 'id', `fn${footnoteReturnTarget}`);
		}
		const isFootnoteReference =
			node.tagName === 'a' &&
			(classNames.includes('footnote-ref') ||
				(attribute(node, 'href')?.startsWith('#fn') &&
					!attribute(node, 'href')?.startsWith('#fnref')));
		const isFootnoteBacklink =
			node.tagName === 'a' &&
			(classNames.includes('footnote-backref') || attribute(node, 'href')?.startsWith('#fnref'));

		if (isFootnoteReference) setAttribute(node, 'role', 'doc-noteref');
		if (isFootnoteBacklink) {
			setAttribute(node, 'role', 'doc-backlink');
			setAttribute(node, 'aria-label', 'Return to footnote reference');
		}
		if (
			(node.tagName === 'li' || node.tagName === 'aside') &&
			/^fn(?::|_|-|\d)/.test(attribute(node, 'id') ?? '')
		) {
			setAttribute(node, 'role', 'doc-footnote');
		}

		if (node.tagName === topHeading || node.tagName === nestedHeading) {
			const title = textContent(node).replace(/#/g, '').trim();
			if (title) {
				const existingId = attribute(node, 'id');
				const id = uniqueId(existingId || slugifyHeading(title));
				setAttribute(node, 'id', id);

				const item = { id, title, children: [] };
				if (node.tagName === nestedHeading && currentHeading) currentHeading.children.push(item);
				else {
					tableOfContents.push(item);
					currentHeading = node.tagName === topHeading ? item : null;
				}
			}
		}

		const isAnchorable = Boolean(
			node.tagName && ANCHORABLE_TAGS.has(node.tagName) && !shareableAncestor
		);
		if (isAnchorable) {
			const existingId = attribute(node, 'id');
			const headingIdWasClaimed = Boolean(
				existingId && (node.tagName === topHeading || node.tagName === nestedHeading)
			);
			const id =
				headingIdWasClaimed && existingId
					? existingId
					: uniqueId(existingId || `block-${stableHash(blockFingerprint(node))}`);
			setAttribute(node, 'id', id);
			setAttribute(
				node,
				'class',
				[...new Set([...classNames.filter(Boolean), 'shareable-block'])].join(' ')
			);
		}

		for (const child of node.childNodes ?? []) {
			visit(child, shareableAncestor || isAnchorable);
		}
	}

	visit(fragment as unknown as HtmlNode);
	return { content: serialize(fragment), tableOfContents };
}
