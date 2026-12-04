import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	PUBLIC_GHOST_URL: { public: true, schema: optional },
	PUBLIC_GHOST_KEY: { public: true, schema: optional }
});
