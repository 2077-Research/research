export const ARTICLE_IMAGE_WIDTHS = [320, 480, 640, 960, 1280] as const;
export const ARTICLE_IMAGE_SIZES = '(min-width: 1024px) 632px, calc(100vw - 32px)';
export const FEATURE_IMAGE_SIZES = '(min-width: 1280px) 1216px, calc(100vw - 32px)';
export const CARD_IMAGE_SIZES =
	'(min-width: 1024px) calc((100vw - 80px) / 3), (min-width: 768px) calc((100vw - 56px) / 2), calc(100vw - 32px)';

const mediaPrefix = '/article-media/';
const ghostImagePrefix = 'https://ghost.2077.xyz/content/images/';
const ghostImagePlaceholderPrefix = '__GHOST_URL__/content/images/';

export function articleImageUrl(url = '') {
	const imagePath = url.startsWith(ghostImagePrefix)
		? url.slice(ghostImagePrefix.length)
		: url.startsWith(ghostImagePlaceholderPrefix)
			? url.slice(ghostImagePlaceholderPrefix.length)
			: undefined;

	// Ghost sometimes supplies a thumbnail URL. Always keep the original as the fallback.
	const original = imagePath?.replace(/^size\/w\d+\/(?:format\/(?:webp|avif)\/)?/, '');
	return original ? mediaPrefix + original : url;
}

export function responsiveImageSrcset(src = '', widths: readonly number[] = ARTICLE_IMAGE_WIDTHS) {
	const url = articleImageUrl(src);
	if (!url.startsWith(mediaPrefix)) return undefined;

	const path = url.slice(mediaPrefix.length);
	if (path.startsWith('size/') || !/^[a-zA-Z0-9._~/-]+\.(?:jpe?g|png|webp)$/i.test(path))
		return undefined;

	return (
		ARTICLE_IMAGE_WIDTHS.filter((width) => widths.includes(width))
			.map((width) => `${mediaPrefix}size/w${width}/format/webp/${path} ${width}w`)
			.join(', ') || undefined
	);
}
