import {
	ALGOLIA_ADMIN_KEY,
	ALGOLIA_APP_ID,
	ALGOLIA_INDEX_NAME,
	ALGOLIA_WEBHOOK_SECRET
} from '$app/env/private';
import { ghostAPI } from '#lib/utils/ghost';
import { algoliasearch } from 'algoliasearch';
import { timingSafeEqual } from 'node:crypto';
import { json, type RequestHandler } from '@sveltejs/kit';

type GhostPost = {
	id?: string;
	title?: string;
	slug?: string;
	html?: string;
	excerpt?: string;
	plaintext?: string;
	created_at?: string;
	updated_at?: string;
	published_at?: string;
	tags?: Array<{ id?: string; name?: string; slug?: string }>;
	authors?: Array<{ name?: string; slug?: string }>;
};

type GhostWebhookPayload = {
	event?: string;
	current?: { post?: GhostPost } | GhostPost;
	previous?: { post?: GhostPost } | GhostPost;
	post?: { current?: GhostPost; previous?: GhostPost } | GhostPost;
};

const indexName = ALGOLIA_INDEX_NAME || 'ghost-cms-articles';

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

function previousPost(payload: GhostWebhookPayload) {
	if (payload.post && 'previous' in payload.post) return payload.post.previous;
	if (payload.previous && 'post' in payload.previous) return payload.previous.post;
	return payload.previous as GhostPost | undefined;
}

function toSearchRecord(post: GhostPost) {
	return {
		objectID: post.id,
		title: post.title,
		slug: post.slug,
		html: post.html,
		excerpt: post.excerpt,
		content: post.plaintext,
		tags: (post.tags || []).map((tag) => ({ id: tag.id, name: tag.name, slug: tag.slug })),
		authors: (post.authors || []).map((author) => ({ name: author.name, slug: author.slug })),
		created_at: post.created_at,
		updated_at: post.updated_at,
		published_at: post.published_at
	};
}

export const POST: RequestHandler = async ({ request, url }) => {
	const authorization = request.headers.get('authorization');
	const receivedSecret = authorization?.startsWith('Bearer ')
		? authorization.slice(7)
		: url.searchParams.get('key');

	if (!secretsMatch(receivedSecret, ALGOLIA_WEBHOOK_SECRET)) {
		return json({ message: 'Unauthorized' }, { status: 401 });
	}

	if (!ALGOLIA_APP_ID || !ALGOLIA_ADMIN_KEY || !ghostAPI) {
		return json({ message: 'Search synchronization is not configured' }, { status: 503 });
	}

	const client = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_ADMIN_KEY);
	const action = url.searchParams.get('action');

	try {
		if (action === 'reindex') {
			const posts = (await ghostAPI.posts.browse({
				limit: 'all',
				include: ['authors', 'tags']
			})) as GhostPost[];
			await client.saveObjects({ indexName, objects: posts.map(toSearchRecord) });
			return json({ indexed: posts.length });
		}

		const payload = (await request.json()) as GhostWebhookPayload;
		const event = url.searchParams.get('event') || payload.event || '';
		const current = nestedPost(payload.post) || nestedPost(payload.current);
		const previous = previousPost(payload);
		const post = current || previous;

		if (!post?.id) return json({ message: 'Invalid Ghost webhook payload' }, { status: 400 });

		if (action === 'delete' || event.includes('deleted') || event.includes('unpublished')) {
			await client.deleteObject({ indexName, objectID: post.id });
			return json({ removed: post.id });
		}

		const fullPost = (await ghostAPI.posts.read(post.slug ? { slug: post.slug } : { id: post.id }, {
			include: ['authors', 'tags']
		})) as GhostPost;
		await client.saveObject({ indexName, body: toSearchRecord(fullPost) });
		return json({ indexed: fullPost.id });
	} catch (error) {
		console.error('Search synchronization failed', error instanceof Error ? error.message : error);
		return json({ message: 'Search synchronization failed' }, { status: 500 });
	}
};
