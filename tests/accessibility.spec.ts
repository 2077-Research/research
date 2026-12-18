import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const path of [
	'/',
	'/reports',
	'/about',
	'/work-with-us',
	'/authors',
	'/authors/2077',
	'/privacy-notice',
	'/block-stm_vs_sealevel',
	'/collision-the-architecture-that-creates-onchain-nasdaq'
]) {
	for (const theme of ['default', 'white']) {
		test(`${path} in ${theme} has no serious WCAG violations`, async ({ page }) => {
			await page.addInitScript(
				({ theme, path }) => {
					localStorage.setItem('2077-reading-theme', theme);
					if (path !== '/') localStorage.setItem('2077-cookie-consent', 'rejected');
				},
				{ theme, path }
			);
			const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
			expect(response?.status()).toBe(200);
			await expect(page.locator('main h1')).toBeVisible();
			if (path === '/block-stm_vs_sealevel')
				await expect(page.locator('.code-toolbar .token').first()).toBeAttached();

			const results = await new AxeBuilder({ page })
				.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
				.analyze();
			const seriousViolations = results.violations.filter((violation) =>
				['serious', 'critical'].includes(violation.impact ?? '')
			);

			expect(seriousViolations).toEqual([]);
		});
	}
}
