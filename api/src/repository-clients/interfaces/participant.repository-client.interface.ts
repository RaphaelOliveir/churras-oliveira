import { ParticipantModel, ParticipantStatus } from '@/models/participant.model';

export interface ParticipantInsertParams {
  eventId: string;
  name: string;
  companions: number;
  status: ParticipantStatus;
  individualValue: number | null;
  participantToken: string | null;
}

export interface IParticipantRepositoryClient {
  insert(p: ParticipantInsertParams): Promise<ParticipantModel>;
  findByEventAndName(eventId: string, name: string): Promise<ParticipantModel | null>;
  listByEvent(eventId: string): Promise<ParticipantModel[]>;
  findById(id: string): Promise<ParticipantModel | null>;
  updateValue(id: string, individualValue: number | null, manuallySet?: boolean): Promise<ParticipantModel>;
  delete(id: string): Promise<void>;
}
