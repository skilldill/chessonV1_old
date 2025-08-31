import { MoveData } from 'src/services/JSGameService/JSGameService.models';
import { RatingTypeNames } from '../players/players.types';

export type TimeConfig = {
    time: number;
    timeAdd: number;
    timeWhite?: number;
    timeBlack?: number;
};

export type MoveHistory = MoveData & TimeConfig;

export type RoomDto = {
    id: string;
    history: MoveHistory[];
    playersCount: number;
    timeConfig: TimeConfig;
};

export type RoomPlayerDto = {
    id: string;
    color: string;
    nickname: string;
    rating: string;
    country?: string;
};

export type GameDto = {
    player: RoomPlayerDto;
    opponent?: RoomPlayerDto;
    isStart: boolean;
    history: MoveHistory[];
    currentColor: string;
};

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

export type Message = {
    event: MessageEventNames;
    body?: any;
};

export type ChatMessage = {
    playerId: string;
    message: string;
};

export type PlayerRatingCalcDto = {
    nickname: string;
    ratingType: RatingTypeNames;
    win: boolean;
};
