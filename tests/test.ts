import { expect, test } from '@playwright/test';

test('public pages expose their primary content', async ({ page }) => {
	for (const [path, heading] of [
		['/', /crypto research/i],
		['/privacy-notice', /privacy and cookie notice/i],
		['/terms', /terms of use/i],
		['/security', /report a security issue/i]
	] as const) {
		const response = await page.goto(path);
		expect(response?.status()).toBe(200);
		await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
		await expect(page.locator('main')).toHaveCount(1);
	}
});

test('privacy notice can be closed and stays closed', async ({ page }) => {
	await page.goto('/');
	const close = page.getByRole('button', {
		name: 'Close privacy choices and reject optional analytics'
	});
	await expect(close).toBeVisible();
	await expect(page.locator('script[data-sdkn^="@vercel/analytics"]')).toHaveCount(1);
	await expect(page.locator('script#google-analytics')).toHaveCount(0);
	await close.click();
	await expect(close).toBeHidden();
	await page.reload();
	await expect(close).toBeHidden();
	expect(await page.evaluate(() => localStorage.getItem('2077-cookie-consent'))).toBe('rejected');
});

test('light mode uses a light hero and readable navigation', async ({ page }) => {
	await page.addInitScript(() => {
		localStorage.setItem('2077-cookie-consent', 'rejected');
		localStorage.setItem('2077-reading-theme', 'white');
	});
	await page.goto('/');

	await expect(page.locator('html')).toHaveAttribute('data-reading-theme', 'white');
	await expect(page.getByLabel('Hero')).toHaveCSS('background-color', 'rgb(250, 250, 250)');
	await expect(page.getByRole('heading', { level: 1, name: /crypto research/i })).toHaveCSS(
		'color',
		'rgb(12, 12, 13)'
	);
	await expect(
		page
			.getByRole('navigation', { name: 'Primary navigation' })
			.getByRole('link', { name: 'Research', exact: true })
	).toHaveCSS('color', 'rgb(51, 51, 51)');
});

test('light mode keeps research and about page surfaces readable', async ({ page }) => {
	await page.addInitScript(() => {
		localStorage.setItem('2077-cookie-consent', 'rejected');
		localStorage.setItem('2077-reading-theme', 'white');
	});

	await page.goto('/reports');
	await expect(page.locator('.reports-list')).toHaveCSS('background-color', 'rgb(250, 250, 250)');
	await expect(page.getByRole('heading', { level: 1, name: 'Featured Research' })).toHaveCSS(
		'color',
		'rgb(12, 12, 13)'
	);

	await page.goto('/about');
	await expect(page.locator('.about-overview')).toHaveCSS('background-color', 'rgb(250, 250, 250)');
	await expect(page.getByRole('heading', { level: 1, name: 'About Us' })).toHaveCSS(
		'color',
		'rgb(12, 12, 13)'
	);
});

