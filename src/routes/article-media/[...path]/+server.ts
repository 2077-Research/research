import { error } from '@sveltejs/kit';
import { isSafeImagePath } from '#lib/server/image-path';
import { ARTICLE_IMAGE_WIDTHS } from '#lib/utils/image';
import type { RequestHandler } from './$types';

function image(body: BodyInit, type: string) {
	return new Response(body, {
		headers: {
			'content-type': type,
			'cache-control': 'public, max-age=31536000, immutable',
			'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400'
		}
	});
}

export const GET: RequestHandler = async ({ fetch, params }) => {
	const { path } = params;
	if (!isSafeImagePath(path)) throw error(400, 'Invalid image path');

	const variant = /^size\/w(\d+)\/format\/webp\/(.+\.(?:jpe?g|png|webp))$/i.exec(path);
	const original = variant?.[2] ?? path;
	if (
		/^size\//i.test(original) ||
		(variant && !ARTICLE_IMAGE_WIDTHS.some((width) => String(width) === variant[1]))
	) {
		throw error(400, 'Invalid image size');
	}

	try {
		const upstream = await fetch(`https://ghost.2077.xyz/content/images/${original}`, {
			signal: AbortSignal.timeout(variant ? 8000 : 30000)
		});
		const type = upstream.headers.get('content-type');
		if (!upstream.ok || !upstream.body || !type?.startsWith('image/')) {
			await upstream.body?.cancel();
			throw error(upstream.status === 404 ? 404 : 502, 'Image unavailable');
		}
		if (!variant) return image(upstream.body, type);

		// Ghost redirects size requests to the original. Resize once per cached width here.
		const { default: sharp } = await import('sharp');
		const source = sharp(await upstream.arrayBuffer(), { limitInputPixels: 40_000_000 });
		if (((await source.metadata()).pages ?? 1) > 1) throw new Error('Preserve animated original');
		const webp = await source
			.autoOrient()
			.resize({ width: Number(variant[1]), withoutEnlargement: true })
			.webp({ quality: 82 })
			.toBuffer();
		return image(new Uint8Array(webp), 'image/webp');
	} catch (cause) {
		if (!variant) throw cause;
		// Allow a retry on the next visit instead of caching a failed transformation.
		return new Response(null, {
			status: 302,
			headers: { location: `/article-media/${original}`, 'cache-control': 'no-store' }
		});
	}
};
