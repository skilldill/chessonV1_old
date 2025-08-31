import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Chat, PlayerChats } from './schemas';
import { PlayersService } from '../players/players.service';
import { ChatDto, ChatMessageTypeNames, SendMessageDto } from './chats.types';
import { createChatMessage, mapChatToCharDto } from './chats.utils';
import { PlayersNotifyService } from '../players/PlayersNotify.service';
import { createMessage } from '../rooms/rooms.utils';
import { MessageEventNames } from '../rooms/rooms.types';

@Injectable()
export class ChatsService {
    constructor(
        @InjectModel(Chat.name) private readonly chatModel: Model<Chat>,
        @InjectModel(PlayerChats.name)
        private readonly playerChatsModel: Model<PlayerChats>,
        private playersService: PlayersService,
        private notifyService: PlayersNotifyService,
    ) {}

    async createChat(playerId: string, friendId: string): Promise<ChatDto> {
        try {
            const chat = await this.chatModel.create({
                created: new Date().toDateString(),
                messages: [],
            });

            // Добавляем созданный чат для игрока, который его создал
            let playerChats = await this.playerChatsModel
                .findOne({ playerId })
                .exec();
            if (!playerChats) {
                playerChats = await this.playerChatsModel.create({
                    playerId,
                    chats: [],
                });
            }
            playerChats.chats = [
                ...playerChats.chats,
                { friendId, chatId: chat.id },
            ];
            playerChats.save();

            // Добавляем созданный чат для игрока, который его создал
            let friendChats = await this.playerChatsModel
                .findOne({ playerId: friendId })
                .exec();
            if (!friendChats) {
                friendChats = await this.playerChatsModel.create({
                    playerId: friendId,
                    chats: [],
                });
            }
            friendChats.chats = [
                ...friendChats.chats,
                { friendId: playerId, chatId: chat.id },
            ];
            friendChats.save();

            const player = await this.playersService.getPlayerById(playerId);
            const friend = await this.playersService.getPlayerById(friendId);

            return mapChatToCharDto(chat, [player, friend]);
        } catch (error) {
            console.error(error);
        }
    }

    async getChat(playerId: string, friendId: string) {
        try {
            const playerCreatedChats = await this.playerChatsModel
                .findOne({ playerId })
                .exec();

            // Если у пользователя совсем не создано хранение чатов
            if (!playerCreatedChats) {
                return await this.createChat(playerId, friendId);
            }

            const foundChatData = playerCreatedChats.chats.find(
                (chatData) => chatData.friendId === friendId,
            );

            // Если у игрока нет чата с тем, кому он хочет написать, создаем чат
            if (!foundChatData) {
                return await this.createChat(playerId, friendId);
            }

            const player = await this.playersService.getPlayerById(playerId);
            const friend = await this.playersService.getPlayerById(friendId);

            const chat = await this.chatModel
                .findById(foundChatData.chatId)
                .exec();
            return mapChatToCharDto(chat, [player, friend]);
        } catch (error) {
            console.error(error);
        }
    }

    async sendMessage(messageData: SendMessageDto) {
        const { chatId, playerId, nickname, content, toPlayerId, messageType } =
            messageData;

        if (content.length === 0) return;

        try {
            const chat = await this.chatModel.findById(chatId).exec();
            const message = createChatMessage(
                playerId,
                nickname,
                content,
                messageType,
            );
            chat.messages.push(message);
            chat.save();

            const addresseePlayer = await this.playersService.getPlayerById(
                toPlayerId,
            );

            let messageNotification: any;

            if (messageType === ChatMessageTypeNames.gameOffer) {
                messageNotification = createMessage(
                    MessageEventNames.newChatMessage,
                    {
                        ...message,
                        chatId: chat.id,
                        roomId: content.split('|')[1],
                    },
                );
            } else {
                messageNotification = createMessage(
                    MessageEventNames.newChatMessage,
                    { ...message, chatId: chat.id },
                );
            }

            this.notifyService.sendMessage(
                addresseePlayer.nickname,
                messageNotification,
            );
        } catch (error) {
            console.error(error);
        }
    }
}
