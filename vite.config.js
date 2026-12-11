import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    dedupe: ['vue']
  },
  plugins: [vue()],
  build: {
    // Keep library CSS readable and avoid platform-specific CSS minifier binaries.
    cssMinify: false,
    lib: {
      entry: fileURLToPath(new URL('./src/components/index.js', import.meta.url)),
      name: 'VueDampFireworks',
      fileName: (format) => `vue3-damp-fireworks.${format}.${format === 'umd' ? 'cjs' : 'js'}`
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue'
        }
      }
    }
  }
})
