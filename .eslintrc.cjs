/* eslint-env node */
module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2022: true
  },
  parser: 'vue-eslint-parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parser: '@typescript-eslint/parser'
  },
  extends: ['eslint:recommended', 'plugin:vue/vue3-essential'],
  rules: {
    // 模板使用 unplugin-auto-import 自动导入 vue / vue-router API，交给运行时与 IDE 校验
    'no-undef': 'off',
    'vue/multi-word-component-names': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }]
  },
  ignorePatterns: [
    'node_modules',
    'dist',
    'coverage',
    '.husky',
    'src/auto-imports.d.ts',
    'src/components.d.ts'
  ]
}
