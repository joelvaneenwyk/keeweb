import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import babelParser from "@babel/eslint-parser";
import eslintConfigPrettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';

/** @type {import('eslint').Linter.Config[]} */
export default [
    { files: ["**/*.{js,mjs,cjs,ts}"] },
    {
        ignores: ["tmp/", "dist/", "node_modules/", "build/", "**/*.min.{js,cjs,mjs,ts}"]
    },
    { languageOptions: { globals: globals.browser } },
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                _: true,
                $: true
            },

            parser: babelParser,
            ecmaVersion: 2015,
            sourceType: 'module',

            parserOptions: {
                ecmaFeatures: {
                    impliedStrict: true
                }
            }
        },

        rules: {
            semi: ['error', 'always'],
            'one-var': 'off',
            'space-before-function-paren': 'off',
            'no-throw-literal': 'off',

            camelcase: [
                'error',
                {
                    properties: 'always'
                }
            ],

            'no-console': 'error',
            'no-alert': 'error',
            'no-debugger': 'error',
            'prefer-arrow-callback': 'error',
            'object-property-newline': 'off',
            'no-useless-escape': 'off',
            'no-var': 'error',
            'prefer-const': 'error',
            'no-unused-expressions': 'off',
            strict: ['error', 'never'],
            'no-mixed-operators': 'off',
            'prefer-promise-reject-errors': 'off',
            'standard/no-callback-literal': 'off',
            'object-curly-spacing': 'off',
            'quote-props': 'off',
            'no-new-object': 'error',
            'object-shorthand': 'error',
            'no-array-constructor': 'error',
            'array-callback-return': 'error',
            'no-eval': 'error',
            'no-new-func': 'error',
            'prefer-rest-params': 'error',
            'prefer-spread': 'error',
            'no-useless-constructor': 'error',
            'no-dupe-class-members': 'error',
            'no-duplicate-imports': 'error',
            eqeqeq: 'error',
            'no-unneeded-ternary': 'error',
            curly: 'error',
            //"prettier/prettier": "error",
            'no-empty': 'off',

            'no-restricted-syntax': [
                'error',
                {
                    selector: 'ExportDefaultDeclaration',
                    message: 'Prefer named exports'
                }
            ],

            'import/no-webpack-loader-syntax': 'off',
            'import/no-relative-parent-imports': 'error',
            'import/first': 'error',
            'import/no-default-export': 'error',
            //"babel/no-unused-expressions": "error",
            'node/no-callback-literal': 'off'
        }
    },
    pluginJs.configs.recommended,
    ...tseslint.configs.recommended,
    importPlugin.flatConfigs.recommended,
    eslintConfigPrettier
];
