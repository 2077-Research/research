import { describe, expect, it } from 'vitest';
import { isSafeImagePath } from './image-path';

describe('isSafeImagePath', () => {
	it('accepts nested Ghost image paths with periods in the filename', () => {
		expect(
			isSafeImagePath(
				'2025/03/1.Starknet_UnlockingBetterPerformanceWithCairo-NativeExecutionFig1.webp'
			)
		).toBe(true);
	});

	it.each([
		undefined,
		'',
		'/2025/03/image.webp',
		'2025/03/image.webp/',
		'2025/../secrets.txt',
		'2025/%2e%2e/secrets.txt',
		'2025/03/image',
		'2025/03/image.webp?download=1'
	])('rejects unsafe or invalid path %s', (path) => {
		expect(isSafeImagePath(path)).toBe(false);
	});
});
