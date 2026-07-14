import 'dotenv/config';
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_PATH ?? ':memory:',
  logging: false,
});

export async function setupDatabase() {
  await sequelize.authenticate();
  await sequelize.sync();
}
