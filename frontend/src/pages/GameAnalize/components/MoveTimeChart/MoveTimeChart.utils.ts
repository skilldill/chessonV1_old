import { MoveData } from 'models';

/**
 * Возвращает подготовленные данные для
 * графика времени за ход
 * @param moves массив ходов
 */
export const getTimeForMoveChartData = (moves: MoveData[]) => {
    // (i % 2 === 0) ?
    const chartData = moves.map((move, i) => {
        if (!moves[i - 1]) return { time: 0 };

        if (move.figure.color === 'white')
            return { time: moves[i - 1].timeWhite! - move.timeWhite! };

        return { time: move.timeBlack! - moves[i - 1].timeBlack! };
    });

    return chartData;
};
