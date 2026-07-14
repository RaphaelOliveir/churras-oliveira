import { randomUUID } from 'node:crypto';
import { sequelize } from '@/database/connection';
import { eventRepositoryClient } from '@/repository-clients/event.repository-client';
import { participantRepositoryClient } from '@/repository-clients/participant.repository-client';
import { recalculateSplit } from '@/domain/split-calculator';
import { NotFoundError, ConflictError } from '@/shared/errors';
import { ParticipantModel } from '@/models/participant.model';
import { IParticipantRepository } from './interfaces/participant.repository.interface';

export class ParticipantRepository implements IParticipantRepository {
  async confirm(eventId: string, name: string, companions = 0) {
    const event = await eventRepositoryClient.findById(eventId);
    if (!event) throw new NotFoundError('Event not found');

    const existing = await participantRepositoryClient.findByEventAndName(eventId, name);
    if (existing) throw new ConflictError('Participant already registered for this event');

    await participantRepositoryClient.insert({
      eventId,
      name,
      companions,
      status: 'confirmed',
      individualValue: null,
      participantToken: randomUUID(),
    });

    return this.recalculateAndPersist(eventId);
  }

  async decline(eventId: string, name: string): Promise<ParticipantModel> {
    return participantRepositoryClient.insert({
      eventId,
      name,
      companions: 0,
      status: 'declined',
      individualValue: null,
      participantToken: null,
    });
  }

  async setIndividualValue(participantId: string, value: number) {
    const participant = await participantRepositoryClient.updateValue(participantId, value, true);
    return this.recalculateAndPersist(participant.eventId);
  }

  async recalculateAndPersist(eventId: string) {
    return sequelize.transaction(async () => {
      const event = await eventRepositoryClient.findById(eventId);
      if (!event) throw new NotFoundError('Event not found');

      const confirmed = (await participantRepositoryClient.listByEvent(eventId)).filter(
        (p) => p.status === 'confirmed',
      );

      const { participants, isConsistent, sum } = recalculateSplit(event.totalCost ?? 0, confirmed);

      for (const p of participants) {
        await participantRepositoryClient.updateValue(p.id, p.individualValue, p.valueManuallySet);
      }

      return { participants, isConsistent, sum, totalCost: event.totalCost ?? 0 };
    });
  }
}

export const participantRepository = new ParticipantRepository();
