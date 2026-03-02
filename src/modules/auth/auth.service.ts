import { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { RegisterInput, LoginInput } from './auth.schema';
import { BadRequestError, UnauthorizedError } from '../../utils/errors';

export class AuthService {
  constructor(private server: FastifyInstance) {}

  async register(data: RegisterInput) {
    const existingUser = await this.server.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new BadRequestError('User already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.server.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        role: data.role || 'USER',
      },
    });

    return { id: user.id, email: user.email, role: user.role };
  }

  async login(data: LoginInput) {
    const user = await this.server.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(data.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const token = this.server.jwt.sign({ id: user.id, role: user.role });

    return { token, user: { id: user.id, email: user.email, role: user.role } };
  }
}
