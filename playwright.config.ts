import type { PlaywrightTestConfig } from '@playwright/test';

const externalBaseURL = process.env.PLAYWRIGHT_BASE_URL;

const config: PlaywrightTestConfig = {
	use: {
		baseURL: externalBaseURL || 'http://127.0.0.1:4173',
		trace: 'retain-on-failure'
	},
	webServer: externalBaseURL
		? undefined
		: {
				command: 'pnpm build && pnpm preview --host 127.0.0.1',
				port: 4173,
				reuseExistingServer: !process.env.CI
			},
	testDir: 'tests',
	testMatch: /(.+\.)?(test|spec)\.[jt]s/,
	fullyParallel: true,
	retries: process.env.CI ? 2 : 0,
	projects: [{ name: 'chromium', use: { browserName: 'chromium' } }]
};

export default config;