test('article survives repeat navigation and exposes a revealable table of contents', async ({
	page
}) => {
	test.setTimeout(90_000);
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	const articlePath = '/block-stm_vs_sealevel';
	for (let visit = 0; visit < 2; visit += 1) {
		const response = await page.goto(articlePath, { waitUntil: 'domcontentloaded' });
		expect(response?.status()).toBe(200);
		await expect(page.locator('#article-page article')).toBeVisible();
		await expect(page.locator('#content-container')).not.toBeEmpty();
	}

	await page.reload({ waitUntil: 'domcontentloaded' });
	await expect(page.locator('#article-page article')).toBeVisible();
	await expect(page.locator('#content-container')).not.toBeEmpty();

	const toc = page.locator('aside[aria-label="Table of contents"]');
	const tools = page.getByRole('navigation', { name: 'Article tools' });
	await expect(toc).toBeVisible();
	await expect(tools).toBeVisible();
	await expect(
		tools.getByRole('button', { name: 'Share this article' }).locator('svg')
	).toHaveClass(/lucide-share-2/);
	const tocBox = await toc.boundingBox();
	const toolsBox = await tools.boundingBox();
	const contentBox = await page.locator('#content-container').boundingBox();
	const viewportCenter = (page.viewportSize()?.width ?? 0) / 2;
	expect(tocBox?.x).toBeGreaterThan((page.viewportSize()?.width ?? 0) / 2);
	expect(tocBox?.y).toBeGreaterThan((toolsBox?.y ?? 0) + (toolsBox?.height ?? 0));
	expect(
		Math.abs((contentBox?.x ?? 0) + (contentBox?.width ?? 0) / 2 - viewportCenter)
	).toBeLessThan(2);
	await expect(toc.locator('a').first()).toHaveAttribute('href', /^#/);
	const firstLabel = toc.locator('.toc-label').first();
	await expect(firstLabel).toHaveCSS('opacity', '0');
	const activeLink = toc.locator('.toc-link[aria-current="location"]');
	await expect(activeLink).toHaveCount(1);
	expect(
		await activeLink.evaluate((link) => getComputedStyle(link, '::before').boxShadow)
	).not.toBe('none');
	const firstTwoTops = await toc
		.locator('.toc-link')
		.evaluateAll((links) => links.slice(0, 2).map((link) => link.getBoundingClientRect().top));
	expect(firstTwoTops[1] - firstTwoTops[0]).toBeLessThanOrEqual(8);
	const collapsedPanelBox = await toc.locator('.desktop-toc-panel').boundingBox();
	await toc.hover();
	await expect(firstLabel).toHaveCSS('opacity', '1');
	const expandedPanelBox = await toc.locator('.desktop-toc-panel').boundingBox();
	expect((collapsedPanelBox?.y ?? 0) - (expandedPanelBox?.y ?? 0)).toBeGreaterThanOrEqual(22);
	expect(expandedPanelBox?.width).toBeGreaterThan(collapsedPanelBox?.width ?? 0);
	expect(
		await toc
			.locator('.desktop-toc-panel')
			.evaluate((panel) => getComputedStyle(panel).borderTopColor)
	).not.toBe('rgba(0, 0, 0, 0)');

	await expect(toc.locator('.toc-link').first()).toBeVisible();
	expect((await toc.locator('.toc-link').first().boundingBox())?.height).toBeGreaterThanOrEqual(24);
	const navThemeToggle = page.getByRole('button', { name: 'Switch to light mode' });
	await navThemeToggle.click();
	expect(await page.locator('html').getAttribute('data-reading-theme')).toBe('white');
	await expect(page.locator('#article-page')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	await expect(page.locator('#content-container code:not(pre > code)').first()).toHaveCSS(
		'background-color',
		'rgb(232, 237, 242)'
	);
	await expect(page.locator('#content-container .code-toolbar').first()).toHaveCSS(
		'background-color',
		'rgb(246, 248, 250)'
	);
	await expect(page.locator('#content-container img:not([data-theme-image])').first()).toHaveCSS(
		'filter',
		'none'
	);
	await expect(page.locator('#content-container img').first()).toHaveCSS('border-top-width', '1px');
	await expect(page.locator('#content-container img[src*="35_pn7auw"]').first()).toHaveCSS(
		'filter',
		'none'
	);
	await expect(tools).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.94)');
	await expect(page.locator('.scroll-top-button')).toHaveCSS(
		'background-color',
		'rgba(255, 255, 255, 0.94)'
	);
	await page.getByRole('button', { name: 'Switch to dark mode' }).click();
	expect(await page.locator('html').getAttribute('data-reading-theme')).toBe('default');

	const customize = tools.getByRole('button', { name: 'Customize text size, font, and theme' });
	await customize.click();
	await page.getByRole('button', { name: 'Use light reading theme' }).click();
	expect(await page.locator('html').getAttribute('data-reading-theme')).toBe('white');
	await expect(page.locator('#article-page')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	expect(await page.evaluate(() => localStorage.getItem('2077-reading-theme'))).toBe('white');

	await page.reload({ waitUntil: 'domcontentloaded' });
	await expect(page.locator('#article-page article')).toBeVisible();
	await expect(page.locator('#content-container')).not.toBeEmpty();
	expect(await page.locator('html').getAttribute('data-reading-theme')).toBe('white');
});

test('interactive controls have accessible names', async ({ page }) => {
	await page.goto('/');
	const buttons = page.getByRole('button');
	for (let index = 0; index < (await buttons.count()); index += 1) {
		await expect(buttons.nth(index)).toHaveAccessibleName(/\S/);
	}
});

test('article overlays dismiss and remain inside the viewport', async ({ page }) => {
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	await page.goto('/erc-7699-erc-20-with-transfer-reference-extension', {
		waitUntil: 'domcontentloaded'
	});
	await page.waitForLoadState('networkidle');

	const summary = page.getByRole('button', { name: 'AI Summary' });
	await expect(summary).toBeEnabled();
	await summary.click();
	await expect(page.getByRole('button', { name: 'Close summary' })).toBeVisible();
	await page.mouse.click(8, 300);
	await expect(page).not.toHaveURL(/summary=true/);
	const summaryPanel = page.locator('.summary-panel');
	await expect
		.poll(async () => (await summaryPanel.boundingBox())?.x ?? 0)
		.toBeGreaterThanOrEqual(page.viewportSize()?.width ?? 0);

	const share = page.getByRole('button', { name: 'Share article', exact: true });
	await share.click();
	const dropdown = page.locator('.share-dropdown');
	await expect(dropdown).toBeVisible();
	const box = await dropdown.boundingBox();
	const viewportWidth = page.viewportSize()?.width ?? 0;
	expect(box?.x).toBeGreaterThanOrEqual(0);
	expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(viewportWidth);
});

test('article reader is mobile-native and offers selection deep links', async ({
	context,
	page
}) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	await page.goto('/collision-the-architecture-that-creates-onchain-nasdaq', {
		waitUntil: 'domcontentloaded'
	});
	await page.waitForLoadState('networkidle');

	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		)
	).toBe(0);
	await expect(page.locator('.block-permalink')).toHaveCount(0);
	await expect(page.locator('details.toc-panel')).toHaveCSS('position', 'static');

	await page.evaluate(() => {
		const paragraph = document.querySelector('#content-container p');
		if (!paragraph) throw new Error('Article paragraph unavailable');
		const range = document.createRange();
		range.selectNodeContents(paragraph);
		const selection = window.getSelection();
		selection?.removeAllRanges();
		selection?.addRange(range);
		document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
	});
	const selectionLink = page.locator('.selection-link-action');
	await expect(selectionLink).toHaveAccessibleName('Copy link to selection');
	await selectionLink.click();
	await expect(selectionLink).toHaveText(/link copied/i);
	expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('#:~:text=');

	await page.evaluate(() => scrollTo(0, 1800));
	const tocBox = await page.locator('details.toc-panel').boundingBox();
	expect(tocBox ? tocBox.y + tocBox.height : null).toBeLessThan(0);
});

