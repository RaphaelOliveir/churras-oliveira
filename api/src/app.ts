import fastify from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { setupDatabase } from '@/database/connection';
import { errorHandler } from '@/shared/error-handler';
import { eventRoutes } from '@/routes/event.routes';
import { participantRoutes } from '@/routes/participant.routes';

export async function buildApp() {
  const app = fastify({ logger: false });

  await app.register(swagger, {
    openapi: {
      info: {
        title: 'API',
        description: 'API documentation',
        version: '1.0.0',
      },
      servers: [],
    },
  });

  await app.register(swaggerUi, {
    routePrefix: '/documentation',
  });

  app.setErrorHandler(errorHandler);
  
  app.register(eventRoutes, { prefix: '/events' });
  app.register(participantRoutes, { prefix: '/events/:eventId/participants' });

  await setupDatabase();

  return app;
}

if (require.main === module) {
  buildApp().then(async (app) => {
    try {
      await app.listen({ port: 3000 });
      console.log('Server running at http://localhost:3000');
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  });
}
