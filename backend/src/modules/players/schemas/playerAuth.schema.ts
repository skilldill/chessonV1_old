import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PlayerAuthDocument = HydratedDocument<PlayerAuth>;

@Schema()
export class PlayerAuth {
    @Prop({ unique: true, required: true })
    email: string;

    @Prop({ unique: true, required: true })
    nickname: string;

    @Prop({ required: true })
    password: string;
}

export const PlayerAuthSchema = SchemaFactory.createForClass(PlayerAuth);
