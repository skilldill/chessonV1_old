import { JSGameService } from 'src/services/JSGameService';
import { CFENtoState } from 'src/services/JSGameService/chess.utils';
import {
    Figure,
    FigureColor,
    GameResult,
    MoveData,
} from 'src/services/JSGameService/JSGameService.models';
import {
    GameDto,
    Message,
    MessageEventNames,
    RoomPlayerDto,
    RoomDto,
    TimeConfig,
} from './rooms.types';
import { RoomPlayer } from './player.entitie';
import { Room } from './room.entitie';
import { RatingTypeNames } from '../players/players.types';
import { PlayerDto } from '../players/dto';

/**
 * Функция для создания комнаты
 * @returns Room
 */
export const createRoom = (timeConfig: TimeConfig, isPublic = false): Room => {
    const room = new Room(timeConfig, isPublic);
    return room;
};

/**
 * Функция для создания игрока в комнате
 * @returns RoomPlayer
 */
export const createPlayer = (
    nickname: string,
    rating: string,
    country?: string,
): RoomPlayer => {
    const player = new RoomPlayer(nickname, rating, country);
    return player;
};

/**
 * Вернет объект комнаты, который можно отправить по апи
 * @param room Объект комнаты
 */
export const getRoomDto = (room: Room): RoomDto => {
    return {
        id: room.id,
        history: room.history,
        playersCount: room.playersCount,
        timeConfig: room.timeConfig,
    };
};

/**
 * Вернет объект игрока, который можно отправить по апи
 * @param room Объект игрока
 */
export const getPlayerDto = (player: RoomPlayer): RoomPlayerDto => {
    return {
        id: player.id,
        color: player.color,
        nickname: player.nickname,
        rating: player.rating,
        country: player.country,
    };
};

/**
 * Функция для создания сообщения
 * @param eventType Тип сообщения
 * @param body тело с данными сообщения
 */
export const createMessage = <T = any>(
    eventType: MessageEventNames,
    body?: T,
): Message => {
    const message = {
        event: eventType,
        body,
    };

    return message;
};

/**
 * Возвращает объект с данными об игры
 * @param room
 * @param player
 */
export const getGameDto = (room: Room, player: RoomPlayer): GameDto => {
    if (room.playersCount === 1)
        return {
            history: room.history,
            currentColor: room.currentColor,
            player: getPlayerDto(player),
            isStart: false,
        };

    // Оповещаем опонента о том что мы вошли в комнату
    const opponent = room.getOpponentPlayerById(player.id);
    opponent.newMessage(createMessage(MessageEventNames.startGame));

    // Отправляем информацию об оппоненте
    opponent.newMessage(
        createMessage(MessageEventNames.setOpponent, {
            opponent: getPlayerDto(player),
        }),
    );

    return {
        history: room.history,
        currentColor: room.currentColor,
        player: getPlayerDto(player),
        opponent: getPlayerDto(opponent),
        isStart: true,
    };
};

/**
 * Проверяет результат игры на каждый ход
 * @param CFEN Формат состояния доски
 * @param figure данные о фигуре
 */
export const checkGameResult = (move: MoveData): GameResult | undefined => {
    const boardState = CFENtoState(move.FEN);
    const currentColor = move.figure.color === 'white' ? 'black' : 'white';

    const linesWithCheck = JSGameService.getLinesWithCheck(
        boardState,
        move.figure.color,
        false,
    );
    const gameResult = JSGameService.getGameResult(
        boardState,
        linesWithCheck,
        currentColor,
        false,
    );

    return gameResult;
};

/**
 * Формирует имя для таймера
 * @param room Данные комнаты
 * @param color цвет для которого создаем имя
 */
export const getTimerName = (room: Room, color: FigureColor) =>
    'timer' + color + room.id;

/**
 * Возвращает название игры в зависимости от времени
 * @param time Время в секундах
 */
export const getMatchTypeByTime = (time: number) => {
    if (time < 130) {
        return RatingTypeNames.bullet;
    }

    if (time < 600) {
        return RatingTypeNames.blitz;
    }

    if (time < 1800) {
        return RatingTypeNames.rapid;
    }

    return RatingTypeNames.classic;
};

/**
 * Возвращает текущий ретйнг игрока по типу игры
 */
export const getCurrentRatingByType = (
    player: PlayerDto,
    ratingType: RatingTypeNames,
) => {
    return player.rating[ratingType][player.rating[ratingType].length - 1];
};

/**
 * Возвращает количество очков за матч 0 | 1 | 0.5
 * @param playerWin победил ли первый игрок
 * @param opponentWin победил ли второй игрок
 */
export const getScoresForMatch = (playerWin: boolean, opponentWin: boolean) => {
    if (!playerWin && !opponentWin) return 0.5; // ничья

    if (playerWin) return 1; // победа

    return 0; // поражение
};
