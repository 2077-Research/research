import { PUBLIC_GHOST_URL } from '$app/env/public';
import { json } from '@sveltejs/kit';

async function contentIsHealthy() {
	if (!PUBLIC_GHOST_URL) return false;

	try {
		const healthUrl = new URL('/ghost/api/admin/site/', PUBLIC_GHOST_URL);
		const response = await fetch(healthUrl, {
			headers: { 'user-agent': '2077-research-healthcheck' },
			signal: AbortSignal.timeout(5_000)
		});

		return response.ok;
	} catch {
		return false;
	}
}

export async function GET() {
	const content = await contentIsHealthy();

	return json(
		{
			status: content ? 'ok' : 'degraded',
			services: { frontend: 'ok', content: content ? 'ok' : 'unavailable' }
		},
		{ status: content ? 200 : 503 }
	);
}

export async function HEAD() {
	return new Response(null, { status: (await contentIsHealthy()) ? 200 : 503 });
}
