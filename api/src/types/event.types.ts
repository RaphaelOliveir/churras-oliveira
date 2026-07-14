import { ParticipantsMode } from '@/models/event.model';

export interface CreateEventInput {
  eventDate: string;
  participantsMode: ParticipantsMode;
  organizerName?: string;
  totalCost?: number;
}

export interface UpdateEventAdminFields {
  eventDate?: string;
  totalCost?: number;
}
