import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintImport from 'eslint-plugin-import'

export default tseslint.config(
  {ignores: ['dist']},
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier: eslintPluginPrettier,
      import: eslintImport,
    },
    // plugins: ['react-refresh', 'import', 'prettier', 'react', '@typescript-eslint'],
    rules: {
      ...reactHooks.configs.recommended.rules,
      'no-console': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'prettier/prettier': ['warn'],
      'react-refresh/only-export-components': ['warn', {allowConstantExport: true}],
      'react-refresh/only-export-components': ['warn', {allowConstantExport: true}],
      'arrow-body-style': ['warn', 'as-needed'],
      'no-empty-function': 'error',
      quotes: ['warn', 'single', {avoidEscape: true}],
      'prefer-const': 'off',
      'no-dupe-keys': 'warn',
      'react/react-in-jsx-scope': ['off'],
      'no-duplicate-imports': ['warn'],
      '@typescript-eslint/no-unused-vars': ['warn'],
      '@typescript-eslint/no-explicit-any': ['error'],
      'valid-typeof': ['error', {requireStringLiterals: true}],
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index']],
          'newlines-between': 'always',
          pathGroups: [
            {
              pattern: '@/**',
              group: 'internal',
              position: 'after',
            },
          ],
          // pathGroupsExcludedImportTypes: ['internal'],
        },
      ],
      'import/no-named-as-default-member': ['off'],
      'import/no-anonymous-default-export': [
        'error',
        {
          allowArray: false,
          allowArrowFunction: false,
          allowAnonymousClass: false,
          allowAnonymousFunction: false,
          allowCallExpression: true,
          allowNew: false,
          allowLiteral: false,
          allowObject: false,
        },
      ],
    },
  },
)
