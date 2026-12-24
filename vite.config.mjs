import { readFileSync } from 'node:fs';

export default {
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
