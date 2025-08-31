import { StorageService } from 'core/services';
import { httpClient } from './httpClient';
import { API_URLS } from './urls';

export enum MessageEventNames {
    startGame = 'START_GAME',
    startTimer = 'START_TIMER',
    newMove = 'NEW_MOVE',
    endGame = 'END_GAME',
    offerDraw = 'OFFER_DRAW',
    acceptDraw = 'ACCEPT_DRAW',
    surrender = 'SURRENDER',
    rematchOffer = 'REMATCH_OFFER',
    updateTimer = 'UPDATE_TIMER',
    newChatMessage = 'NEW_CHAT_MESSAGE',
    setOpponent = 'SET_OPPONENT',
    newOfferGame = 'NEW_OFFER_GAME',
    inviteToFriends = 'INVITE_TO_FRIENDS',
}

export type TimeConfig = {
    time: number;
    timeAdd: number;
    timeWhite?: number;
    timeBlack?: number;
};

export type RoomPlayerDto = {
    id: string;
    color: string;
    nickname: string;
    rating: string;
    country?: string;
};

export class RoomsApiService {
    /** ROOM API */
    static createRoom(data: TimeConfig): Promise<any> {
        return httpClient.post(API_URLS.createRoom, data);
    }

    static randomRoom(data: TimeConfig): Promise<any> {
        return httpClient.post(API_URLS.randomRoom, data);
    }

    static cancelRandomRoom(data: TimeConfig): Promise<any> {
        return httpClient.post(API_URLS.cancelRandomRoom, data);
    }

    static randomRoomWithRatings(data: TimeConfig): Promise<any> {
        const accessToken = StorageService.getAccessToken();
        const headers = !!accessToken
            ? { Authorization: `Bearer ${accessToken}` }
            : {};
        return httpClient.post(API_URLS.randomRoomWithRatings, data, {
            headers,
        });
    }

    static cancelRandomRoomWithRatings(data: TimeConfig): Promise<any> {
        const accessToken = StorageService.getAccessToken();
        const headers = !!accessToken
            ? { Authorization: `Bearer ${accessToken}` }
            : {};
        return httpClient.post(API_URLS.cancelRandomRoomWithRatings, data, {
            headers,
        });
    }

    static fetchRoomById(roomId: string): Promise<any> {
        return httpClient.get(API_URLS.rooms + roomId);
    }

    static regInRoom(roomId: string, body: { isWatch: boolean }): Promise<any> {
        const accessToken = StorageService.getAccessToken();
        const headers = !!accessToken
            ? { Authorization: `Bearer ${accessToken}` }
            : {};
        return httpClient.post(API_URLS.regInRoom + roomId, body, { headers });
    }

    static subscribeOnRoom(roomId: string): EventSource {
        return new EventSource(API_URLS.roomsSse + roomId);
    }

    static newMove(roomId: string, body: any): Promise<any> {
        return httpClient.post(API_URLS.newMove + roomId, body);
    }

    static offerDraw(roomId: string): Promise<any> {
        return httpClient.post(API_URLS.offerDraw + roomId);
    }

    static acceptDraw(roomId: string): Promise<any> {
        return httpClient.post(API_URLS.acceptDraw + roomId);
    }

    static surrender(roomId: string): Promise<any> {
        return httpClient.post(API_URLS.surrender + roomId);
    }

    static offerRematch(roomId: string): Promise<any> {
        return httpClient.post(API_URLS.offerRematch + roomId);
    }

    static acceptRematch(roomId: string): Promise<any> {
        return httpClient.post(API_URLS.acceptRematch + roomId);
    }

    static sendChatMessage(
        roomId: string,
        data: { message: string }
    ): Promise<any> {
        return httpClient.post(API_URLS.sendChatMessage + roomId, data);
    }
}
