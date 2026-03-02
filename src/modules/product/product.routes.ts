import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { ProductController } from './product.controller';
import { createProductSchema, updateProductSchema, productQuerySchema, productIdParamSchema } from './product.schema';
import { verifyJwt, verifyRole } from '../../middlewares/auth.middleware';

const productRoutes: FastifyPluginAsyncZod = async (server) => {
  const productController = new ProductController(server);

  // Public/User routes
  server.get(
    '/',
    {
      preValidation: [verifyJwt],
      schema: { querystring: productQuerySchema },
    },
    productController.findAll
  );

  server.get(
    '/:id',
    {
      preValidation: [verifyJwt],
      schema: { params: productIdParamSchema },
    },
    productController.findOne
  );

  // Admin routes
  server.post(
    '/',
    {
      preValidation: [verifyJwt, verifyRole(['ADMIN'])],
      schema: { body: createProductSchema },
    },
    productController.create
  );

  server.put(
    '/:id',
    {
      preValidation: [verifyJwt, verifyRole(['ADMIN'])],
      schema: { params: productIdParamSchema, body: updateProductSchema },
    },
    productController.update
  );

  server.delete(
    '/:id',
    {
      preValidation: [verifyJwt, verifyRole(['ADMIN'])],
      schema: { params: productIdParamSchema },
    },
    productController.delete
  );
};

export default productRoutes;
