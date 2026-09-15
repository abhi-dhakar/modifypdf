import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals"),

  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "node_modules/**",
      "public/**",
      "check-redirect.js",
      "empty-module.js",
    ],
  },

  {
    rules: {
      "react/no-unescaped-entities": "off",
      // Catch leftover debug statements
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",

      // Prevent accidental var usage
      "no-var": "error",
    },
  },
];

export default eslintConfig;

