const desktop = process.env.LHCI_DESKTOP === '1';

module.exports = {
	ci: {
		collect: {
			url: [
				'https://research.2077.xyz/',
				'https://research.2077.xyz/reports',
				'https://research.2077.xyz/collision-the-architecture-that-creates-onchain-nasdaq'
			],
			numberOfRuns: Number(process.env.LHCI_RUNS ?? 2),
			settings: desktop
				? { preset: 'desktop' }
				: {
						formFactor: 'mobile',
						screenEmulation: {
							mobile: true,
							width: 390,
							height: 844,
							deviceScaleFactor: 2,
							disabled: false
						}
					}
		},
		assert: {
			assertions: {
				'categories:performance': ['warn', { minScore: 0.8, aggregationMethod: 'median' }],
				'categories:accessibility': ['error', { minScore: 0.95, aggregationMethod: 'median' }],
				'categories:best-practices': ['error', { minScore: 0.95, aggregationMethod: 'median' }],
				'categories:seo': ['error', { minScore: 0.95, aggregationMethod: 'median' }],
				'cumulative-layout-shift': ['error', { maxNumericValue: 0.1, aggregationMethod: 'median' }],
				'largest-contentful-paint': [
					'warn',
					{ maxNumericValue: 3000, aggregationMethod: 'median' }
				],
				'total-blocking-time': ['warn', { maxNumericValue: 300, aggregationMethod: 'median' }],
				'resource-summary:image:size': ['warn', { maxNumericValue: 1500000 }],
				'resource-summary:script:size': ['warn', { maxNumericValue: 700000 }],
				'resource-summary:font:size': ['warn', { maxNumericValue: 300000 }],
				'resource-summary:total:size': ['warn', { maxNumericValue: 3000000 }]
			}
		},
		upload: {
			target: 'filesystem',
			outputDir: desktop ? '.lighthouseci/desktop' : '.lighthouseci/mobile'
		}
	}
};
