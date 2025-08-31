import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ChatDocument = HydratedDocument<Chat>;

@Schema()
export class Chat {
    @Prop()
    created: string;

    @Prop([
        raw({
            nickname: { type: String },
            playerId: { type: String },
            date: { type: String },
            content: { type: String },
            messageType: { type: String },
        }),
    ])
    messages: Array<Record<string, any>>;
}

export const ChatSchema = SchemaFactory.createForClass(Chat);
