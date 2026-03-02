import fp from 'fastify-plugin';
import fastifyJwt from '@fastify/jwt';
import { FastifyPluginAsync } from 'fastify';
import { env } from '../config/env';

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { id: string; role: string };
    user: { id: string; role: string };
  }
}

const jwtPlugin: FastifyPluginAsync = fp(async (server, options) => {
  server.register(fastifyJwt, {
    secret: env.JWT_SECRET,
  });
});

export default jwtPlugin;
