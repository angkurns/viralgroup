import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        viralgroup: resolve(__dirname, 'viralgroup/index.html'),
        notfound: resolve(__dirname, '404.html')
      }
    }
  }
})
