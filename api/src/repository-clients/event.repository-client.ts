import { randomUUID } from 'node:crypto';
import { EventModel } from '@/models/event.model';
import { EventInsertParams, IEventRepositoryClient } from './interfaces/event.repository-client.interface';
import { NotFoundError } from '@/shared/errors';

export class EventRepositoryClient implements IEventRepositoryClient {
  async insert(event: EventInsertParams): Promise<EventModel> {
    return EventModel.create({ id: randomUUID(), ...event });
  }

  async findById(id: string): Promise<EventModel | null> {
    return EventModel.findByPk(id);
  }

  async findByShareToken(token: string): Promise<EventModel | null> {
    return EventModel.findOne({ where: { shareToken: token } });
  }

  async findByAdminToken(token: string): Promise<EventModel | null> {
    return EventModel.findOne({ where: { adminToken: token } });
  }

  async listAll(): Promise<EventModel[]> {
    return EventModel.findAll({ order: [['eventDate', 'DESC']] });
  }

  async update(id: string, fields: Partial<EventInsertParams>): Promise<EventModel> {
    const event = await EventModel.findByPk(id);
    if (!event) throw new NotFoundError('Event not found');
    await event.update(fields);
    return event;
  }
}

export const eventRepositoryClient = new EventRepositoryClient();
