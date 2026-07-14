import { EventModel } from '@/models/event.model';
import { CreateEventInput, UpdateEventAdminFields } from '@/types/event.types';

export interface IEventRepository {
  createEvent(input: CreateEventInput): Promise<EventModel>;
  getByShareToken(token: string): Promise<EventModel>;
  assertIsOrganizer(eventId: string, adminToken: string): Promise<EventModel>;
  updateAdminFields(eventId: string, adminToken: string, fields: UpdateEventAdminFields): Promise<EventModel>;
  list(): Promise<{ scheduled: EventModel[]; past: EventModel[] }>;
}
