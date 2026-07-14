import { EventModel } from '@/models/event.model';
import { ParticipantModel } from '@/models/participant.model';
import { EventHistoryModel } from '@/models/event-history.model';

EventModel.hasMany(ParticipantModel, { foreignKey: 'eventId', onDelete: 'CASCADE' });
ParticipantModel.belongsTo(EventModel, { foreignKey: 'eventId' });

EventModel.hasMany(EventHistoryModel, { foreignKey: 'eventId', onDelete: 'CASCADE' });
EventHistoryModel.belongsTo(EventModel, { foreignKey: 'eventId' });

export { EventModel, ParticipantModel, EventHistoryModel };