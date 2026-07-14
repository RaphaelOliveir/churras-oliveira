import { randomUUID } from 'node:crypto';
import { ParticipantModel } from '@/models/participant.model';
import {
  ParticipantInsertParams,
  IParticipantRepositoryClient,
} from './interfaces/participant.repository-client.interface';
import { NotFoundError } from '@/shared/errors';

export class ParticipantRepositoryClient implements IParticipantRepositoryClient {
  async insert(p: ParticipantInsertParams): Promise<ParticipantModel> {
    return ParticipantModel.create({ id: randomUUID(), ...p });
  }

  async findByEventAndName(eventId: string, name: string): Promise<ParticipantModel | null> {
    return ParticipantModel.findOne({ where: { eventId, name } });
  }

  async listByEvent(eventId: string): Promise<ParticipantModel[]> {
    return ParticipantModel.findAll({ where: { eventId } });
  }

  async findById(id: string): Promise<ParticipantModel | null> {
    return ParticipantModel.findByPk(id);
  }

  async updateValue(id: string, individualValue: number | null, manuallySet = true): Promise<ParticipantModel> {
    const participant = await ParticipantModel.findByPk(id);
    if (!participant) throw new NotFoundError('Participant not found');
    await participant.update({ individualValue, valueManuallySet: manuallySet });
    return participant;
  }

  async delete(id: string): Promise<void> {
    await ParticipantModel.destroy({ where: { id } });
  }
}

export const participantRepositoryClient = new ParticipantRepositoryClient();
