// Куча ID пока что для того чтобы

import { TimeConfig } from '../rooms/rooms.types';

// в модели понимать что есть какое поле
export type CommonId = string;
export type PlayerId = CommonId;
export type GameId = CommonId;
export type ChatId = CommonId;
export type GroupId = CommonId;

export enum RatingChangeTypeNames {
    down = 'DOWN',
    up = 'UP',
}

export enum RatingTypeNames {
    bullet = 'bullet',
    blitz = 'blitz',
    rapid = 'rapid',
    classic = 'classic',
}

export type Rating = {
    value: number;
    date: Date;
    type: RatingTypeNames;
};

export type RatingMap = {
    bullet: Rating[];
    blitz: Rating[];
    rapid: Rating[];
    classic: Rating[];
};

export type PlayerModel = {
    id: PlayerId;
    created: Date;
    firstName: string;
    lastName?: string;
    ratings: RatingMap;
    friends: PlayerId[];
    chats: ChatId[];
    groups: GroupId[];
    games: GameId[];
    status?: string;
    country?: string;
};

export type PlayerListDto = {
    id: PlayerId;
    fullName: string;
    rating: Rating;
    ratingChange: number;
    ratingCalibrated: boolean; // Чтобы показывать знак вопроса рядом с рейтингом
    ratingChangeType?: RatingChangeTypeNames;
};

export type OfferNewGameDto = TimeConfig & {
    nickname: string;
    roomId: string;
    country?: string;
    rating?: string;
};
