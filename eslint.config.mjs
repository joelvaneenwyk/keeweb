import prettier from 'eslint-plugin-prettier';
import _import from 'eslint-plugin-import';
//import babel from "eslint-plugin-babel";
import { fixupPluginRules } from '@eslint/compat';
import globals from 'globals';
//import babelParser from "@babel/eslint-parser";
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default [
    ...compat.extends('standard', 'eslint:recommended', 'plugin:prettier/recommended'),
    {
        //plugins: {
        //    prettier,
        //    import: fixupPluginRules(_import),
        //    // babel,
        //},

        languageOptions: {
            globals: {
                ...globals.browser,
                _: true,
                $: true
            },

            //parser: babelParser,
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
    }
];
