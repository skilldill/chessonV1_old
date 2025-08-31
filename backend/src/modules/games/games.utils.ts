import { MoveHistory } from '../rooms/rooms.types';
import { GameDto, GameListDto, MoveDbDto } from './games.types';

/**
 * Мапит данные из истории для сохранения в базу
 * @param move данные хода из истории комнаты
 */
export const mapMovesForSave = (move: MoveHistory): MoveDbDto => {
    const { from, to, figure, timeWhite, timeBlack, FEN } = move;

    return {
        from,
        to,
        figureColor: figure.color,
        figureType: figure.type,
        timeWhite,
        timeBlack,
        FEN,
    };
};

/**
 * Мапит данные игры из базы на данные для отрисовке в списке игр
 * @param game данные игры из базы
 */
export const mapGameToGameListDto = (game: any): GameListDto => {
    const { _id, players, timeConfig, winner } = game;

    return {
        id: _id,
        players,
        winner,
        timeConfig: {
            timeAdd: timeConfig.timeAdd,
            time: timeConfig.timeWhite, // На данный момент время у обоих игроков одинаковое
        },
    };
};
