import { type } from 'os';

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
    moves: MoveDbDto;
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
