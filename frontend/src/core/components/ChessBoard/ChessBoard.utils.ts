import { Cell, CellColor, ChessBoardConfig } from 'models';

/**
 * Возвращает цвет клетки в зависимости от координаты
 * и перевернута ли доска
 * @param x координата клетки по горизонтали
 * @param y координата клетки по вертикали
 * @param revers перевернута ли доска
 */
export const getColorByCoords = (
    [x, y]: number[],
    revers = false
): CellColor => {
    if (revers) {
        if (y % 2 === 0) {
            if (x % 2 === 0) {
                return 'white';
            } else {
                return 'black';
            }
        } else {
            if (x % 2 === 0) {
                return 'black';
            } else {
                return 'white';
            }
        }
    }

    if (y % 2 === 0) {
        if (x % 2 === 0) {
            return 'black';
        } else {
            return 'white';
        }
    } else {
        if (x % 2 === 0) {
            return 'white';
        } else {
            return 'black';
        }
    }
};

/**
 * Возвращает цвет клетки в зависимости от
 * порядка разсположения, и выбранали клетка
 */
export const getCellBg = (
    config: ChessBoardConfig,
    cellPos: number[],
    selected: boolean
) => {
    if (selected) return config.cellSelectedBg;

    return getColorByCoords(cellPos) === 'white'
        ? config.cellWhiteBg
        : config.cellBlackBg;
};

/**
 * Возврашает класс для клетки в зависимости
 * от ее состояния
 */
export const getCellClassName = (
    config: ChessBoardConfig,
    cellPos: number[],
    selected: boolean
) => {
    if (selected) return 'cellSelected';

    return getColorByCoords(cellPos) === 'white' ? 'cellWhite' : 'cellBlack';
};

/**
 * Проверяет находится ли проверяемая позиция в
 * наборе позиций
 * @param positions набор позиций
 * @param pos позиция
 */
export const checkPositionsHas = (
    positions: number[][] | undefined,
    pos: number[]
) => {
    if (!positions) return false;

    return !!positions.find(
        (posItem) => posItem[0] === pos[0] && posItem[1] === pos[1]
    );
};

/**
 * Возвращает первернутое состояние доски
 * @param state состояние доски
 */
export const reverseChessBoard = (state: Cell[][]) => {
    const prepareCells = [...state];
    const reversedCells = [...prepareCells.reverse()];

    return reversedCells.map((row) => [...row].reverse());
};

/**
 * Возвращает конфиг с примененным зумом
 * нужно для адаптивной отрисовки
 * @param config конфиг доски
 * @param zoom значение зума
 */
export const getConfigWithZoom = (
    config: ChessBoardConfig,
    zoom: number
): ChessBoardConfig => {
    const configWithZoom: ChessBoardConfig = {
        ...config,
        cellSize: config.cellSize * zoom,
    };

    return configWithZoom;
};
