import { readFileSync } from 'node:fs';

import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const webpack = createRequire(import.meta.url)('./webpack.config.js');

export default {
  root: fileURLToPath(new URL('./src', import.meta.url)),
  build: {
    outDir: webpack.output.path,
    rollupOptions: { output: { entryFileNames: webpack.output.filename } }
  },
  plugins: [{
    name: 'local-api-fixtures',
    configureServer(server) {
      server.middlewares.use('/api', (req, res, next) => {
        const file = req.url.split('?')[0];
        if (!/^\/(companies|orders|users)\.json$/.test(file)) return next();
        res.setHeader('Content-Type', 'application/json');
        res.end(readFileSync(new URL('./data' + file, import.meta.url)));
      });
    }
  }]
};
