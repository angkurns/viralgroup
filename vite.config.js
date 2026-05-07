import { resolve } from 'path'
import { defineConfig } from 'vite'

const cleanUrls = () => ({
  name: 'clean-urls',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && !req.url.includes('.') && !req.url.endsWith('/')) {
        req.url = req.url + '.html';
      }
      next();
    });
  }
});

export default defineConfig({
  plugins: [cleanUrls()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        viralgroup: resolve(__dirname, 'viralgroup/index.html'),
        ratecard: resolve(__dirname, 'viralgroup/ratecard.html'),
        corporate: resolve(__dirname, 'viralgroup/corporate.html'),
        website: resolve(__dirname, 'viralgroup/website.html'),
        private26: resolve(__dirname, 'viralgroup/private26.html'),
        notfound: resolve(__dirname, '404.html')
      }
    }
  }
})
