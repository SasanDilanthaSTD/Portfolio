import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const codeFiles = ["**/*.{js,mjs,cjs,jsx,ts,tsx}"];

export default defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...nextPlugin.configs["core-web-vitals"],
    files: codeFiles,
  },
  {
    ...reactHooks.configs.flat["recommended-latest"],
    files: codeFiles,
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    "tmp/**",
  ]),
]);
