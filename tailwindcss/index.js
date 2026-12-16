'use strict';

module.exports = {
	extends: 'stylelint-config-recommended',
	rules: {
		'at-rule-no-unknown': [
			true,
			{
				ignoreAtRules: [
					// Tailwind CSS 3 and 4
					'apply',
					'config',
					'layer',
					// Tailwind CSS 4
					'custom-variant',
					'plugin',
					'reference',
					'slot',
					'source',
					'theme',
					'utility',
					'variant',
					// Tailwind CSS 3
					'responsive',
					'screen',
					'tailwind',
					'variants'
				]
			}
		],
		'at-rule-prelude-no-invalid': [
			true,
			{
				ignoreAtRules: [
					'apply'
				]
			}
		],
		'declaration-property-value-no-unknown': [
			true,
			{
				ignoreProperties: {
					// e.g. `--spacing(4)`, `--alpha(…)`, `theme(…)`
					'/.+/': [
						'/--[a-z-]+\\(/',
						'/theme\\(/'
					]
				}
			}
		],
		'function-no-unknown': [
			true,
			{
				ignoreFunctions: [
					'/^--/',
					'theme'
				]
			}
		],
		'media-query-no-invalid': [
			true,
			{
				ignoreFunctions: [
					'screen',
					'theme',
					'--theme'
				]
			}
		],
		'nesting-selector-no-missing-scoping-root': [
			true,
			{
				ignoreAtRules: [
					'custom-variant',
					'utility',
					'variant'
				]
			}
		],
		'no-descending-specificity': null
	}
};
