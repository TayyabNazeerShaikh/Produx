import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { AuthController } from './auth.controller';
import { registerSchema, loginSchema } from './auth.schema';

const authRoutes: FastifyPluginAsyncZod = async (server) => {
  const authController = new AuthController(server);

  server.post(
    '/register',
    {
      schema: {
        body: registerSchema,
      },
    },
    authController.register
  );

  server.post(
    '/login',
    {
      schema: {
        body: loginSchema,
      },
    },
    authController.login
  );
};

export default authRoutes;
