import { defineConfig, globalIgnores } from 'eslint/config'
import js from '@eslint/js'
import tseslint from 'typescript-eslint'

import stylistic from '@stylistic/eslint-plugin'
import stylisticTs from '@stylistic/eslint-plugin-ts'

import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

import globals from 'globals'


export default [
  ...defineConfig([
    globalIgnores(['dist']),
    {
      files: ['**/*.{ts,tsx}'],
      extends: [
        js.configs.recommended,
        tseslint.configs.recommended,
        reactHooks.configs.flat.recommended,
        reactRefresh.configs.vite
      ],
      languageOptions: {
        globals: globals.browser
      }
    }
  ]),

  {
    files: ['**/*.{js,mjs,cjs,ts,mts,jsx,tsx}'],
    plugins: {
      '@stylistic': stylistic,
      '@stylistic/ts': stylisticTs
    },
    rules: {
      // linting
      'no-unused-vars': ['error', {
        argsIgnorePattern: '^_'
      }],
      'no-useless-rename': ['error'],
      'sort-imports': ['error', { allowSeparatedGroups: true }],

      // styling
      '@stylistic/arrow-parens': ['error', 'as-needed', {
        requireForBlockBody: true
      }],
      '@stylistic/brace-style': ['error', '1tbs'],
      '@stylistic/comma-dangle': ['error', 'never'],
      '@stylistic/indent': ['error', 2],
      '@stylistic/max-len': ['error', {
        code: 70,
        comments: 80,
        ignoreStrings: true,
        ignoreUrls: true,
        ignoreTrailingComments: true
      }],
      '@stylistic/max-statements-per-line': ['error', { max: 1 }],
      '@stylistic/no-multiple-empty-lines': ['error', { max: 2, maxEOF: 1 }],
      '@stylistic/object-curly-newline': ['error', {
        consistent: true,
        minProperties: 3,
        multiline: true
      }],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/operator-linebreak': ['error', 'after'],
      '@stylistic/quote-props': ['error', 'consistent-as-needed'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'never']
    }
  }
]
