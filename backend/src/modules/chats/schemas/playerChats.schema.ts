import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PlayerChatsDocument = HydratedDocument<PlayerChats>;

@Schema()
export class PlayerChats {
    @Prop()
    playerId: string;

    @Prop([
        raw({
            friendId: { type: String },
            chatId: { type: String },
        }),
    ])
    chats: Array<Record<string, any>>;
}

export const PlayerChatsSchema = SchemaFactory.createForClass(PlayerChats);
