import { ParticipantsMode } from '@/models/event.model';

export interface CreateEventBody {
  eventDate: string;
  participantsMode: ParticipantsMode;
  organizerName?: string;
  totalCost?: number;
}

export interface CreateEventResponse {
  id: string;
  shareLink: string;
  adminLink: string;
}

export interface EventParamsToken {
  token: string;
}

export interface EventParamsId {
  eventId: string;
}

export interface AdminQuery {
  adminToken: string;
}

export interface ConfirmParticipantBody {
  name: string;
  companions: number;
}

export interface UpdateParticipantValueBody {
  value: number;
}
