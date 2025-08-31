import { PlayerDto } from '../players/dto';
import { ChatDto, ChatMessageTypeNames } from './chats.types';

/**
 * Возвращает Dto чата
 */
export const mapChatToCharDto = (chat: any, players: PlayerDto[]): ChatDto => {
    return {
        id: chat.id,
        created: chat.created,
        players,
        messages: chat.messages.map((message) => ({
            id: message.id,
            nickname: message.nickname,
            playerId: message.playerId,
            date: message.date,
            content: message.content,
            messageType: message.messageType,
        })),
    };
};

/**
 * Возвращает готовое сообщение для чата
 */
export const createChatMessage = (
    playerId: string,
    nickname: string,
    content: string,
    messageType = ChatMessageTypeNames.default,
) => {
    if (messageType === ChatMessageTypeNames.gameOffer) {
        return {
            playerId,
            nickname,
            content: content.split('|')[0], // Сохраняем чать без id комнаты
            date: new Date().toDateString(),
            messageType,
        };
    }

    return {
        playerId,
        nickname,
        content,
        date: new Date().toDateString(),
        messageType,
    };
};
