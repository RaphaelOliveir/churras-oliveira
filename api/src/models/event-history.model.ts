import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import { sequelize } from '@/database/connection';

export class EventHistoryModel extends Model<InferAttributes<EventHistoryModel>, InferCreationAttributes<EventHistoryModel>> {
    declare id: CreationOptional<string>;
    declare eventId: string;
    declare actor: string;
    declare action: string;
    declare payload: string | null;
    declare createdAt: CreationOptional<Date>;
}

EventHistoryModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        eventId: {
            type: DataTypes.UUID,
            allowNull: false
        },
        actor: {
            type: DataTypes.STRING,
            allowNull: false
        },
        action: {
            type: DataTypes.STRING,
            allowNull: false
        },
        payload: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    },
    {
        sequelize,
        modelName: 'EventHistory',
        tableName: 'event_history',
        updatedAt: false
    }
);