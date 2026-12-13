import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const path of [
	'/',
	'/reports',
	'/about',
	'/collision-the-architecture-that-creates-onchain-nasdaq'
]) {
	test(`${path} has no serious WCAG violations`, async ({ page }) => {
		await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
		await page.goto(path, { waitUntil: 'networkidle' });

		const results = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
			.analyze();
		const seriousViolations = results.violations.filter((violation) =>
			['serious', 'critical'].includes(violation.impact ?? '')
		);

		expect(seriousViolations).toEqual([]);
	});
}
