import type { Handle } from '@sveltejs/kit/hooks';

const securityHeaders = {
	'Permissions-Policy': 'camera=(), geolocation=(), microphone=(), payment=(), usb=()',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'SAMEORIGIN'
} as const;

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event, {
		// On the homepage, let the hero start before hydration competes for bandwidth.
		preload: ({ type }) => type === 'css' || (type === 'js' && event.route.id !== '/')
	});

	for (const [name, value] of Object.entries(securityHeaders)) {
		response.headers.set(name, value);
	}

	return response;
};
