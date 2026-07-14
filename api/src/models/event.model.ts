import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize'
import { sequelize } from '@/database/connection'

export type ParticipantsMode = 'fixed' | 'dynamic';
export type EventStatus = 'scheduled' | 'past';

export class EventModel extends Model<InferAttributes<EventModel>, InferCreationAttributes<EventModel>> {
    declare id: CreationOptional<string>;
    declare eventDate: string;
    declare participantsMode: ParticipantsMode;
    declare organizerName: string | null;
    declare totalCost: number | null;
    declare shareToken: string;
    declare adminToken: string;
    declare status: CreationOptional<EventStatus>;
    declare createdAt: CreationOptional<Date>;
}

EventModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    eventDate: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    participantsMode: {
        type: DataTypes.ENUM('fixed', 'dynamic'),
        allowNull: false,
    },
    organizerName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    totalCost: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    shareToken: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    adminToken: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('scheduled', 'past'),
        defaultValue: 'scheduled',
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    sequelize,
    modelName: 'Event',
    tableName: 'events',
    updatedAt: false
})