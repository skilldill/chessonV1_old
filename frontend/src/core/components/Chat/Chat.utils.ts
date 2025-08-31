import { Message } from 'models';

export const checkShowAvatarMessage = (
    prevMessage: Message,
    lastMessage: Message
) => {
    return prevMessage.selfMessage === lastMessage.selfMessage;
};
