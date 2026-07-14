import { FastifyInstance } from 'fastify';
import { participantController } from '@/controllers/participant.controller';

export async function participantRoutes(app: FastifyInstance): Promise<void> {
  app.post('/', {
    schema: {
      description: 'Confirm attendance for an event',
      tags: ['participants'],
      params: {
        type: 'object',
        properties: {
          eventId: { type: 'string' },
        },
      },
      body: {
        type: 'object',
        required: ['name'],
        properties: {
          name: { type: 'string' },
          companions: { type: 'number' },
        },
      },
    },
    handler: participantController.confirm,
  });

  app.post('/decline', {
    schema: {
      description: 'Decline attendance for an event',
      tags: ['participants'],
      params: {
        type: 'object',
        properties: {
          eventId: { type: 'string' },
        },
      },
      body: {
        type: 'object',
        required: ['name'],
        properties: { name: { type: 'string' } },
      },
    },
    handler: participantController.decline,
  });

  app.patch('/:id/value', {
    schema: {
      description: 'Update a participant individual value',
      tags: ['participants'],
      params: {
        type: 'object',
        properties: {
          eventId: { type: 'string' },
          id: { type: 'string' },
        },
      },
      body: {
        type: 'object',
        required: ['value'],
        properties: { value: { type: 'number' } },
      },
    },
    handler: participantController.updateValue,
  });
}
