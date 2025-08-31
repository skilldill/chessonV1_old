import { LETTERS } from 'constants/chess.consts';
import { JSGameService } from 'core/services';
import { MoveData } from 'models';

/**
 * Возвращает читабельное описание хода
 * @param move данные хода
 */
export const getReadableMoveNotation = (move: MoveData) => {
    const castlingType = JSGameService.getCastlingType(move);

    if (!castlingType) return `на ${LETTERS[move.to[0]]}${8 - move.to[1]}`;

    return castlingType;
};

/**
 * Группирует ходы в пары
 * чтобы корректно отобразить историю ходов
 */
export const groupByTwoMoves = (moves: MoveData[]) => {
    const groupedMoves: MoveData[][] = [];

    moves.forEach((move, i) => {
        if (i % 2 === 0) {
            groupedMoves.push([move]);
        } else {
            groupedMoves[groupedMoves.length - 1].push(move);
        }
    });

    return groupedMoves;
};
