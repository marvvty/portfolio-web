// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const eslintConfigPrettier = require('eslint-config-prettier/flat');

const NO_PARENT_RELATIVE = {
  group: ['../*'],
  message: 'Use a path alias (@layout, @shared, @features), never ../ .',
};

module.exports = defineConfig([
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
      eslintConfigPrettier,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { ignoreRestSiblings: true },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'mk', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'mk', style: 'kebab-case' },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [
      angular.configs.templateRecommended,
      angular.configs.templateAccessibility,
    ],
    rules: {},
  },
  boundaries('src/app/**/*.ts', [NO_PARENT_RELATIVE]),
  boundaries('src/app/shared/**/*.ts', [
    NO_PARENT_RELATIVE,
    {
      group: ['@layout/*', '@features/*'],
      message: 'shared must not depend on layout or features.',
    },
  ]),
  boundaries('src/app/layout/**/*.ts', [
    NO_PARENT_RELATIVE,
    { group: ['@features/*'], message: 'layout must not depend on features.' },
  ]),
]);

function boundaries(files, patterns) {
  return {
    files: [files],
    rules: { 'no-restricted-imports': ['error', { patterns }] },
  };
}
