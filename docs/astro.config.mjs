import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const uiSrc = resolve(rootDir, '../src');

export default defineConfig({
  site: 'https://ui.garudabase.dev',
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      dedupe: ['vue', 'reka-ui'],
      alias: {
        '@garudabase/ui': resolve(uiSrc, 'index.ts'),
        '@': uiSrc,
        vue: resolve(rootDir, 'node_modules/vue'),
        'reka-ui': resolve(rootDir, 'node_modules/reka-ui'),
      },
    },
    ssr: {
      noExternal: ['reka-ui'],
    },
    server: {
      fs: {
        allow: [resolve(rootDir, '..')],
      },
    },
  },
});
