import { httpClient } from './httpClient';
import { API_URLS } from './urls';

export type MoveDbDto = {
    from: number[];
    to: number[];
    figureType: string;
    figureColor: string;
    timeWhite: number;
    timeBlack: number;
    FEN: string;
};

export type GameDto = {
    players: string[];
    colors: string[];
    ratings: string[];
    timeConfig: {
        timeWhite: number;
        timeBlack: number;
        timeAdd: number;
    };
    moves: MoveDbDto[];
    result: string;
    winner: string;
    endTimes: {
        timeWhite: number;
        timeBlack: number;
    };
};

export type GameListDto = {
    id: string;
    timeConfig: {
        time: number;
        timeAdd: number;
    };
    winner: string;
    players: string[];
};

export class GamesApiService {
    static getLastGames(): Promise<{ data: GameListDto[] }> {
        return httpClient.get(API_URLS.lastGames);
    }

    static getPlayerGames(nickname: string): Promise<{ data: GameListDto[] }> {
        return httpClient.get(API_URLS.playerGames + nickname);
    }

    static getGameById(id: string): Promise<{ data: GameDto }> {
        return httpClient.get(API_URLS.game + id);
    }
}
