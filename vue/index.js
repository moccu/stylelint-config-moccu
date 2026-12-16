'use strict';

const {rules} = require('../tailwindcss');

const [, {ignoreProperties}] = rules['declaration-property-value-no-unknown'];
const [, {ignoreFunctions}] = rules['function-no-unknown'];

module.exports = {
	extends: [
		'@moccu/stylelint-config/tailwindcss',
		'stylelint-config-html/vue'
	],
	rules: {
		'declaration-property-value-no-unknown': [
			true,
			{
				ignoreProperties: {
					'/.+/': [
						...ignoreProperties['/.+/'],
						'/v-bind\\(/'
					]
				}
			}
		],
		'function-no-unknown': [
			true,
			{
				ignoreFunctions: [
					...ignoreFunctions,
					'v-bind'
				]
			}
		],
		// CSS Modules: `composes`, `:export`
		'property-no-unknown': [
			true,
			{
				ignoreProperties: [
					'composes'
				],
				ignoreSelectors: [
					':export'
				]
			}
		],
		'selector-pseudo-class-no-unknown': [
			true,
			{
				ignorePseudoClasses: [
					'deep',
					'export',
					'global',
					'slotted'
				]
			}
		]
	}
};
