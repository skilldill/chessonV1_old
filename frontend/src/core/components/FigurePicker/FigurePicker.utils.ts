import { Figure, FigureColor, FigureType } from 'models';

/**
 * Возвращает массив фигур по заданому цвету
 * @param color цвет фигур
 * @param forPawnTransform только фигуры для превращения пешки
 */
export const getFiguresByColor = (
    color: FigureColor,
    forPawnTransform = false
): Figure[] => {
    if (forPawnTransform) {
        const figureNamesForPawn: FigureType[] = [
            'queen',
            'rook',
            'bishop',
            'knigts',
        ];
        return figureNamesForPawn.map((figureName) => ({
            type: figureName,
            color,
            touched: true,
        }));
    }

    const figureNames: FigureType[] = [
        'pawn',
        'knigts',
        'bishop',
        'rook',
        'queen',
        'king',
    ];
    return figureNames.map((figureName) => ({
        type: figureName,
        color,
        touched: true,
    }));
};
