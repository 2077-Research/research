import { INDEXNOW_WEBHOOK_SECRET } from '$app/env/private';
import { submitIndexNow } from '#lib/server/indexnow';
import { fetchGhostArticles } from '#lib/services/ghost.service';
import { timingSafeEqual } from 'node:crypto';
import { json, type RequestHandler } from '@sveltejs/kit';

type GhostPost = { slug?: string; status?: string };
type GhostWebhookPayload = {
	current?: { post?: GhostPost } | GhostPost;
	previous?: { post?: GhostPost } | GhostPost;
	post?: { current?: GhostPost; previous?: GhostPost } | GhostPost;
};

function secretsMatch(received: string | null, expected: string | undefined) {
	if (!received || !expected) return false;
	const receivedBuffer = Buffer.from(received);
	const expectedBuffer = Buffer.from(expected);
	return (
		receivedBuffer.length === expectedBuffer.length &&
		timingSafeEqual(receivedBuffer, expectedBuffer)
	);
}

function nestedPost(value: GhostWebhookPayload['current'] | GhostWebhookPayload['post']) {
	if (!value) return undefined;
	if ('current' in value && value.current) return value.current;
	if ('post' in value && value.post) return value.post;
	return value as GhostPost;
}

function webhookPosts(payload: GhostWebhookPayload, event: string) {
	const current = nestedPost(payload.post) || nestedPost(payload.current);
	const previous =
		payload.post && 'previous' in payload.post
			? payload.post.previous
			: payload.previous && 'post' in payload.previous
				? payload.previous.post
				: (payload.previous as GhostPost | undefined);
	const published = [current, previous].filter((post): post is GhostPost =>
		Boolean(post?.slug && post.status === 'published')
	);
	if (published.length) return published;

	// Status is present in normal Ghost payloads. Event fallbacks support older payloads
	// without allowing edits to unpublished drafts to leak into search notifications.
	if (event.includes('unpublished') || event.includes('deleted')) {
		return [previous || current].filter((post): post is GhostPost => Boolean(post?.slug));
	}
	if (event.includes('published') && !event.includes('unpublished')) {
		return [current].filter((post): post is GhostPost => Boolean(post?.slug));
	}
	return [];
}

export const POST: RequestHandler = async ({ request, url }) => {
	const authorization = request.headers.get('authorization');
	const receivedSecret = authorization?.startsWith('Bearer ')
		? authorization.slice(7)
		: url.searchParams.get('key');

	if (!INDEXNOW_WEBHOOK_SECRET) {
		return json({ message: 'IndexNow synchronization is not configured' }, { status: 503 });
	}
	if (!secretsMatch(receivedSecret, INDEXNOW_WEBHOOK_SECRET)) {
		return json({ message: 'Unauthorized' }, { status: 401 });
	}

	const baseURL = import.meta.env.VITE_BASE_URL || url.origin;

	try {
		let paths: string[];
		if (url.searchParams.get('action') === 'reindex') {
			const articles = (await fetchGhostArticles(undefined, 1, 'all')) as GhostPost[];
			paths = articles.flatMap((article) =>
				article.slug ? [`/${encodeURIComponent(article.slug)}`] : []
			);
		} else {
			const payload = (await request.json()) as GhostWebhookPayload;
			const event = url.searchParams.get('event') || '';
			paths = webhookPosts(payload, event).map((post) => `/${encodeURIComponent(post.slug!)}`);
		}

		if (!paths.length) return json({ message: 'No article URL found' }, { status: 400 });

		const submitted = await submitIndexNow(baseURL, paths);
		return json({ submitted });
	} catch (error) {
		console.error(
			'IndexNow synchronization failed',
			error instanceof Error ? error.message : error
		);
		return json({ message: 'IndexNow synchronization failed' }, { status: 502 });
	}
};
