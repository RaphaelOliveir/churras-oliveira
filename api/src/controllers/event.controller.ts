import { FastifyReply, FastifyRequest } from 'fastify';
import { eventRepository } from '@/repositories/event.repository';
import {
  CreateEventBody,
  CreateEventResponse,
  EventParamsToken,
  EventParamsId,
  AdminQuery,
} from '@/types/http.types';
import { UpdateEventAdminFields } from '@/types/event.types';

export class EventController {
  create = async (req: FastifyRequest<{ Body: CreateEventBody }>, reply: FastifyReply): Promise<void> => {
    const event = await eventRepository.createEvent(req.body);
    const response: CreateEventResponse = {
      id: event.id,
      shareLink: `${process.env.BASE_URL ?? 'http://localhost:3000'}/e/${event.shareToken}`,
      adminLink: `${process.env.BASE_URL ?? 'http://localhost:3000'}/e/${event.shareToken}?admin=${event.adminToken}`,
    };
    reply.code(201).send(response);
  };

  getByToken = async (req: FastifyRequest<{ Params: EventParamsToken }>, reply: FastifyReply): Promise<void> => {
    const event = await eventRepository.getByShareToken(req.params.token);
    reply.send(event);
  };

  list = async (_req: FastifyRequest, reply: FastifyReply): Promise<void> => {
    reply.send(await eventRepository.list());
  };

  updateAdmin = async (
    req: FastifyRequest<{ Params: EventParamsId; Querystring: AdminQuery; Body: UpdateEventAdminFields }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const event = await eventRepository.updateAdminFields(req.params.eventId, req.query.adminToken, req.body);
    reply.send(event);
  };
}

export const eventController = new EventController();
