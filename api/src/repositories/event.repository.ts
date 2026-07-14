import { randomUUID } from 'node:crypto';
import { eventRepositoryClient } from '@/repository-clients/event.repository-client';
import { IEventRepositoryClient } from '@/repository-clients/interfaces/event.repository-client.interface';
import { CreateEventInput, UpdateEventAdminFields } from '@/types/event.types';
import { NotFoundError, ForbiddenError, ValidationError } from '@/shared/errors';
import { EventModel } from '@/models/event.model';

import { IEventRepository } from './interfaces/event.repository.interface';

export class EventRepository implements IEventRepository {
  constructor(private readonly client: IEventRepositoryClient = eventRepositoryClient) {}

  async createEvent(input: CreateEventInput): Promise<EventModel> {
    if (!input.eventDate) throw new ValidationError('eventDate is required');

    return this.client.insert({
      eventDate: input.eventDate,
      participantsMode: input.participantsMode,
      organizerName: input.organizerName ?? null,
      totalCost: input.totalCost ?? null,
      shareToken: randomUUID(),
      adminToken: randomUUID(),
    });
  }

  async getByShareToken(token: string): Promise<EventModel> {
    const event = await this.client.findByShareToken(token);
    if (!event) throw new NotFoundError('Event not found');
    return event;
  }

  async assertIsOrganizer(eventId: string, adminToken: string): Promise<EventModel> {
    const event = await this.client.findByAdminToken(adminToken);
    if (!event || event.id !== eventId) {
      throw new ForbiddenError('Only the organizer can perform this action');
    }
    return event;
  }

  async updateAdminFields(eventId: string, adminToken: string, fields: UpdateEventAdminFields): Promise<EventModel> {
    await this.assertIsOrganizer(eventId, adminToken);
    return this.client.update(eventId, {
      eventDate: fields.eventDate,
      totalCost: fields.totalCost,
    });
  }

  async list(): Promise<{ scheduled: EventModel[]; past: EventModel[] }> {
    const events = await this.client.listAll();
    const now = new Date();
    return {
      scheduled: events.filter((e) => new Date(e.eventDate) >= now),
      past: events.filter((e) => new Date(e.eventDate) < now),
    };
  }
}

export const eventRepository = new EventRepository();
