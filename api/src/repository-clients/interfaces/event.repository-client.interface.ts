import { EventModel } from '@/models/event.model';
import type { ParticipantsMode } from '@/models/event.model';

export interface EventInsertParams {
    eventDate: string;
    participantsMode: ParticipantsMode;
    organizerName: string | null;
    totalCost: number | null;
    shareToken: string;
    adminToken: string;
}

export interface IEventRepositoryClient {
    insert(event: EventInsertParams): Promise<EventModel>;
    findById(id: string): Promise<EventModel | null>;
    findByShareToken(token: string): Promise<EventModel | null>;
    findByAdminToken(token: string): Promise<EventModel | null>;
    listAll(): Promise<EventModel[]>;
    update(id: string, fields: Partial<EventInsertParams>): Promise<EventModel>;
}