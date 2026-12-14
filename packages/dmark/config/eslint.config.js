const js = require('@eslint/js');
const globals = require('globals');
const pluginSecurity = require('eslint-plugin-security');

module.exports = [
  {
    ignores: ['node_modules/**', 'coverage/**', 'types/**', 'pnpm-lock.yaml'],
  },
  js.configs.recommended,
  pluginSecurity.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      quotes: ['error', 'single'],
      'eol-last': ['error', 'unix'],
      'comma-dangle': ['error', 'always-multiline'],
      semi: ['error', 'always'],
    },
  },
  {
    files: ['**/*.spec.js'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
];
