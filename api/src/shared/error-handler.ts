import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { DomainError } from './errors';

export function errorHandler(
  error: FastifyError | DomainError,
  req: FastifyRequest,
  reply: FastifyReply,
): void {
  if (error instanceof DomainError) {
    reply.code(error.statusCode).send({ code: error.code, message: error.message });
    return;
  }
  req.log.error(error);
  reply.code(500).send({ code: 'INTERNAL', message: 'Internal error' });
}
