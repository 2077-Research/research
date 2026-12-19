export const INDEXNOW_KEY = '2784d19fa1c5aa1aecbae6e494ecc3fc';
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

export function buildIndexNowPayload(baseURL: string | URL, candidates: string[]) {
	const base = new URL(baseURL);
	const urlList = [
		...new Set(
			candidates
				.map((candidate) => new URL(candidate, base))
				.filter((candidate) => candidate.origin === base.origin)
				.map((candidate) => candidate.href)
		)
	];

	return {
		host: base.host,
		key: INDEXNOW_KEY,
		keyLocation: new URL(`/${INDEXNOW_KEY}.txt`, base).href,
		urlList
	};
}

export async function submitIndexNow(
	baseURL: string | URL,
	candidates: string[],
	fetchImplementation: typeof fetch = fetch
) {
	const payload = buildIndexNowPayload(baseURL, candidates);
	if (!payload.urlList.length) throw new Error('No same-origin URLs to submit');

	const response = await fetchImplementation(INDEXNOW_ENDPOINT, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
		body: JSON.stringify(payload)
	});

	if (!response.ok) {
		throw new Error(`IndexNow rejected the submission with HTTP ${response.status}`);
	}

	return payload.urlList.length;
}
