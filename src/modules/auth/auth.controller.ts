import { FastifyRequest, FastifyReply, FastifyInstance } from 'fastify';
import { AuthService } from './auth.service';
import { RegisterInput, LoginInput } from './auth.schema';

export class AuthController {
  private authService: AuthService;

  constructor(server: FastifyInstance) {
    this.authService = new AuthService(server);
  }

  register = async (request: FastifyRequest, reply: FastifyReply) => {
    const user = await this.authService.register(request.body as RegisterInput);
    return reply.code(201).send({ message: 'User registered successfully', user });
  };

  login = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.authService.login(request.body as LoginInput);
    return reply.send({ message: 'Login successful', ...result });
  };
}
