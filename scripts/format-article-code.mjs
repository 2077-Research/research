import { readFile, writeFile } from 'node:fs/promises';

const inputPath = process.argv[2];
const outputPath = process.argv[3];
if (!inputPath) throw new Error('Usage: node scripts/format-article-code.mjs INPUT [OUTPUT]');

const source = JSON.parse(await readFile(inputPath, 'utf8'));
const report = [];

function nodeText(node) {
	if (node.type === 'linebreak') return '\n';
	if (node.type === 'codeblock') return node.code ?? '';
	if (typeof node.text === 'string') return node.text;
	return (node.children ?? []).map(nodeText).join('');
}

function normalized(value) {
	return value
		.replace(/\u00a0/g, ' ')
		.replace(/[ \t]+/g, ' ')
		.trim();
}

function isFullCodeBlock(text) {
	const value = normalized(text);
	if (!value) return false;
	if (/^(?:\/\/\/|\/\/|def |class |struct |interface |contract |pragma |return )/.test(value)) {
		return true;
	}
	if (/^rlp\(\[/.test(value)) return true;
	if (/^[A-Za-z_$][\w$.[\]]*\s*=\s*.+(?:;|\n|\+\+|\|\|)/s.test(value)) return true;
	if (/^[A-Z][A-Z0-9_]+\s*=.+\n[A-Z][A-Z0-9_]+\s*=/s.test(value)) return true;
	return false;
}

function codeLanguage(text) {
	if (/\b(?:struct|interface|contract|address|uint\d*|bytes\d*|msg\.sender)\b/.test(text)) {
		return 'solidity';
	}
	if (/^(?:def |class |return )|\bSequence\[|\bGwei\b/.test(normalized(text))) return 'python';
	if (/\b(?:hashv|as_ref|self\.hash)\b/.test(text)) return 'rust';
	return 'javascript';
}

const inlinePatterns = [
	/\b0x[a-fA-F0-9]{6,}\b/g,
	/\b[A-Z][A-Z0-9]+(?:_[A-Z0-9]+)+\b/g,
	/\b[a-z][a-z0-9]+(?:_[a-z0-9]+)+\b/g,
	/\b[a-z][a-z0-9]*(?:[A-Z][A-Za-z0-9]*)+\b/g,
	/\b[A-Za-z_$][\w$]*(?:(?:::|\.)[A-Za-z_$][\w$]*)*\([^()]{0,100}\)/g
];
const MATH_FUNCTIONS = new Set(['c', 'exp', 'f', 'h', 'log', 'log2', 'log_2', 'max', 'o']);
const INLINE_CODE_IDENTIFIERS = new Set([
	'accountA',
	'accountB',
	'accountC',
	'afterRemoveLiquidity',
	'afterSwap',
	'beforeAddLiquidity',
	'beforeInitialize',
	'beforeRemoveLiquidity',
	'beforeSwap',
	'beforeSwapDelta',
	'burningLimit',
	'burningMaxLimit',
	'burningParams',
	'chainID',
	'chainId',
	'codeAddr',
	'codeHash',
	'currentLimit',
	'depositsHash',
	'destinationChainId',
	'destinationSettler',
	'extraData',
	'feeGrowthInside',
	'fillDeadline',
	'fillInstructions',
	'fillerData',
	'finalizeWithdrawalTransaction',
	'forkChoiceUpdate',
	'getPunk',
	'initiateWithdrawal',
	'invokerAddress',
	'issuedAt',
	'lpFeeOverride',
	'maxLimit',
	'maxSpent',
	'minReceived',
	'mintingLimit',
	'mintingMaxLimitOf',
	'mintingParams',
	'openDeadline',
	'openFor',
	'orderData',
	'orderId',
	'originChainId',
	'originData',
	'originFillerData',
	'originSettler',
	'paymasterAndData',
	'proveFault',
	'proveWithdrawalTransaction',
	'ratePerSecond',
	'resolveFor',
	'schemeIDs',
	'setBridgeLimits',
	'shortName',
	'stateRoot',
	'storageHash',
	'storageRoot',
	'transferFrom',
	'unlockCallback',
	'updateDynamicLPFee',
	'userOp',
	'userOperations',
	'userOps',
	'withdrawGasExcess',
	'yParity'
]);
const NON_CODE_TOKENS = new Set([
	'Availability(DA)',
	'four(4)',
	'fungible(reintroducing the problem we described earlier)',
	'grief(ing)',
	'log_2',
	'max(blue box, red box)',
	'max(blue box,red box)',
	'method(blue box)',
	"network(captured within Ethereum's resource pricing mechanism)",
	'privacy_reasons',
	'proto_danksharding_faq',
	'un(der)',
	've(3,3)',
	'Ver(y Short Mer)'
]);

function inlineCodeRanges(text) {
	const ranges = [];
	for (const pattern of inlinePatterns) {
		for (const match of text.matchAll(pattern)) {
			const token = match[0];
			if (NON_CODE_TOKENS.has(token)) continue;
			if (
				/^[a-z][a-z0-9]*(?:[A-Z][A-Za-z0-9]*)+$/.test(token) &&
				!INLINE_CODE_IDENTIFIERS.has(token)
			) {
				continue;
			}
			const functionName = token.slice(0, token.indexOf('(')).split(/\.|::/).at(-1)?.toLowerCase();
			const argument = token
				.slice(token.indexOf('(') + 1, -1)
				.trim()
				.toLowerCase();
			if (functionName && MATH_FUNCTIONS.has(functionName)) continue;
			if (argument === 's' && !token.includes('_')) continue;
			ranges.push({ start: match.index, end: match.index + token.length, token });
		}
	}

	ranges.sort((a, b) => a.start - b.start || b.end - a.end);
	return ranges.filter(
		(range, index) => !ranges.slice(0, index).some((earlier) => range.start < earlier.end)
	);
}

function formatInlineNode(node, slug) {
	if (node.type !== 'extended-text' || Number(node.format) & 16) return [node];
	const ranges = inlineCodeRanges(node.text);
	if (!ranges.length) return [node];

	const parts = [];
	let cursor = 0;
	for (const range of ranges) {
		if (range.start > cursor) parts.push({ ...node, text: node.text.slice(cursor, range.start) });
		parts.push({
			...node,
			text: node.text.slice(range.start, range.end),
			format: Number(node.format) | 16
		});
		report.push({ slug, kind: 'inline', value: range.token });
		cursor = range.end;
	}
	if (cursor < node.text.length) parts.push({ ...node, text: node.text.slice(cursor) });
	return parts;
}

function transformNode(node, slug, insideLink = false) {
	if (node.type === 'codeblock' || node.type === 'markdown') return node;
	if (node.type === 'paragraph' && isFullCodeBlock(nodeText(node))) {
		const code = nodeText(node);
		report.push({ slug, kind: 'block', value: normalized(code).slice(0, 100) });
		return { type: 'codeblock', version: 1, code, language: codeLanguage(code), caption: '' };
	}
	if (!node.children) return node;

	const nextInsideLink = insideLink || node.type === 'link';
	node.children = node.children.flatMap((child) => {
		if (!nextInsideLink && child.type === 'extended-text') return formatInlineNode(child, slug);
		return [transformNode(child, slug, nextInsideLink)];
	});
	return node;
}

for (const post of source.posts) {
	const document = JSON.parse(post.lexical);
	const before = nodeText(document.root);
	transformNode(document.root, post.slug);
	const after = nodeText(document.root);
	if (before !== after) throw new Error(`Text changed while formatting ${post.slug}`);
	post.lexical = JSON.stringify(document);
}

const summary = {
	posts: new Set(report.map(({ slug }) => slug)).size,
	blocks: report.filter(({ kind }) => kind === 'block').length,
	inline: report.filter(({ kind }) => kind === 'inline').length,
	changes: report
};

if (outputPath) await writeFile(outputPath, JSON.stringify(source));
console.log(JSON.stringify(summary, null, 2));
