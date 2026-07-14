import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import { sequelize } from '@/database/connection';

export type ParticipantStatus = 'confirmed' | 'declined';

export class ParticipantModel extends Model<InferAttributes<ParticipantModel>, InferCreationAttributes<ParticipantModel>> {
    declare id: CreationOptional<string>;
    declare eventId: string;
    declare name: string;
    declare companions: CreationOptional<number>;
    declare status: ParticipantStatus;
    declare individualValue: number | null;
    declare valueManuallySet: CreationOptional<boolean>;
    declare participantToken: string | null;
    declare createdAt: CreationOptional<Date>;
}

ParticipantModel.init(
    {
        id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
        eventId: { type: DataTypes.UUID, allowNull: false },
        name: { type: DataTypes.STRING, allowNull: false },
        companions: { type: DataTypes.INTEGER, defaultValue: 0 },
        status: { type: DataTypes.ENUM('confirmed', 'declined'), allowNull: false },
        individualValue: { type: DataTypes.FLOAT, allowNull: true },
        valueManuallySet: { type: DataTypes.BOOLEAN, defaultValue: false },
        participantToken: { type: DataTypes.UUID, allowNull: true, unique: true },
        createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    },
    {
        sequelize,
        modelName: 'Participant',
        tableName: 'participants',
        updatedAt: false,
        indexes: [{ unique: true, fields: ['eventId', 'name'] }],
    },
);