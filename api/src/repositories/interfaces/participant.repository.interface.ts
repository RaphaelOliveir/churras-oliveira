import { ParticipantModel } from '@/models/participant.model';

interface RecalcResult {
  participants: ParticipantModel[];
  isConsistent: boolean;
  sum: number;
}

export interface IParticipantRepository {
  confirm(eventId: string, name: string, companions?: number): Promise<RecalcResult>;
  decline(eventId: string, name: string): Promise<ParticipantModel>;
  setIndividualValue(participantId: string, value: number): Promise<RecalcResult>;
  recalculateAndPersist(eventId: string): Promise<RecalcResult>;
}
