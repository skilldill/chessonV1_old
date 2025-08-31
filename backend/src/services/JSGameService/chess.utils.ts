import { Cell, Figure } from './JSGameService.models';

export const FIGURES_LATTERS_NOTATIONS = {
    white: {
        pawn: 'P',
        knigts: 'N',
        bishop: 'B',
        rook: 'R',
        queen: 'Q',
        king: 'K',
    },

    black: {
        pawn: 'p',
        knigts: 'n',
        bishop: 'b',
        rook: 'r',
        queen: 'q',
        king: 'k',
    },
};

export const LETTER_TO_FIGURE_MAP: { [key: string]: Figure } = {
    P: { type: 'pawn', color: 'white' },
    N: { type: 'knigts', color: 'white' },
    B: { type: 'bishop', color: 'white' },
    R: { type: 'rook', color: 'white' },
    Q: { type: 'queen', color: 'white' },
    K: { type: 'king', color: 'white' },

    p: { type: 'pawn', color: 'black' },
    n: { type: 'knigts', color: 'black' },
    b: { type: 'bishop', color: 'black' },
    r: { type: 'rook', color: 'black' },
    q: { type: 'queen', color: 'black' },
    k: { type: 'king', color: 'black' },
};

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
 * по Stockfish-нотации
 * @param notation Описание текущего состояния от Stockfish https://hxim.github.io/Stockfish-Evaluation-Guide/
 */
export const FENtoState = (notation: string): Cell[][] => {
    // Пример нотации rnb1kbnr/pppqpppp/8/1B1p4/4P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3
    const restoredState: Cell[][] = [];

    const boardStateNotation = notation.split(' ')[0];
    const stateRows = boardStateNotation.split('/');

    stateRows.forEach((stateRow) => {
        const rowCells: Cell[] = [];

        for (let i = 0; i < stateRow.length; i++) {
            const stateItem = stateRow[i];

            if (Number.isInteger(parseInt(stateItem))) {
                const emptyCells = getEmptyCells(parseInt(stateItem));
                emptyCells.forEach((emptyCell) => rowCells.push(emptyCell));
            } else {
                rowCells.push({ figure: LETTER_TO_FIGURE_MAP[stateItem] });
            }
        }

        restoredState.push(rowCells);
    });

    return restoredState;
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
                rowCells.push({ figure });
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
