import { FastifyRequest, FastifyReply, FastifyInstance } from 'fastify';
import { ProductService } from './product.service';
import { CreateProductInput, UpdateProductInput, ProductQueryInput, ProductIdParamInput } from './product.schema';

export class ProductController {
  private productService: ProductService;

  constructor(server: FastifyInstance) {
    this.productService = new ProductService(server);
  }

  create = async (request: FastifyRequest, reply: FastifyReply) => {
    const product = await this.productService.create(request.body as CreateProductInput);
    return reply.code(201).send(product);
  };

  findAll = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.productService.findAll(request.query as ProductQueryInput);
    return reply.send(result);
  };

  findOne = async (request: FastifyRequest, reply: FastifyReply) => {
    const product = await this.productService.findOne((request.params as ProductIdParamInput).id);
    return reply.send(product);
  };

  update = async (
    request: FastifyRequest,
    reply: FastifyReply
  ) => {
    const product = await this.productService.update((request.params as ProductIdParamInput).id, request.body as UpdateProductInput);
    return reply.send(product);
  };

  delete = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.productService.delete((request.params as ProductIdParamInput).id);
    return reply.send(result);
  };
}
