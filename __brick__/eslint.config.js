// @ts-check
const eslint = require("@eslint/js");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
const prettierRecommended = require("eslint-plugin-prettier/recommended");
const simpleImportSort = require("eslint-plugin-simple-import-sort");

module.exports = tseslint.config(
  {
    ignores: ["projects/**/*", "dist", ".angular", ".vscode", ".idea"],
  },
  {
    files: ["src/**/*.ts"],
    plugins: { "simple-import-sort": simpleImportSort },
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
      prettierRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "no-console": "error",
      "max-lines-per-function": ["error", { max: 40 }],
      "max-lines": ["error", { max: 150 }],
      "@angular-eslint/directive-selector": [
        "error",
        { type: "attribute", prefix: "lib", style: "camelCase" },
      ],
      "@angular-eslint/component-selector": [
        "error",
        { type: "element", prefix: "lib", style: "kebab-case" },
      ],
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  {
    files: ["src/**/*.html"],
    extends: [...angular.configs.templateRecommended],
  }
);
