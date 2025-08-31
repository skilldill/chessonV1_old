export interface SenderInfo {
    fullName: string;
}

export interface Message {
    content: string;
    selfMessage?: boolean;
    sender?: SenderInfo;
    isSystem?: boolean;
    roomId?: string;
}

export interface MessageFromRoom {
    body: string;
    chatId?: number;
    sender?: SenderInfo;
    isSystem?: boolean;
}

export type MessageSide = 'right' | 'left';

export enum WS_CHAT_REQUEST_TYPE_NAMES {
    connectToChat = 'connect_to_chat',
    disconnectFromChar = 'disconnect_from_chat',
    sendMessage = 'msg_send',
}

export enum WS_CHAT_RESPONSE_TYPE_NAMES {
    connectToChat = 'connect_to_chat',
    disconnectFromChar = 'disconnect_from_chat',
    newMessage = 'msg_new',
}
