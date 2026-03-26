import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import pluginPrettier from "eslint-plugin-prettier/recommended"; // Import the recommended config
import configPrettier from "eslint-config-prettier"; // Import the config that disables conflicting rules

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  configPrettier, // Disable ESLint rules that conflict with Prettier
  pluginPrettier, // Enable eslint-plugin-prettier
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // You might want to add specific rules or overrides here
  // For example, to ensure specific file types are processed by prettier
  {
    files: ["**/*.{js,jsx,ts,tsx,mjs,cjs}"],
    rules: {
      "prettier/prettier": "error",
    },
  },
  // Override for tailwind.config.ts to allow require() for plugins
  {
    files: ["tailwind.config.ts"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]);

export default eslintConfig;
