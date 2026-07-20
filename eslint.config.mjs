import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
    "public/**",
  ]),

  {
    rules: {
      // Catch leftover debug statements
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",

      // Catch dead code
      "no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],

      // Prevent accidental var usage
      "no-var": "error",

      // Prefer const
      "prefer-const": "warn",
    },
  },
]);

export default eslintConfig;
