import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';

export default defineConfig([
  ...nextVitals,
  {
    plugins: {
      unicorn: eslintPluginUnicorn
    },
    settings: {
      // eslint-plugin-react can't detect the version under ESLint 10.
      react: { version: '18.3' }
    }
  },
  globalIgnores(['.next/**', '.flowbite-react/**', 'next-env.d.ts'])
]);
