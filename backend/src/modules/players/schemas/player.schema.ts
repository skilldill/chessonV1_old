import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PlayerDocument = HydratedDocument<Player>;

@Schema()
export class Player {
    @Prop({ unique: true, required: true })
    email: string;

    @Prop({ unique: true, required: true })
    nickname: string;

    @Prop()
    firstname: string;

    @Prop()
    lastname: string;

    @Prop()
    status: string;

    @Prop()
    country: string;

    @Prop()
    created: string;

    @Prop()
    isSuperuser: boolean;

    @Prop([String])
    friends: string[];

    @Prop([String])
    chats: string[];

    @Prop([String])
    groups: string[];

    @Prop([String])
    games: string[];
}

export const PlayerSchema = SchemaFactory.createForClass(Player);
