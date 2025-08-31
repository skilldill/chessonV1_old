import { StorageService } from 'core/services';
import { httpClient } from './httpClient';
import { API_URLS } from './urls';
import { PlayerDto } from './PlayersApiService';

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

export type SendMessageDto = {
    chatId: string;
    playerId: string;
    nickname: string;
    content: string;
    toPlayerId: string;
    messageType?: ChatMessageTypeNames;
};

export type ChatMessageListDto = {
    id: string;
    nickname: string;
    playerId: string;
    date: string;
    content: string;
    messageType: ChatMessageTypeNames;
    chatId?: string;
    roomId?: string;
};

export type ChatDto = {
    id: string;
    created: string;
    players: PlayerDto[];
    messages: ChatMessageListDto[];
};

export class ChatsApiService {
    static getChat(withPlayerId: string): Promise<{ data: ChatDto }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.getChat + withPlayerId, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static sendMessage(data: SendMessageDto) {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(API_URLS.sendMessage, data, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }
}
