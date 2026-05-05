import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        viralgroup: resolve(__dirname, 'viralgroup/index.html'),
        ratecard: resolve(__dirname, 'viralgroup/ratecard.html'),
        corporate: resolve(__dirname, 'viralgroup/corporate.html'),
        private26: resolve(__dirname, 'viralgroup/private26.html'),
        notfound: resolve(__dirname, '404.html')
      }
    }
  }
})