test('desktop footnote references expose an accessible hover preview', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	await page.goto('/collision-the-architecture-that-creates-onchain-nasdaq', {
		waitUntil: 'domcontentloaded'
	});
	await page.waitForLoadState('networkidle');

	const reference = page.locator('a[role="doc-noteref"]').first();
	await reference.scrollIntoViewIfNeeded();
	await reference.hover();
	const preview = page.locator('#footnote-preview');
	await expect(preview).toBeVisible();
	await expect(preview).toContainText('Even at the logical extreme');
	await expect(reference).toHaveAttribute('aria-describedby', 'footnote-preview');

	await page.mouse.move(0, 0);
	await expect(preview).toBeHidden();
});

test('mobile footnote references open a dismissible bottom sheet', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	await page.goto('/collision-the-architecture-that-creates-onchain-nasdaq', {
		waitUntil: 'networkidle'
	});

	const reference = page.locator('a[role="doc-noteref"]').first();
	await reference.scrollIntoViewIfNeeded();
	await reference.click();

	const preview = page.locator('#footnote-preview');
	await expect(preview).toBeVisible();
	await expect(preview).toContainText('Even at the logical extreme');
	await expect(preview.getByRole('link', { name: 'Read in context' })).toBeVisible();
	await preview.getByRole('button', { name: 'Close footnote preview' }).click();
	await expect(preview).toBeHidden();
});

test('mobile navigation and sharing open above the page in light mode', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.addInitScript(() => {
		localStorage.setItem('2077-reading-theme', 'white');
		localStorage.setItem('2077-cookie-consent', 'rejected');
	});
	await page.goto('/collision-the-architecture-that-creates-onchain-nasdaq');
	for (const [trigger, name] of [
		['Open navigation menu', 'Navigation menu'],
		['Share article', 'Share this article']
	]) {
		await page.getByRole('button', { name: trigger, exact: true }).click();
		const dialog = page.getByRole('dialog', { name });
		await expect(dialog).toBeVisible();
		expect(await dialog.evaluate((el) => el.matches(':modal'))).toBe(true);
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	}
});

test('library categories stay out of grid layout and reveal on focus or hover', async ({
	page
}) => {
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	await page.goto('/reports', { waitUntil: 'domcontentloaded' });
	await expect(page.getByRole('button', { name: /List View|Grid View/ })).toHaveCount(0);
	const cards = page.locator('.reports-list .article-tile');
	const category = cards.first().getByRole('link', { name: /^View all / });
	await expect(category).toHaveCSS('opacity', '0');
	await category.focus();
	await expect(category).toHaveCSS('opacity', '1');
	await category.blur();
	await cards.first().hover();
	await expect(category).toHaveCSS('opacity', '1');
	const tops = await cards
		.locator('img')
		.evaluateAll((images) =>
			images.slice(0, 3).map((image) => image.parentElement!.getBoundingClientRect().top)
		);
	expect(tops).toHaveLength(3);
	expect(new Set(tops).size).toBe(1);
});

