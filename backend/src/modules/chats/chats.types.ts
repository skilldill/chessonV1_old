import { PlayerDto } from '../players/dto';

export enum ChatMessageTypeNames {
    default = 'DEFAULT',
    gameOffer = 'GAME_OFFER',
}

export type ChatMessage = {
    playerId: string;
    nickname: string;
    date: string;
    content: string;
};

export type ChatDto = {
    id: string;
    created: string;
    players: PlayerDto[];
    messages: ChatMessage[];
};

export type SendMessageDto = {
    chatId: string;
    playerId: string;
    nickname: string;
    content: string;
    toPlayerId: string;
    messageType?: ChatMessageTypeNames;
};
