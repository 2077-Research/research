import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const safePath = /^[a-zA-Z0-9/_-]+\.[a-zA-Z0-9]+$/;

export const GET: RequestHandler = async ({ fetch, params }) => {
	if (!params.path || !safePath.test(params.path) || params.path.includes('..')) {
		throw error(400, 'Invalid image path');
	}

	const upstream = await fetch(`https://ghost.2077.xyz/content/images/${params.path}`);
	if (!upstream.ok || !upstream.body) throw error(upstream.status, 'Image unavailable');

	return new Response(upstream.body, {
		headers: {
			'content-type': upstream.headers.get('content-type') ?? 'application/octet-stream',
			'cache-control': 'public, max-age=31536000, immutable',
			'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400'
		}
	});
};
