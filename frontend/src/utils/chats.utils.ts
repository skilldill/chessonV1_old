import { ChatMessageListDto } from 'core/api/ChatsApiService';
import { Message } from 'models';

/**
 * Преобразует сообщение из базы в сообщение для отрисовки
 */
export const mapChatMessageDtoToMessage = (
    chatMessage: ChatMessageListDto,
    selfMessage: boolean
): Message => {
    return {
        content: chatMessage.content,
        selfMessage,
        sender: { fullName: chatMessage.nickname },
        roomId: chatMessage.roomId,
    };
};
