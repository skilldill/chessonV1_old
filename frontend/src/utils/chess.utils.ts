import {
    FIGURES_LATTERS_NOTATIONS,
    LETTER_TO_FIGURE_MAP,
} from 'constants/chess.consts';
import { Cell, FigureColor } from 'models';

/**
 * Возвращает массив пустых клеток
 * @param count число пустых клеток
 */
export const getEmptyCells = (count: number) => {
    const emptyCells: Cell[] = [];

    for (let i = 0; i < count; i++) {
        emptyCells.push({ figure: undefined });
    }

    return emptyCells;
};

/**
 * Создает состояние доски
 * по FEN-нотации
 * rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
 * @param notation Описание текущего состояния от Stockfish https://hxim.github.io/Stockfish-Evaluation-Guide/
 */
export const FENtoGameState = (
    FEN: string
): { boardState: Cell[][]; currentColor: FigureColor } => {
    const gameState: { boardState: Cell[][]; currentColor: FigureColor } = {
        boardState: [],
        currentColor: 'white',
    };

    const [stateNotaion, currentColor, FENcastling, beatedField, ...next] =
        FEN.split('');

    // Сначала подготавливаем stateNotaion, чтобы вместо цифр были "." - пустые поля
    let preparedStateNotation = '';

    for (let i = 0; i < stateNotaion.length; i++) {
        // Если симвло число, то заполняем готовую нотацию
        // точками в таком количестве какое число в нотации
        if (!isNaN(parseInt(stateNotaion[i]))) {
            const dotsCount = parseInt(stateNotaion[i]);
            for (let dotI = 0; dotI < dotsCount; dotI++)
                preparedStateNotation += '.';
            continue;
        }

        preparedStateNotation = stateNotaion[i];
    }

    console.log(preparedStateNotation);

    return gameState;
};

/**
 * Конвертирует CustomFEN в состояние доски
 * @param state состояние доски
 * @description Пока что это будет аналог FEN, просто расположение фигур
 */
export const CFENtoState = (notation: string) => {
    const restoredState: Cell[][] = [];

    const stateRows = notation.split('/');

    stateRows.forEach((stateRow) => {
        const rowCells: Cell[] = [];

        for (let i = 0; i < stateRow.length; i++) {
            const cellNotation = stateRow[i];

            if (cellNotation === '.') {
                rowCells.push({ figure: undefined });
            } else {
                const figure = LETTER_TO_FIGURE_MAP[cellNotation];
                rowCells.push({ figure: { ...figure, touched: false } });
            }
        }

        restoredState.push(rowCells);
    });

    // TODO костыль, откуда-то берется пустой массив в конце, убрать его
    return restoredState.filter((row) => row.length > 0);
};

/**
 * Конвертирует состояние доски в customFEN
 * @param state состояние доски
 * @description Пока что это будет аналог FEN, просто расположение фигур
 */
export const stateToCFEN = (state: Cell[][]) => {
    let result = '';

    state.forEach((row) => {
        row.forEach((cell) => {
            if (cell.figure) {
                const figureNotation =
                    FIGURES_LATTERS_NOTATIONS[cell.figure.color][
                        cell.figure.type
                    ];
                result += figureNotation;
            } else {
                result += '.';
            }
        });

        result += '/';
    });

    return result;
};
