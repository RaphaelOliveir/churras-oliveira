import 'dotenv/config';
import { buildApp } from '@/app';
import { sequelize } from '@/database/connection';
import '@/models/index';

async function start(): Promise<void> {
  await sequelize.authenticate();
  await sequelize.sync();
  
  const app = await buildApp();
  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  
  await app.listen({ port, host: '0.0.0.0' });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
