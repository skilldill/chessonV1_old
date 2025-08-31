import { StorageService } from 'core/services';
import { httpClient } from './httpClient';
import { API_URLS } from './urls';
import { type } from 'os';

export enum RatingTypeNames {
    bullet = 'BULLET',
    blitz = 'BLITZ',
    rapid = 'RAPID',
    classic = 'CLASSIC',
}

export enum RatingChangeTypeNames {
    down = 'DOWN',
    up = 'UP',
}

export type RatingValue = {
    value: string;
    ratingType: string;
    date: string;
};

export type RatingDto = {
    bullet: RatingValue[];
    blitz: RatingValue[];
    rapid: RatingValue[];
    classic: RatingValue[];
};

export type RatingWithDiffDto = {
    current: number;
    diff: number;
    calibrated: boolean;
};

export type RatingListDto = {
    bullet: RatingWithDiffDto;
    blitz: RatingWithDiffDto;
    rapid: RatingWithDiffDto;
    classic: RatingWithDiffDto;
};

export type PlayerDto = {
    id: string;
    firstname: string;
    lastname: string;
    nickname: string;
    email: string;
    status: string;
    country: string;
    created: string;
    rating: RatingDto;
};

export type CurrentPlayerDto = PlayerDto & { isSuperuser?: boolean };

export type PlayerListDto = {
    id: string;
    firstname: string;
    lastname: string;
    nickname: string;
    email: string;
    country: string;
    rating: RatingListDto;
};

export type FriendForApproveDto = {
    date: string;
    nickname: string;
};

export type OfferNewGameDto = {
    time: number;
    timeAdd: number;
    nickname: string;
    roomId: string;
    country?: string;
    rating?: string;
};

export class PlayersApiService {
    static getCurrent(): Promise<{ data: PlayerDto }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.currentPlayer, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static getPlayerByNickname(nickname: string): Promise<{ data: PlayerDto }> {
        return httpClient.get(API_URLS.players + '/@/' + nickname);
    }

    static getPlayers(): Promise<{ data: PlayerListDto[] }> {
        return httpClient.get(API_URLS.players);
    }

    static getPlayerFriends(
        nickname: string
    ): Promise<{ data: PlayerListDto[] }> {
        return httpClient.get(API_URLS.playerFriends + nickname);
    }

    static getBestPlayers(): Promise<{ data: PlayerListDto[] }> {
        return httpClient.get(API_URLS.bestPlayers);
    }

    static checkExistEmail(email: string): Promise<{ data: boolean }> {
        return httpClient.get(API_URLS.checkExistEmail + email);
    }

    static checkInFriends(nickname: string): Promise<{ data: boolean }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.checkInFriends + nickname, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static checkFriendInWaitList(nickname: string): Promise<{ data: boolean }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.checkFriendInWaitList + nickname, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static inviteToFriends(
        nickname: string
    ): Promise<{ data: { inFriends: boolean } }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(
            API_URLS.inviteToFriends,
            { nickname },
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );
    }

    static removeInviteToFriends(
        nickname: string
    ): Promise<{ data: { inFriends: boolean } }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(
            API_URLS.removeInviteToFriends,
            { nickname },
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );
    }

    static removeApproveToFriends(
        nickname: string
    ): Promise<{ data: { inFriends: boolean } }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(
            API_URLS.removeApproveToFriends,
            { nickname },
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );
    }

    static removeFriend(
        nickname: string
    ): Promise<{ data: { inFriends: boolean } }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(
            API_URLS.removeFriend,
            { nickname },
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );
    }

    static depricated_getFriendsListForApproves(): Promise<{
        data: FriendForApproveDto[];
    }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.getFriendsListForApproves, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static getFriendsListForApproves(): Promise<{
        data: PlayerListDto[];
    }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.getFriendsListForApproves, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static updateCurrent(data: any): Promise<any> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');
        return httpClient.post(API_URLS.currentPlayer, data, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static subscribeToNotification(nickname: string): EventSource {
        return new EventSource(API_URLS.subscribeToNotification + nickname);
    }

    // Оффер на игру можно отправлять анонимно
    static offerNewGame(data: OfferNewGameDto) {
        const accessToken = StorageService.getAccessToken();

        return httpClient.post(API_URLS.offerNewGame, data, {
            headers: accessToken
                ? { Authorization: `Bearer ${accessToken}` }
                : {},
        });
    }
}
