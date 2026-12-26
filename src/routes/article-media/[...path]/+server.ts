import { error } from '@sveltejs/kit';
import { isSafeImagePath } from '#lib/server/image-path';
import { ARTICLE_IMAGE_WIDTHS } from '#lib/utils/image';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ fetch, params }) => {
	const { path } = params;
	if (!isSafeImagePath(path)) throw error(400, 'Invalid image path');

	const variant = /^size\/w(\d+)\/format\/webp\/(.+)$/.exec(path);
	if (
		path.startsWith('size/') &&
		(!variant ||
			variant[2].startsWith('size/') ||
			!ARTICLE_IMAGE_WIDTHS.some((width) => String(width) === variant[1]))
	) {
		throw error(400, 'Invalid image size');
	}

	const upstream = await fetch(`https://ghost.2077.xyz/content/images/${path}`, {
		signal: AbortSignal.timeout(variant ? 8000 : 30000)
	}).catch(() => null);

	const contentType = upstream?.headers.get('content-type');
	if (!upstream?.ok || !upstream.body || !contentType?.startsWith('image/')) {
		await upstream?.body?.cancel();
		if (variant) {
			// Reuse the cached original without permanently caching a failed resize.
			return new Response(null, {
				status: 302,
				headers: { location: `/article-media/${variant[2]}`, 'cache-control': 'no-store' }
			});
		}
		throw error(upstream?.status === 404 ? 404 : 502, 'Image unavailable');
	}

	return new Response(upstream.body, {
		headers: {
			'content-type': contentType,
			'cache-control': 'public, max-age=31536000, immutable',
			'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400'
		}
	});
};
