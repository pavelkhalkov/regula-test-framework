import js from '@eslint/js';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
  {
    ignores: [
      'node_modules',
      'playwright-report',
      'allure-report',
      'allure-results',
      'test-results',
      'dist',
    ],
  },

  js.configs.recommended,

  {
    files: ['**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  {
    files: ['src/tests/**/*.js', '**/*.spec.js'],
    plugins: {
      playwright,
    },
    rules: {
      ...playwright.configs.recommended.rules,
    },
  },

  prettier,

  {
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
];
