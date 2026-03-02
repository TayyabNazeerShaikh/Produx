import { FastifyInstance } from 'fastify';
import { CreateProductInput, UpdateProductInput, ProductQueryInput } from './product.schema';
import { NotFoundError } from '../../utils/errors';

export class ProductService {
  constructor(private server: FastifyInstance) {}

  async create(data: CreateProductInput) {
    return this.server.prisma.product.create({
      data,
    });
  }

  async findAll(query: ProductQueryInput) {
    const { page, limit, search } = query;
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' as const } },
            { description: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [products, total] = await Promise.all([
      this.server.prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.server.prisma.product.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const product = await this.server.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundError('Product not found');
    }

    return product;
  }

  async update(id: string, data: UpdateProductInput) {
    await this.findOne(id); // Ensure exists

    return this.server.prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.findOne(id); // Ensure exists

    await this.server.prisma.product.delete({
      where: { id },
    });

    return { message: 'Product deleted successfully' };
  }
}
