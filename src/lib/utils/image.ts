export const ARTICLE_IMAGE_WIDTHS = [320, 480, 640, 960, 1280] as const;
export const ARTICLE_IMAGE_SIZES = '(min-width: 1024px) 632px, calc(100vw - 32px)';
export const FEATURE_IMAGE_SIZES = '(min-width: 1280px) 1216px, calc(100vw - 32px)';
export const CARD_IMAGE_SIZES =
	'(min-width: 1024px) calc((100vw - 80px) / 3), (min-width: 768px) calc((100vw - 56px) / 2), calc(100vw - 32px)';

const ghostImagePrefix = 'https://ghost.2077.xyz/content/images/';
const ghostImagePlaceholderPrefix = '__GHOST_URL__/content/images/';

export function articleImageUrl(url = '') {
	const imagePath = url.startsWith(ghostImagePrefix)
		? url.slice(ghostImagePrefix.length)
		: url.startsWith(ghostImagePlaceholderPrefix)
			? url.slice(ghostImagePlaceholderPrefix.length)
			: undefined;

	return imagePath ? `/article-media/${imagePath}` : url;
}

export function responsiveImageSrcset(
	src = '',
	widths: readonly number[] = ARTICLE_IMAGE_WIDTHS,
	quality = 82,
	optimize = !import.meta.env.DEV
) {
	const imageUrl = articleImageUrl(src);
	if (!optimize || !imageUrl.startsWith('/')) return undefined;

	return [...new Set(widths)]
		.sort((left, right) => left - right)
		.map(
			(width) =>
				`/_vercel/image?url=${encodeURIComponent(imageUrl)}&w=${width}&q=${quality} ${width}w`
		)
		.join(', ');
}
