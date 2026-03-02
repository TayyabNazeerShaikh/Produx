import fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import { logger } from './config/logger';
import { env } from './config/env';
import prismaPlugin from './plugins/prisma';
import jwtPlugin from './plugins/jwt';
import authRoutes from './modules/auth/auth.routes';
import productRoutes from './modules/product/product.routes';
import { AppError } from './utils/errors';

export function buildApp() {
  const app = fastify({
    logger: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
      transport:
        process.env.NODE_ENV !== 'production'
          ? {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'SYS:standard',
            },
          }
          : undefined,
    },
    disableRequestLogging: true,
  }).withTypeProvider<ZodTypeProvider>();

  // Add custom request logging
  app.addHook('onRequest', (req, reply, done) => {
    req.log.info({ method: req.method, url: req.url }, 'incoming request');
    done();
  });

  app.addHook('onResponse', (req, reply, done) => {
    req.log.info({ method: req.method, url: req.url, statusCode: reply.statusCode }, 'request completed');
    done();
  });

  // Zod validation compiler
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  // Core Plugins
  app.register(cors, { origin: '*' });
  app.register(helmet, {
    contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false,
  });

  // Custom Plugins
  app.register(prismaPlugin);
  app.register(jwtPlugin);

  // Routes
  app.register(authRoutes, { prefix: '/api/auth' });
  app.register(productRoutes, { prefix: '/api/products' });

  // Health check
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Global Error Handler
  app.setErrorHandler((error: any, request, reply) => {
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({
        error: error.name,
        message: error.message,
      });
    }

    if (error.validation) {
      return reply.status(400).send({
        error: 'ValidationError',
        message: 'Invalid request data',
        details: error.validation,
      });
    }

    request.log.error(error);
    reply.status(500).send({
      error: 'InternalServerError',
      message: 'An unexpected error occurred',
    });
  });

  return app;
}
