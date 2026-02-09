import vue from '@vitejs/plugin-vue';
import cssInjectedByJs from 'vite-plugin-css-injected-by-js';
import dts from 'vite-plugin-dts';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue(), dts({ tsconfigPath: './tsconfig.json' }), cssInjectedByJs()],
  build: {
    minify: false,
    lib: {
      entry: './src/index.ts',
      name: 'BaseIcon',
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['vue', 'path', 'fs/promises'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
});
