import js from '@eslint/js'
import reactPlugin from 'eslint-plugin-react'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'
import importPlugin from 'eslint-plugin-import'
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y'
import { FlatCompat } from '@eslint/eslintrc'

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
})

export default [
  js.configs.recommended,

    // 🔥 AIRBNB (bản cũ nhưng dùng được trong Flat Config)
  ...compat.extends(
    'airbnb',
    'airbnb/hooks',
    'airbnb-typescript',
  ),

  ...tseslint.configs.recommended,

  {
    files: ['**/*.ts', '**/*.tsx'],

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        sourceType: 'module',
      },
    },

    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      import: importPlugin,
      'jsx-a11y': jsxA11yPlugin,
    },

    settings: {
      react: {
        version: 'detect',
      },
    },

    rules: {
      /* ===== Airbnb relax cho đỡ đau ===== */
      'react/react-in-jsx-scope': 'off',
      'react/function-component-definition': 'off',
      'import/prefer-default-export': 'off',

      /* ===== TypeScript ===== */
      '@typescript-eslint/no-unused-vars': 'warn',

      /* ===== Dev friendly ===== */
      'no-console': 'warn',
    },
  },
]
