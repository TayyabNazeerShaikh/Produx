import { buildApp } from './app';
import { env } from './config/env';
import middie from '@fastify/middie';
import fastifyStatic from '@fastify/static';
import path from 'path';

const start = async () => {
  const app = buildApp();

  try {
    await app.register(middie);

    if (env.NODE_ENV !== 'production') {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use((req, res, next) => {
        if (req.url?.startsWith('/api')) {
          return next();
        }
        vite.middlewares(req, res, next);
      });
    } else {
      app.register(fastifyStatic, {
        root: path.join(__dirname, '../dist/client'),
      });
      app.setNotFoundHandler((req, reply) => {
        reply.sendFile('index.html');
      });
    }

    await app.listen({ port: parseInt(env.PORT, 10), host: '0.0.0.0' });
    app.log.info(`Server listening on port ${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
