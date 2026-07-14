import { buildApp } from '@/app';
import { FastifyInstance } from 'fastify';

describe('Participant API', () => {
  let app: FastifyInstance;
  let eventId: string;

  beforeAll(async () => {
    app = await buildApp();
    
    // Create an event to use in participant tests
    const response = await app.inject({
      method: 'POST',
      url: '/events',
      payload: {
        eventDate: '2026-08-20',
        participantsMode: 'dynamic',
        organizerName: 'John Doe',
        totalCost: 500,
      },
    });
    
    const body = response.json();
    eventId = body.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('should confirm participation', async () => {
    const response = await app.inject({
      method: 'POST',
      url: `/events/${eventId}/participants`,
      payload: {
        name: 'Jane Doe',
        companions: 1,
      },
    });

    expect(response.statusCode).toBe(201);
    const body = response.json();
    expect(body.isConsistent).toBeDefined();
    expect(body.participants).toBeInstanceOf(Array);
  });
});
