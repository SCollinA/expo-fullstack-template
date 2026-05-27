import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "eslint/config"
import prettier from "eslint-plugin-prettier"
import typescriptEslint from "@typescript-eslint/eslint-plugin"
import tsParser from "@typescript-eslint/parser"
import js from "@eslint/js"
import { FlatCompat } from "@eslint/eslintrc"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import noZodDefaultImport from "./eslint-rules/no-zod-default-import.mjs"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
})

// Static marketing pages run in the browser, so ESLint needs DOM globals there.
const _BROWSER_SCRIPT_GLOBALS = {
  document: "readonly",
  window: "readonly",
  HTMLElement: "readonly",
  HTMLButtonElement: "readonly",
  HTMLAnchorElement: "readonly",
  IntersectionObserver: "readonly",
}

export default defineConfig([
  {
    extends: compat.extends(
      "eslint:recommended",
      "plugin:import/recommended",
      "plugin:prettier/recommended",
      "plugin:@typescript-eslint/eslint-recommended",
    ),

    settings: {
      "import/resolver": {
        typescript: true,
        node: true,
      },
      "import/ignore": ["node_modules"],
    },

    ignores: ["**/dist/**", "**/*.d.ts"],

    plugins: {
      prettier,
      "@typescript-eslint": typescriptEslint,
      "custom-rules": {
        rules: {
          "no-zod-default-import": noZodDefaultImport,
        },
      },
    },

    languageOptions: {
      globals: {
        Atomics: "readonly",
        SharedArrayBuffer: "readonly",
        require: "readonly",
      },

      parser: tsParser,
      ecmaVersion: 2018,
      sourceType: "module",

      parserOptions: {
        project: "./tsconfig.eslint.json",
        tsconfigRootDir: __dirname,
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    rules: {
      "prettier/prettier": "error",
      "prefer-arrow-callback": "error",
      "object-shorthand": "error",
      "no-restricted-globals": [
        "error",
        {
          name: "__dirname",
          message:
            "ESM files should derive a dirname from import.meta.url (see node:url fileURLToPath).",
        },
        {
          name: "__filename",
          message:
            "ESM files should derive a filename from import.meta.url (see node:url fileURLToPath).",
        },
      ],

      "no-unused-vars": [
        "error",
        {
          ignoreRestSiblings: true,
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],

      "no-shadow": [
        "error",
        {
          builtinGlobals: false,
          hoist: "all",
          allow: [],
        },
      ],

      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/index", "**/index.*"],
              message:
                "Avoid importing from index files directly, import from the specific module instead",
            },
            {
              group: ["**/dist/**"],
              message:
                "Avoid importing from dist files directly, import from the specific module instead",
            },
            {
              group: ["zod"],
              importNames: ["default"],
              message:
                'Use named import: import { z } from "zod" instead of default import',
            },
          ],
        },
      ],

      "custom-rules/no-zod-default-import": "error",

      "import/no-named-as-default": "error",
      "import/no-named-as-default-member": "error",
      "import/no-duplicates": "error",
      "import/first": "error",
      "import/no-useless-path-segments": "error",
      "import/no-unused-modules": "error",
      "import/no-cycle": ["error", { ignoreExternal: true }],
      "import/order": "error",
      "import/newline-after-import": "error",
    },
  },
  {
    files: ["**/index.ts", "**/index.tsx", "**/index.js", "**/index.jsx"],
    ignores: ["**/dist/**", "**/*.d.ts"],

    rules: {
      "no-restricted-imports": "off",
    },
  },
  {
    files: ["cloudflare-pages/client/**/*.js"],

    languageOptions: {
      sourceType: "script",
      globals: {
        ..._BROWSER_SCRIPT_GLOBALS,
      },
    },
  },
  {
    extends: compat.extends("plugin:import/typescript"),

    files: ["**/*.ts", "**/*.tsx"],
    ignores: ["**/dist/**", "**/*.d.ts"],

    plugins: {
      prettier,
      "@typescript-eslint": typescriptEslint,
    },

    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.eslint.json", // Adjust path if needed
        tsconfigRootDir: __dirname,
      },
    },

    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],

      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "memberLike",
          modifiers: ["private"],
          format: ["camelCase"],
          leadingUnderscore: "require",
        },
        {
          selector: "memberLike",
          modifiers: ["protected"],
          format: ["camelCase"],
          leadingUnderscore: "require",
        },
      ],

      "@typescript-eslint/explicit-function-return-type": [
        "error",
        {
          allowExpressions: false,
          allowTypedFunctionExpressions: true,
          allowHigherOrderFunctions: false,
          allowDirectConstAssertionInArrowFunctions: false,
          allowIIFEs: false,
        },
      ],

      "no-shadow": "off",
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/explicit-member-accessibility": [
        "error",
        { accessibility: "explicit" },
      ],
      "@typescript-eslint/no-deprecated": "error",

      "no-console": "warn",
    },
  },

  // projects/scripts
  {
    files: ["projects/scripts/**/*.ts", "projects/scripts/**/*.tsx"],
    ignores: ["**/dist/**", "**/*.d.ts"],

    rules: {
      "no-console": "off",
    },
  },

  // projects/client
  // packages/components
  {
    files: [
      "projects/client/**/*.ts",
      "projects/client/**/*.tsx",
      "packages/components/**/*.ts",
      "packages/components/**/*.tsx",
    ],
    ignores: ["**/dist/**", "**/*.d.ts"],

    extends: compat.extends(
      "plugin:react/recommended",
      "plugin:react/jsx-runtime",
      "plugin:testing-library/react",
    ),
    settings: {
      react: {
        version: "19.0.0",
      },
    },

    plugins: {
      react,
      "react-hooks": reactHooks,
    },

    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.property.name='toSorted']",
          message:
            "Avoid Array.prototype.toSorted in React Native runtimes. Use [...arr].sort(...) for compatibility.",
        },
        {
          selector: "CallExpression[callee.property.name='toReversed']",
          message:
            "Avoid Array.prototype.toReversed in React Native runtimes. Use [...arr].reverse() for compatibility.",
        },
        {
          selector: "CallExpression[callee.property.name='toSpliced']",
          message:
            "Avoid Array.prototype.toSpliced in React Native runtimes. Use array spread/slice + splice alternatives for compatibility.",
        },
        {
          selector: "CallExpression[callee.property.name='with']",
          message:
            "Avoid Array.prototype.with in React Native runtimes. Use array copy + index assignment for compatibility.",
        },
      ],
    },
  },
])
