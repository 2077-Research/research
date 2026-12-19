import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	PUBLIC_GHOST_URL: { public: true, schema: optional },
	PUBLIC_GHOST_KEY: { public: true, schema: optional },
	ALGOLIA_APP_ID: { schema: optional },
	ALGOLIA_ADMIN_KEY: { schema: optional },
	ALGOLIA_INDEX_NAME: { schema: optional },
	ALGOLIA_WEBHOOK_SECRET: { schema: optional },
	INDEXNOW_WEBHOOK_SECRET: { schema: optional }
});
