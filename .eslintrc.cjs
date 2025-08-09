/* eslint-env node */
module.exports = {
  root: true,
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/eslint-config-prettier'
  ],
  parserOptions: {
    ecmaVersion: 'latest'
  },
  env: {
    'vue/setup-compiler-macros': true,
    node: true,
    browser: true
  },
  overrides: [
    {
      files: ['tests/**/*.js'],
      env: {
        jest: true,
        'vitest-globals/env': true
      }
    }
  ]
};
