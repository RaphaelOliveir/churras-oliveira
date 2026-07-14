import { buildApp } from '../../src/app';

describe('App', () => {
  it('should initialize and have swagger documentation', async () => {
    const app = await buildApp();
    const response = await app.inject({
      method: 'GET',
      url: '/documentation/json',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toHaveProperty('openapi');
    
    await app.close();
  });
});
