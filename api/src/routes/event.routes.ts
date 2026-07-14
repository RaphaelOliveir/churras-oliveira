import { FastifyInstance } from 'fastify';
import { eventController } from '@/controllers/event.controller';

export async function eventRoutes(app: FastifyInstance): Promise<void> {
  app.post('/', {
    schema: {
      description: 'Create a new BBQ event',
      tags: ['events'],
      body: {
        type: 'object',
        required: ['eventDate', 'participantsMode'],
        properties: {
          eventDate: { type: 'string', format: 'date' },
          participantsMode: { type: 'string', enum: ['fixed', 'dynamic'] },
          organizerName: { type: 'string' },
          totalCost: { type: 'number' },
        },
      },
      response: {
        201: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            shareLink: { type: 'string' },
            adminLink: { type: 'string' },
          },
        },
      },
    },
    handler: eventController.create,
  });

  app.get('/:token', {
    schema: {
      description: 'Get an event by its share token',
      tags: ['events'],
      params: {
        type: 'object',
        properties: {
          token: { type: 'string' },
        },
      },
    },
    handler: eventController.getByToken,
  });

  app.get('/', {
    schema: {
      description: 'List events',
      tags: ['events'],
    },
    handler: eventController.list,
  });

  app.patch('/:eventId', {
    schema: {
      description: 'Update event admin fields',
      tags: ['events'],
      querystring: {
        type: 'object',
        required: ['adminToken'],
        properties: { adminToken: { type: 'string' } },
      },
      params: {
        type: 'object',
        properties: {
          eventId: { type: 'string' },
        },
      },
      body: {
        type: 'object',
        properties: {
          eventDate: { type: 'string', format: 'date' },
          totalCost: { type: 'number' },
        },
      },
    },
    handler: eventController.updateAdmin,
  });
}
