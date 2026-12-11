import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

const libraryBuild = {
  copyPublicDir: false,
  // Keep library CSS readable and avoid platform-specific CSS minifier binaries.
  cssMinify: false,
  lib: {
    entry: fileURLToPath(new URL('./src/components/index.js', import.meta.url)),
    name: 'VueDampFireworks',
    formats: ['es', 'cjs', 'umd'],
    fileName: (format) => ({
      es: 'vue3-damp-fireworks.es.js',
      cjs: 'vue3-damp-fireworks.umd.cjs',
      umd: 'vue3-damp-fireworks.global.js',
    })[format],
  },
  rollupOptions: {
    external: ['vue'],
    output: {
      exports: 'named',
      globals: { vue: 'Vue' },
    },
  },
}

export default defineConfig(({ mode }) => ({
  base: mode === 'demo' ? '/Vue3-damp-fireworks/' : '/',
  resolve: { dedupe: ['vue'] },
  plugins: [vue()],
  build: mode === 'demo'
    ? { outDir: 'dist-demo', cssMinify: false }
    : libraryBuild,
}))
