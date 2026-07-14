import { FastifyReply, FastifyRequest } from 'fastify';
import { participantRepository } from '@/repositories/participant.repository';
import { ConfirmParticipantBody, UpdateParticipantValueBody, EventParamsId } from '@/types/http.types';

export class ParticipantController {
  confirm = async (
    req: FastifyRequest<{ Params: EventParamsId; Body: ConfirmParticipantBody }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const result = await participantRepository.confirm(req.params.eventId, req.body.name, req.body.companions);
    reply.code(201).send(result);
  };

  decline = async (
    req: FastifyRequest<{ Params: EventParamsId; Body: { name: string } }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const result = await participantRepository.decline(req.params.eventId, req.body.name);
    reply.code(201).send(result);
  };

  updateValue = async (
    req: FastifyRequest<{ Params: { eventId: string; id: string }; Body: UpdateParticipantValueBody }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const result = await participantRepository.setIndividualValue(req.params.id, req.body.value);
    reply.send(result);
  };
}

export const participantController = new ParticipantController();
