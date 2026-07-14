import { buildApp } from '@/app';
import { FastifyInstance } from 'fastify';

describe('Event API', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should create a new event', async () => {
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

    expect(response.statusCode).toBe(201);
    const body = response.json();
    expect(body.id).toBeDefined();
    expect(body.shareLink).toBeDefined();
    expect(body.adminLink).toBeDefined();
  });
});
