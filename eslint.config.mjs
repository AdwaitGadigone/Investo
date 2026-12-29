import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      // Plain quotes and apostrophes in text are fine.
      "react/no-unescaped-entities": "off",
      // Only small logos and icons use <img>, they don't need next/image.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**"]),
]);

export default eslintConfig;