test('testimonials advance on a neighboring card hover and support the previous arrow', async ({
	page
}) => {
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	await page.goto('/', { waitUntil: 'domcontentloaded' });
	const carousel = page.getByRole('group', { name: 'Testimonials' });
	const link = carousel.getByLabel('Tweet link');
	await carousel.scrollIntoViewIfNeeded();
	const original = await link.getAttribute('href');
	const box = await link.boundingBox();
	await page.mouse.move(box!.x + box!.width + 110, box!.y + box!.height / 2);
	await expect(link).not.toHaveAttribute('href', original!);
	await carousel.getByRole('button', { name: 'Previous slide' }).click();
	await expect(link).toHaveAttribute('href', original!);
});

test('featured captions stay below the cover without a hover', async ({ page }) => {
	await page.goto('/');
	const card = page.getByRole('group', { name: /^Featured article:/ }).first();
	await expect(card.getByRole('heading')).toBeVisible();
	await expect(
		page.locator('footer').getByRole('button', { name: 'Cookie settings' })
	).toBeVisible();
	await expect(page.locator('footer').getByLabel('2077 Research home')).toHaveCount(0);

	for (const width of [1440, 390]) {
		await page.setViewportSize({ width, height: 900 });
		await expect(card.locator('.featured-summary')).toBeVisible();
		expect(
			await card.evaluate((el) => {
				const cover = el.querySelector('img')!.getBoundingClientRect();
				const title = el.querySelector('h3')!.getBoundingClientRect();
				const summary = el.querySelector('.featured-summary')!.getBoundingClientRect();
				return (
					Math.min(title.top, summary.top) >= cover.bottom &&
					summary.bottom <= el.getBoundingClientRect().bottom
				);
			})
		).toBe(true);
	}
});

for (const path of ['/', '/reports']) {
	test(`featured card opens from the summary on ${path}`, async ({ page }) => {
		await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
		await page.goto(path);
		const card = page.getByRole('group', { name: /^Featured article:/ }).first();
		const article = await card.getByRole('heading').getByRole('link').getAttribute('href');
		const summary = card.locator('.featured-summary');
		await summary.evaluate((el) => el.scrollIntoView({ block: 'center' }));
		const box = (await summary.boundingBox())!;
		await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
		await expect(page).toHaveURL(article!);
	});
}

test('the theme switch works before the app bundle arrives', async ({ page }) => {
	await page.route('**/_app/immutable/**/*.js', (route) => route.abort());
	await page.goto('/');
	await page.getByRole('button', { name: 'Switch to light mode' }).click();
	await expect(page.locator('html')).toHaveAttribute('data-reading-theme', 'white');
	await page.reload();
	await page.getByRole('button', { name: 'Switch to dark mode' }).click();
	await expect(page.locator('html')).toHaveAttribute('data-reading-theme', 'default');
});

test('mobile loads both heroes before switching and keeps their dimensions', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.addInitScript(() => localStorage.setItem('2077-cookie-consent', 'rejected'));
	const images: string[] = [];
	page.on('request', (request) => {
		const path = new URL(request.url()).pathname;
		if (/\/(hero\.|HAND_ELEMENT|research-hands-)/.test(path)) images.push(path);
	});
	await page.goto('/');
	const hands = page.locator('.hero-hand');
	const box = await hands.boundingBox();
	expect(box?.height).toBeGreaterThan(300);
	const expected = [
		'/hero.mobile.avif',
		'/research-hands-dark-mobile.avif',
		'/research-hands-light-mobile.avif'
	];
	expect(images.sort()).toEqual(expected);

	await page.getByRole('button', { name: 'Switch to light mode' }).click();
	await expect(hands).toHaveCSS('background-image', /research-hands-light-mobile/);
	expect(await hands.boundingBox()).toEqual(box);

	expect(images.sort()).toEqual(expected);
	images.length = 0;
	await page.reload();
	expect(images.sort()).toEqual(expected);
	await page.getByRole('button', { name: 'Switch to dark mode' }).click();
	await expect(hands).toHaveCSS('background-image', /research-hands-dark-mobile/);
	expect(await hands.boundingBox()).toEqual(box);
});
