import fs from 'fs'
import { resolve, join } from 'path'
import { defineConfig } from 'vite'

const cleanUrls = () => ({
  name: 'clean-urls',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url) {
        // Parse URL to ignore query params and hashes
        const url = new URL(req.url, 'http://localhost');
        const pathname = url.pathname;

        if (!pathname.includes('.') && !pathname.endsWith('/')) {
          const filePath = join(__dirname, pathname + '.html');
          const indexPath = join(__dirname, pathname, 'index.html');

          if (fs.existsSync(filePath)) {
            req.url = pathname + '.html' + url.search;
          } else if (fs.existsSync(indexPath)) {
            // Redirect to path/ to allow Vite directory index resolution
            res.writeHead(301, { Location: pathname + '/' + url.search });
            res.end();
            return;
          }
        }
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
        ratecard: resolve(__dirname, 'viralgroup/ratecard/index.html'),
        proposal: resolve(__dirname, 'viralgroup/proposal/index.html'),
        corporate: resolve(__dirname, 'viralgroup/corporate/index.html'),
        website: resolve(__dirname, 'viralgroup/website/index.html'),
        private26: resolve(__dirname, 'viralgroup/private26/index.html'),
        notfound: resolve(__dirname, '404.html')
      }
    }
  }
})
