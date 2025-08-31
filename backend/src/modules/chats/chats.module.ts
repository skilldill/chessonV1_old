import { Module } from '@nestjs/common';
import { ChatsController } from './chats.controller';
import { ChatsService } from './chats.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Chat, ChatSchema, PlayerChats, PlayerChatsSchema } from './schemas';
import { PlayersService } from '../players/players.service';
import { PlayersModule } from '../players';
import { PlayersNotifyService } from '../players/PlayersNotify.service';

@Module({
    imports: [
        PlayersModule,
        MongooseModule.forFeature([{ name: Chat.name, schema: ChatSchema }]),
        MongooseModule.forFeature([
            { name: PlayerChats.name, schema: PlayerChatsSchema },
        ]),
    ],
    controllers: [ChatsController],
    providers: [ChatsService],
    exports: [ChatsService],
})
export class ChatsModule {}
